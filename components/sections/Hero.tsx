"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";
import { MaskLines } from "@/components/motion/MaskReveal";
import { SectionLabel } from "@/components/SectionLabel";

export function Hero() {
  return (
    <section id="hero" className="pt-[60px]">
      <SectionLabel>Hero section</SectionLabel>

      {/* 92px Geist Bold, leading 101.2px — exact Figma values at desktop */}
      <h1 data-build="text" className="max-w-[700px] font-display text-[13.5vw] font-bold leading-[1.1] text-fg sm:text-6xl md:text-7xl lg:text-[92px]">
        <MaskLines lines={profile.headlineLines} />
      </h1>

      <motion.p
        data-build="text"
        data-m=""
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
        className="mt-5 max-w-[700px] font-mono text-[15px] font-medium leading-[1.55] text-soft lg:text-[16px] lg:leading-[22.4px]"
      >
        {profile.intro}
      </motion.p>
    </section>
  );
}
