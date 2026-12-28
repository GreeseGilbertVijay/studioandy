/** The hero picture: a feed that scrolls, then stops on something worth looking at. */
const House = () => (
  <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky1" x2="0" y2="1"><stop stopColor="#f39a90" /><stop offset="1" stopColor="#fde4e0" /></linearGradient></defs>
    <path fill="url(#sky1)" d="M0 0h300v600H0z" />
    <path fill="#fff6f4" d="M36 150h264v380H36z" /><path fill="#e9cfca" d="M36 150h34v380H36z" />
    <path fill="#e7493e" d="M24 134h276v22H24zM36 318h264v12H36z" />
    <path fill="#e2c4bf" d="M36 156h264v9H36z" />
    <g fill="#e7493e"><path d="M98 190h66v104H98zM206 190h66v104h-66z" /><path d="M126 530V412a42 42 0 0 1 84 0v118z" /></g>
    <g fill="#b51a29"><path d="M105 197h25v90h-25zM132 197h25v90h-25zM213 197h25v90h-25zM240 197h25v90h-25z" /><path d="M134 530V414a34 34 0 0 1 68 0v116z" /></g>
    <path fill="#8d1220" d="M168 380a34 34 0 0 1 34 34v116h-34z" />
    <g stroke="#8d1220" strokeWidth="2.500"><path d="M108 212h19M108 226h19M108 240h19M108 254h19M108 268h19M135 212h19M135 226h19M135 240h19M135 254h19M135 268h19M216 212h19M216 226h19M216 240h19M216 254h19M216 268h19M243 212h19M243 226h19M243 240h19M243 254h19M243 268h19" /></g>
    <circle cx="160" cy="466" r="4" fill="#fff6f4" />
    <path fill="#3d2a27" d="M300 96c-60-8-92 22-108 60 26 4 40 24 34 52 34-10 50 22 40 70 16 20 24 60 34 82z" />
    <g fill="#e7493e"><circle cx="214" cy="146" r="17" /><circle cx="246" cy="124" r="21" /><circle cx="282" cy="118" r="24" /><circle cx="244" cy="172" r="19" /><circle cx="280" cy="170" r="25" /><circle cx="270" cy="220" r="17" /><circle cx="292" cy="262" r="20" /><circle cx="284" cy="312" r="13" /></g>
    <g fill="#ff9b92"><circle cx="242" cy="118" r="9" /><circle cx="274" cy="108" r="10" /><circle cx="272" cy="160" r="11" /><circle cx="238" cy="166" r="8" /><circle cx="288" cy="254" r="9" /></g>
    <path fill="#cdb6b1" d="M0 530h300v70H0z" /><path fill="#a98e88" d="M0 530h300v10H0z" />
    <g fill="none" stroke="#17110f" strokeWidth="5" strokeLinecap="round"><circle cx="52" cy="530" r="29" /><circle cx="128" cy="530" r="29" /><path d="M52 530l22-44h40l-24 44zM74 486l16 44M114 486l14 44M110 470h14l-10 16M66 482h16" /></g>
  </svg>
);
const Beach = () => (
  <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sky2" x2="0" y2="1"><stop stopColor="#d4372d" /><stop offset="1" stopColor="#ffc9bd" /></linearGradient>
      <linearGradient id="sea2" x2="0" y2="1"><stop stopColor="#d8564b" /><stop offset="1" stopColor="#6d0f1a" /></linearGradient>
    </defs>
    <path fill="url(#sky2)" d="M0 0h300v300H0z" /><circle cx="196" cy="262" r="62" fill="#fff" />
    <path fill="url(#sea2)" d="M0 290h300v230H0z" />
    <g fill="#ffe3de"><path d="M130 304h132v5H130zM150 322h96v5h-96zM166 342h60v5h-60zM148 364h92v5h-92zM178 388h40v5h-40z" /></g>
    <path fill="#17110f" d="M40 392c50 26 116 26 176-8-8 40-30 56-62 56H92c-28 0-44-18-52-48z" />
    <path fill="#fff" d="M44 402c52 24 112 22 166-6l-4 12c-50 24-106 26-158 6z" />
    <path stroke="#17110f" strokeWidth="6" d="M122 408V236" /><path fill="#fff" d="M128 244c44 30 62 74 62 132h-62z" /><path fill="#f0d3ce" d="M116 262c-26 30-40 66-44 114h44z" />
    <path fill="#f7ddd6" d="M0 512c80-30 190 20 300-14v102H0z" /><path fill="#fff" opacity=".8" d="M0 506c80-30 190 20 300-14v10C190 536 80 486 0 516z" />
    <path fill="none" stroke="#17110f" strokeWidth="13" strokeLinecap="round" d="M274 560c-4-150-14-290-46-400" />
    <g fill="#241917"><path d="M228 160c-40-40-90-34-116 6 44-14 80-10 116-6zM228 160c-52-10-84 24-86 70 26-36 54-56 86-70zM228 160c6-52 40-74 80-64-34 16-56 36-80 64zM228 160c40-20 74-4 84 40-26-26-52-36-84-40zM228 160c-16-44-50-64-84-54 38 8 62 28 84 54z" /></g>
  </svg>
);
const Coffee = () => (
  <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="brass" x2="1"><stop stopColor="#f7cf74" /><stop offset=".55" stopColor="#e2a53a" /><stop offset="1" stopColor="#a96d1c" /></linearGradient></defs>
    <path fill="#fbdcd7" d="M0 0h300v600H0z" /><path fill="#f7c9c2" d="M0 0h70v420H0zM150 0h76v420h-76z" />
    <path fill="#d4372d" d="M0 412h300v188H0z" /><path fill="#b51a29" d="M0 412h300v14H0z" />
    <ellipse cx="172" cy="528" rx="122" ry="22" fill="#8d1220" />
    <path fill="url(#brass)" d="M52 446h196c0 50-24 80-60 80h-76c-36 0-60-30-60-80z" /><ellipse cx="150" cy="446" rx="98" ry="19" fill="#8f5a16" />
    <path fill="url(#brass)" d="M92 250h116l-14 200c-20 10-68 10-88 0z" /><ellipse cx="150" cy="250" rx="62" ry="15" fill="#fbe0a0" />
    <ellipse cx="150" cy="251" rx="53" ry="11" fill="#6d3518" /><path fill="#f6e3c4" d="M98 250c8-24 24-14 34-26 14-12 28 4 40-2 18 0 28 10 30 28-14 12-90 12-104 0z" />
    <g fill="#fffaf0"><circle cx="126" cy="238" r="7" /><circle cx="150" cy="232" r="9" /><circle cx="176" cy="239" r="7" /></g>
    <path fill="none" stroke="#e7493e" strokeOpacity=".5" strokeWidth="9" strokeLinecap="round" d="M126 200c-22-30 20-46 0-80M170 194c-22-34 22-54 2-96" />
    <path fill="none" stroke="#fff6d5" strokeWidth="6" strokeLinecap="round" d="M110 280l8 140" />
  </svg>
);
const Camera = () => (
  <svg viewBox="0 0 300 600" preserveAspectRatio="xMidYMid slice">
    <path fill="#fbdcd7" d="M0 0h300v600H0z" /><path fill="#fff1ef" d="M0 0h300L0 420z" />
    <ellipse cx="156" cy="444" rx="130" ry="16" fill="#eeb6ae" />
    <path fill="#17110f" d="M100 212l16-30h70l16 30z" /><rect x="26" y="208" width="248" height="226" rx="22" fill="#17110f" />
    <path fill="#e7493e" d="M48 208h204a22 22 0 0 1 22 22v18H26v-18a22 22 0 0 1 22-22z" /><rect x="44" y="192" width="40" height="18" rx="5" fill="#fff" />
    <circle cx="150" cy="332" r="88" fill="#fff" /><circle cx="150" cy="332" r="76" fill="#3b2b28" /><circle cx="150" cy="332" r="62" fill="#17110f" />
    <circle cx="150" cy="332" r="48" fill="#8d1220" /><circle cx="150" cy="332" r="32" fill="#17110f" /><path fill="#ffd9d4" d="M112 318a42 42 0 0 1 32-30l2 14a28 28 0 0 0-20 20z" /><circle cx="170" cy="354" r="7" fill="#ff9b92" />
    <circle cx="246" cy="230" r="8" fill="#fff" />
  </svg>
);

const feed = [
  { Art: Coffee, line: "Stop scrolling. Start discovering." },
  { Art: Beach, line: "Every place has a story" },
  { Art: Camera, line: "One video at a time" },
  { Art: House, line: "Every brand has a possibility" },
];

export default function Phone() {
  return (
    <div className="phone" role="img" aria-label="A phone showing a social feed that scrolls and stops on illustrated posts: a tumbler of coffee, a boat at sunset, a camera and a yellow house">
      <div className="screen">
        <div className="feed">
          {[...feed, feed[0]].map(({ Art, line }, i) => (
            <div className="post" key={i}>
              <Art />
              <p>{line}</p>
              <svg className="acts" viewBox="0 0 30 130" aria-hidden="true">
                <path fill="#fff" d="M15 27C-6 13 4-1 15 8 26-1 36 13 15 27zM4 50h22v17H15l-7 7v-7H4zM3 98 28 88 18 113l-4-11z" />
              </svg>
            </div>
          ))}
        </div>
        <span className="notch" />
      </div>
    </div>
  );
}
