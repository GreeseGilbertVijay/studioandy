"use client";
import { useState } from "react";

export default function Marquee({ names }: { names: string[] }) {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(names.length / 2);
  return (
    <div className={paused ? "logos paused" : "logos"}>
      {[names.slice(0, half), names.slice(half)].map((row, r) => (
        <div className={r ? "track back" : "track"} key={r}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {row.map((n, i) => <li key={n} className={`f${(i + r) % 5}`}>{n}</li>)}
            </ul>
          ))}
        </div>
      ))}
      <button className="btn line pause" onClick={() => setPaused(!paused)}>
        {paused ? "Play the rows" : "Pause the rows"}
      </button>
    </div>
  );
}
