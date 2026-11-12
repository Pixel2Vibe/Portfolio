"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionLabel } from "@/components/SectionLabel";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { WordsIn } from "@/components/motion/MaskReveal";

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const xWords = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section id="words" ref={ref} className="relative scroll-mt-24 pt-[140px]">
      {/* WORDS MATTER watermark with hatch overlay, drifting on scroll */}
      <motion.div
        data-build="box"
        style={{ x: xWords }}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-12 select-none text-center font-display text-[15vw] font-bold leading-[0.92] tracking-tight text-[#2b2b2b]/80 lg:text-[150px]"
      >
        WORDS
        <br />
        <span className="hatch bg-clip-text pl-[1.2em] text-transparent">MATTER</span>
      </motion.div>

      <div className="relative">
        <div className="flex justify-center">
          <SectionLabel>What clients say</SectionLabel>
        </div>

        <h2 data-build="text" className="text-center font-display text-4xl font-bold tracking-tight md:text-[44px] md:leading-[1.2]">
          <WordsIn
            text="Feedback That Fuels Me"
            wordClassName="text-fg"
            accentFrom={2}
            accentClassName="text-muted"
          />
        </h2>

        <RevealGroup
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3"
          stagger={0.1}
        >
          {testimonials.map((t) => (
            <RevealItem key={t.name}>
              <figure data-build="box" className="flex h-full flex-col justify-between border border-line bg-chrome/70 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#3d3d3d]">
                <blockquote data-build="text" className="font-mono text-[12.5px] font-medium leading-[1.7] text-soft">
                  <span className="mr-1 text-butter">&ldquo;</span>
                  {t.quote}
                </blockquote>
                <figcaption data-build="text" className="mt-6 border-t border-line pt-4">
                  <p className="font-mono text-[12.5px] font-semibold text-fg">
                    {t.name}
                  </p>
                  <p className="font-mono text-[11.5px] text-muted">{t.title}</p>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
