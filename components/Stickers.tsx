"use client";
import { useRef, type PointerEvent, type ReactNode } from "react";

/** A sticker that can be picked up and moved with a mouse or pen. Touch is left alone so the page still scrolls. */
export function Sticker({ className, children }: { className: string; children: ReactNode }) {
  const at = useRef({ x: 0, y: 0, sx: 0, sy: 0, on: false });
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const a = at.current;
    a.on = true;
    a.sx = e.clientX - a.x;
    a.sy = e.clientY - a.y;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const a = at.current;
    if (!a.on) return;
    a.x = e.clientX - a.sx;
    a.y = e.clientY - a.sy;
    e.currentTarget.style.translate = `${a.x}px ${a.y}px`;
  };
  const up = () => { at.current.on = false; };
  return (
    <div className={`sticker ${className}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {children}
    </div>
  );
}

const burst = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 84 : 98, a = (i * Math.PI) / 16;
  return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

export function Burst({ lines, fill, ink }: { lines: string[]; fill: string; ink: string }) {
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={lines.join(" ")}>
      <polygon points={burst} fill={fill} stroke="#fff" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke" />
      {lines.map((l, i) => (
        <text key={l} x="100" y={100 + (i - (lines.length - 1) / 2) * 31 + 10} textAnchor="middle" fill={ink}>{l}</text>
      ))}
    </svg>
  );
}
