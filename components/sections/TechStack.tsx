"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { tools, type Tool } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

/** Number that counts up from 0 to `to` when it scrolls into view. */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const t0 = performance.now();
    const dur = 900;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      setValue(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}%
    </span>
  );
}

/**
 * Cell matching the Figma spec: 160px tall, name top-left, 44px icon centered,
 * percentage bottom-right, #2b2b2b hairline grid.
 */
function ToolCell({ tool }: { tool: Tool }) {
  return (
    <RevealItem>
      <div data-build="text" className="group relative flex h-[160px] flex-col justify-between border-b border-r border-line bg-cell p-5 transition-colors duration-300 hover:bg-[#242424]">
        <span className="font-mono text-[12px] font-medium text-soft">
          {tool.name}
        </span>

        <div
          className="mx-auto grid h-[44px] w-[44px] place-items-center rounded-[10px] text-[15px] font-bold ring-1 ring-line transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3"
          style={{ backgroundColor: `${tool.color}1c`, color: tool.color }}
        >
          {tool.glyph}
        </div>

        <span className="self-end font-mono text-[12px] font-medium text-soft">
          <CountUp to={tool.level} />
        </span>
      </div>
    </RevealItem>
  );
}

export function TechStack() {
  return (
    <section id="tech-stack" className="scroll-mt-24 pt-[160px]">
      <SectionLabel>My tech stack</SectionLabel>

      <RevealGroup
        className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 lg:grid-cols-6"
        stagger={0.05}
        amount={0.15}
      >
        {tools.map((t) => (
          <ToolCell key={t.name} tool={t} />
        ))}
        {/* trailing empty cells complete the 6×2 grid, as in Figma */}
        {Array.from({ length: 3 }, (_, i) => (
          <div data-build="box" key={`empty-${i}`} className="hidden h-[160px] border-b border-r border-line bg-cell lg:block" />
        ))}
      </RevealGroup>
    </section>
  );
}
