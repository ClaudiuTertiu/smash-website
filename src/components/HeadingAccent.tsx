"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import PadelBall from "./PadelBall";
import { easeSmooth } from "@/lib/transitions";

const roll = { duration: 0.9, delay: 0.15, ease: easeSmooth };

const lineStart = { scaleX: 0 };
const lineEnd = { scaleX: 1 };
const ballStart = { x: 0, rotate: 0, opacity: 0 };
const ballEnd = { x: 100, rotate: 540, opacity: 1 };

/** Decorative court line under a heading: a ball rolls across and draws the line behind it. */
export default function HeadingAccent({ className = "" }: { className?: string }) {
  /*
   * Visibility is tracked on the wrapper, not on the animated parts: the line starts with no
   * width, and an element with no area is not reliably reported as visible.
   */
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <div ref={ref} className={`relative h-3 w-28 ${className}`} aria-hidden>
      <motion.span
        className="absolute inset-x-0 top-[5px] h-0.5 origin-left rounded-full bg-gradient-to-r from-transparent to-primary"
        initial={lineStart}
        animate={inView ? lineEnd : lineStart}
        transition={roll}
      />
      <motion.span
        className="absolute left-0 top-0 block h-3 w-3"
        initial={ballStart}
        animate={inView ? ballEnd : ballStart}
        transition={{ ...roll, opacity: { duration: 0.2, delay: roll.delay } }}
      >
        <PadelBall className="block h-3 w-3" />
      </motion.span>
    </div>
  );
}
