"use client";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";

/* The hero picture: twelve posters on a slowly turning 3D ring. On a full page load the same ring is
   the loading animation: small and plain above the logo, then it grows into place and the posters appear.
   The posters are one 4 x 3 image, /public/brand/posters.webp (512 x 560 each). */
const COUNT = 12;
const STEP = (Math.PI * 2) / COUNT;
const SEGMENTS = 32;
const START = 0.12;
const CRUISE = -Math.PI / 30; // six degrees per second
const INTRO_SECONDS = 2.2;
const PLAIN = [[0.906, 0.286, 0.243], [0.984, 0.863, 0.843], [0.09, 0.067, 0.059]];

const VERT = `#version 300 es
in vec2 p; // x: across the poster 0..1, y: up 0..1
uniform float angle;
out vec2 uv;
void main(){
  // Project concentric rims at different radii so the cards flare outward.
  float a = angle + (p.x-.5)*${STEP.toFixed(7)};
  float basePerspective = mix(-.10,.395,smoothstep(-.85,.8,cos(a)));
  float k = mix(basePerspective,.23,p.y);
  float w = 1. - k*cos(a);
  float x = sin(a)*sqrt(1.-k*k)/w;
  float z = (cos(a)-k)/w;
  // Lift opposite shoulders of the front and back arcs.
  float twist = .22*x*z;
  float rim = .30 + .54*pow(max(-z,0.),2.) + twist;
  float base = -.38 - .54*z + twist;
  vec2 pos = vec2(x*mix(.68,.956,p.y), mix(base,rim,p.y));
  gl_Position = vec4(pos*w, 0., w);
  uv = p;
}`;
const FRAG = `#version 300 es
precision highp float;
in vec2 uv; out vec4 o;
uniform sampler2D tex; uniform vec2 cell; uniform vec3 plain; uniform float show;
void main(){
  vec2 t = vec2(gl_FrontFacing ? 1.-uv.x : uv.x, 1.-uv.y);
  vec4 c = texture(tex,(cell+clamp(t,.004,.996))/vec2(4.,3.));
  vec2 d = abs(t-.5)*vec2(.914,1.)-vec2(.457,.5)+.1;
  float e = length(max(d,0.))-.088, f = fwidth(e);
  vec4 flat_ = vec4(plain,1.)*(1.-smoothstep(-f,f,e));
  o = mix(flat_, c, show);

}`;

function build(gl: WebGL2RenderingContext) {
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const strip: number[] = [];
  for (let i = 0; i <= SEGMENTS; i++) strip.push(i / SEGMENTS, 0, i / SEGMENTS, 1);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(strip), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  return (n: string) => gl.getUniformLocation(prog, n);
}

const ease = (x: number) => 1 - (1 - x) ** 3;

export default function Ring() {
  const box = useRef<HTMLDivElement>(null);
  const bar = useRef<SVGCircleElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current!;
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loading = root.classList.contains("loading");
    const open = () => {
      loading = false;
      root.classList.remove("loading", "opening");
    };
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", { antialias: true, premultipliedAlpha: true });
    const loc = gl && build(gl);
    if (!gl || !loc) {
      open(); // no 3D here: the still picture underneath stays
      return;
    }
    el.append(canvas);
    const u = { angle: loc("angle"), cell: loc("cell"), plain: loc("plain"), show: loc("show") };

    let ready = false, dead = false, seen = true, raf = 0, last = 0;
    const motion = { speed: loading ? -1 : CRUISE };
    const resume = () => {
      if (!still) gsap.to(motion, { speed: CRUISE, duration: 1.25, ease: "power3.out", overwrite: true });
    };
    let spin = START, shown = 0, progress = 0;
    let shownAt = 0; // when the posters start to appear
    const began = performance.now();

    const img = new Image();
    img.onload = () => {
      if (dead) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      ready = true;
      wake();
    };
    img.src = "/brand/posters.webp";
    let fonts = false, page = document.readyState === "complete";
    document.fonts.ready.then(() => { fonts = true; });
    const onLoad = () => { page = true; };
    addEventListener("load", onLoad);

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.min(2400, Math.round(el.clientWidth * dpr));
      canvas.height = Math.round((canvas.width * el.clientHeight) / el.clientWidth);
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    };
    /** While loading, sit small in the middle of the screen, just above the logo. */
    const park = () => {
      el.style.transform = "none"; // measure the full-size place, not the parked one
      const r = el.getBoundingClientRect();
      const small = Math.min(300, innerWidth * 0.62, innerHeight * 0.45) / r.width;
      const lift = Math.min(150, innerHeight * 0.2);
      el.style.transform = `translate(${innerWidth / 2 - (r.left + r.width / 2)}px,${innerHeight / 2 - lift - (r.top + r.height / 2)}px) scale(${small})`;
    };
    const draw = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const order = Array.from({ length: COUNT }, (_, i) => i).sort((a, b) => Math.cos(spin + a * STEP) - Math.cos(spin + b * STEP));
      for (const i of order) {
        gl.uniform1f(u.angle, spin + i * STEP);
        gl.uniform2f(u.cell, i % 4, Math.floor(i / 4));
        gl.uniform3fv(u.plain, PLAIN[i % 3]);
        gl.uniform1f(u.show, ease(Math.min(1, Math.max(0, shown * 2 - i / COUNT))));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 2 * (SEGMENTS + 1));
      }
    };
    const grow = () => {
      root.classList.add("opening");
      resume();
      el.style.transition = "transform 1.35s cubic-bezier(.65,0,.15,1)";
      el.style.transform = "none";
      shownAt = performance.now() + 280;
      timers.push(setTimeout(open, 950), setTimeout(() => { el.style.transition = el.style.transform = ""; }, 1500));
    };
    const timers: ReturnType<typeof setTimeout>[] = [];
    let growing = false;

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      if (!still && !held) spin = (spin + motion.speed * dt) % (2 * Math.PI);
      if (loading && !growing) {
        // Real progress (posters, fonts, page), smoothed; never longer than 5 seconds.
        const t = (now - began) / 1000;
        const real = t > 5 ? 1 : 0.1 + 0.5 * +ready + 0.2 * +fonts + 0.2 * +page;
        progress = Math.min(real, t / INTRO_SECONDS);
        const pct = Math.round(progress * 100);
        if (bar.current) bar.current.style.strokeDashoffset = `${1 - progress}`;
        if (num.current) {
          // the number travels round the logo with the end of the line
          const a = progress * Math.PI * 2;
          num.current.textContent = `${String(pct).padStart(2, "0")}%`;
          num.current.style.transform = `translate(-50%,-50%) translate(${Math.sin(a) * 88}px,${-Math.cos(a) * 82}px)`;
        }
        if (pct >= 100) {
          growing = true;
          timers.push(setTimeout(grow, 100));
        }
      }
      if (ready && shownAt && now >= shownAt) shown = still ? 1 : Math.min(1, (now - shownAt) / 1050);
      draw();
      canvas.style.opacity = "1";
      if (ready && !loading) el.classList.add("live");
      if (seen && !(still && shown === 1 && !held)) wake();
    };
    function wake() {
      if (!raf && !dead) raf = requestAnimationFrame(frame);
    }

    // drag to spin
    let held = false, px = 0, pt = 0;
    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      gsap.killTweensOf(motion);
      held = true; px = e.clientX; pt = e.timeStamp; motion.speed = 0;
      el.setPointerCapture(e.pointerId);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!held || !e.isPrimary) return;
      const d = ((e.clientX - px) / el.clientWidth) * 3.4;
      spin += d;
      const velocity = d / Math.max(0.008, (e.timeStamp - pt) / 1000);
      motion.speed = still ? 0 : motion.speed * 0.55 + Math.max(-5, Math.min(5, velocity)) * 0.45;
      px = e.clientX; pt = e.timeStamp;
    };
    const up = (e: PointerEvent) => {
      if (!held || !e.isPrimary) return;
      if (e.timeStamp - pt > 90 || e.type === "pointercancel") motion.speed = 0;
      held = false;
      resume();
      wake();
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const ro = new ResizeObserver(() => { resize(); if (loading && !growing) park(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen) wake(); });
    io.observe(el);
    resize();
    if (loading) park();
    else shownAt = shown = 1; // arrived from another page: posters straight away

    return () => {
      dead = true;
      gsap.killTweensOf(motion);
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener("load", onLoad);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.classList.remove("live");
      el.style.transform = el.style.transition = "";
      ro.disconnect();
      io.disconnect();
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (growing) open();
    };
  }, []);

  return (
    <>
      <div className="ring" ref={box} role="img" aria-label="A turning ring of illustrated posters: food, travel, places, photography, video, branding, SEO and Studio Andy" />
      <div className="loader" aria-hidden="true">
        <div className="load-dial">
          <svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="61" /><circle ref={bar} cx="64" cy="64" r="61" pathLength={1} /></svg>
          <img src="/brand/mark-round.webp" alt="" />
          <span ref={num}>00%</span>
        </div>
        <img className="load-name" src="/brand/name.png" width={616} height={120} alt="" />
      </div>
    </>
  );
}
