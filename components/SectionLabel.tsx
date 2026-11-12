"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * `<!-- section -->` marker that types itself out like code when it scrolls
 * into view, with a blinking block caret while typing.
 */
export function SectionLabel({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.9 });
  const reduce = useReducedMotion();
  const full = `<!-- ${children} -->`;
  const [count, setCount] = useState(0);
  const done = count >= full.length;

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setCount(full.length);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= full.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [inView, reduce, full.length]);

  return (
    <p data-build="text" ref={ref} className="mb-6 font-mono text-[12px] font-medium leading-[15.6px] text-muted">
      <span className="whitespace-pre">{full.slice(0, count)}</span>
      <span
        aria-hidden
        className={`ml-px inline-block h-[13px] w-[7px] translate-y-[2px] bg-muted/70 ${
          done ? "opacity-0" : "animate-blink"
        }`}
      />
      {/* Reserve full width to avoid layout shift while typing */}
      <span className="sr-only">{full}</span>
    </p>
  );
}
