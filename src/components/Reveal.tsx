"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { easeSmooth } from "@/lib/transitions";
import { useScrollReveal } from "@/lib/useScrollReveal";

const offsets = {
  bottom: { y: 32 },
  left: { x: -40 },
  right: { x: 40 },
  scale: { scale: 0.94 },
} as const;

const visible = { opacity: 1, x: 0, y: 0, scale: 1 };

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Delay in ms, used to stagger siblings. */
  delay?: number;
  /** Where the element comes from. Horizontal offsets need a parent that clips overflow. */
  from?: keyof typeof offsets;
}

export default function Reveal({ children, className, delay = 0, from = "bottom" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useScrollReveal(ref);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={state === "hidden" ? { opacity: 0, ...offsets[from] } : visible}
      transition={
        state === "shown"
          ? { duration: 0.6, delay: delay / 1000, ease: easeSmooth }
          : { duration: 0 }
      }
    >
      {children}
    </motion.div>
  );
}
