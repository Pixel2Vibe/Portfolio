"use client";

import { useRef, type ReactNode } from "react";
import { LineGutter } from "./LineGutter";

/** Scrollable center column with the decorative editor line-number gutter. */
export function CenterColumn({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div className="relative min-w-0 flex-1 bg-paper">
      <LineGutter targetRef={ref} />
      <div ref={ref} className="px-5 md:pl-[68px] md:pr-8">
        {children}
      </div>
    </div>
  );
}
