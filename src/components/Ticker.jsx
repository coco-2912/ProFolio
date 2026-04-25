import React from "react";
import { logos } from "../data";

export default function Ticker() {
  const items = [...logos, ...logos];
  return (
    <div className="bg-ember py-3 overflow-hidden">
      <div className="marquee-track">
        {items.map((l, i) => (
          <span key={i} className="inline-flex items-center gap-6 px-6 font-mono text-xs uppercase tracking-[0.15em] text-void whitespace-nowrap">
            {l}
            <span className="text-void/40">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
