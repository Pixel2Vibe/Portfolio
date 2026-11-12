"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Giant "SINCE //////// 2022" watermark divider with opposing horizontal
 * drift as it scrolls through the viewport, matching the reference.
 */
export function SinceDivider() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const xTop = useTransform(scrollYProgress, [0, 1], ["-3%", "5%"]);
  const xBottom = useTransform(scrollYProgress, [0, 1], ["7%", "-5%"]);

  return (
    <div ref={ref} className="relative select-none overflow-hidden py-20 md:py-28" aria-hidden>
      <motion.div
        data-build="box"
        style={{ x: xTop }}
        className="flex items-center gap-6 whitespace-nowrap font-display text-[18vw] font-bold leading-[0.85] tracking-tight text-[#2b2b2b] md:text-[13vw] lg:text-[170px]"
      >
        SINCE
        <span className="hatch inline-block h-[0.72em] w-[3em]" />
      </motion.div>
      <motion.div
        data-build="box"
        style={{ x: xBottom }}
        className="flex items-center justify-end gap-6 whitespace-nowrap font-display text-[18vw] font-bold leading-[0.85] tracking-tight text-[#2b2b2b] md:text-[13vw] lg:text-[170px]"
      >
        <span className="hatch inline-block h-[0.72em] w-[2em]" />
        2022
      </motion.div>
    </div>
  );
}
