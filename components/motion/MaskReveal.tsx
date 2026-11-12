"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Line-by-line clip reveal for the hero headline. Each line's words rise from
 * below an overflow mask with a slight blur that resolves as they land —
 * matching the Framer reference intro.
 */
export function MaskLines({
  lines,
  className,
  delayStart = 0.15,
  step = 0.13,
}: {
  lines: string[];
  className?: string;
  delayStart?: number;
  step?: number;
}) {
  const reduce = useReducedMotion();
  let wordIndex = 0;

  return (
    <span className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          {line.split(" ").map((word, wi) => {
            const d = delayStart + wordIndex++ * (step / 2) + li * step;
            return (
              <span key={wi} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  data-m=""
                  className="inline-block whitespace-pre"
                  initial={
                    reduce
                      ? { opacity: 0 }
                      : { y: "115%", filter: "blur(6px)", opacity: 0.6 }
                  }
                  animate={
                    reduce
                      ? { opacity: 1 }
                      : { y: "0%", filter: "blur(0px)", opacity: 1 }
                  }
                  transition={{ duration: reduce ? 0.3 : 0.9, ease: EASE, delay: d }}
                >
                  {word + (wi < line.split(" ").length - 1 ? " " : "")}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/**
 * Word-stagger rise for big section headings, fired on scroll into view.
 * `accentFrom` colors words from that index onward with the given class.
 */
export function WordsIn({
  text,
  className,
  wordClassName,
  accentFrom,
  accentClassName,
  amount = 0.6,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  accentFrom?: number;
  accentClassName?: string;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
          <motion.span
            data-m=""
            className={`inline-block whitespace-pre ${
              accentFrom !== undefined && i >= accentFrom
                ? accentClassName ?? ""
                : wordClassName ?? ""
            }`}
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: "110%" },
              show: reduce
                ? { opacity: 1, transition: { duration: 0.3 } }
                : { y: "0%", transition: { duration: 0.7, ease: EASE } },
            }}
          >
            {word + (i < words.length - 1 ? " " : "")}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
