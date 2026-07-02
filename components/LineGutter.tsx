"use client";

import { useEffect, useRef, useState } from "react";

const LINE_H = 26; // px per gutter row

/**
 * Decorative code-editor line-number gutter. Measures the content column and
 * paints enough sequential numbers to fill it; numbers scroll with content.
 */
export function LineGutter({ targetRef }: { targetRef: React.RefObject<HTMLElement | null> }) {
  const [rows, setRows] = useState(80);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    const measure = () => {
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        setRows(Math.ceil(el.offsetHeight / LINE_H) + 2);
      });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [targetRef]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 hidden w-[38px] select-none border-r border-line text-right md:block"
      style={{ lineHeight: `${LINE_H}px` }}
    >
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="pr-2.5 text-[11px] tabular-nums text-gutter">
          {i + 1}
        </div>
      ))}
    </div>
  );
}
