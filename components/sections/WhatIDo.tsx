"use client";

import { services } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function WhatIDo() {
  return (
    <section id="what-i-do" className="scroll-mt-24 pt-[120px]">
      <SectionLabel>What I do</SectionLabel>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {services.map((group, gi) => (
          <Reveal key={group.title} direction="up" delay={gi * 0.08}>
            <h3 data-build="text" className="mb-5 font-mono text-[14px] font-semibold text-fg">
              {group.index}.{" "}
              <span className="text-soft">{group.title}</span>
            </h3>
            <RevealGroup as="ul" className="flex flex-col gap-3" stagger={0.05}>
              {/* each bullet is its own task: lists read best built line by line */}
              {group.items.map((item) => (
                <RevealItem
                  build="text"
                  as="li"
                  key={item}
                  className="flex items-start gap-2.5 font-mono text-[12.5px] font-medium leading-[1.6] text-muted"
                >
                  <span className="mt-[7px] h-[3px] w-[3px] shrink-0 bg-butter" />
                  {item}
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
