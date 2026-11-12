"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const; // gentle ease-out, matches the Framer reference

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 22 },
  down: { y: -22 },
  left: { x: 26 },
  right: { x: -26 },
  none: {},
};

/**
 * Scroll-triggered fade/slide reveal. Fires once when the element enters the
 * viewport — the workhorse behind every section entrance in the video.
 */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className,
  as = "div",
  amount = 0.35,
}: {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "h2" | "p";
  amount?: number;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  const o = reduce ? {} : offset[direction];

  return (
    <MotionTag
      data-m=""
      className={className}
      initial={{ opacity: 0, ...o }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: reduce ? 0 : duration, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Container that staggers the entrance of its <RevealItem> children.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  amount = 0.3,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
  as?: "div" | "ul" | "section";
}) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      data-m=""
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </MotionTag>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

export function RevealItem({
  children,
  className,
  as = "div",
  build,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "span";
  /** Optional build-intro task type (see lib/buildIntro.ts). */
  build?: "text" | "box";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      data-m=""
      data-build={build}
      className={className}
      variants={
        reduce
          ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
          : itemVariants
      }
    >
      {children}
    </MotionTag>
  );
}
