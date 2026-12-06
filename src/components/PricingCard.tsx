"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "framer-motion";
import Reveal from "./Reveal";
import { easeSmooth, staggerDelay } from "@/lib/transitions";
import { useScrollReveal } from "@/lib/useScrollReveal";

interface PricingCardProps {
  /** Un rând sau mai multe (ex. weekend + seară) */
  lines: string[];
  price: number;
  period?: string;
  index?: number;
}

/** Counts up to `value` when scrolled into view. Shows `value` itself until then. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const state = useScrollReveal(ref);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (state !== "shown") return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: easeSmooth,
      onUpdate: (latest) => setShown(Math.round(latest)),
    });
    return () => controls.stop();
  }, [state, value]);

  return (
    <span
      ref={ref}
      className="inline-block text-right"
      style={{ minWidth: `${String(value).length}ch` }}
    >
      {shown}
    </span>
  );
}

export default function PricingCard({
  lines,
  price,
  period = "oră",
  index = 0,
}: PricingCardProps) {
  return (
    <Reveal delay={index * staggerDelay}>
      <div className="relative mx-auto w-full max-w-lg rounded-xl border border-primary bg-primary/5 shadow-glow px-4 py-3 sm:px-5 sm:py-3.5 text-center min-h-[108px] sm:min-h-[120px] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary/10 hover:shadow-glow-lg">
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-2xl sm:text-3xl font-bold text-primary tabular-nums">
              <CountUp value={price} />
            </span>
            <span className="text-xs sm:text-sm text-gray-400 whitespace-nowrap">RON / {period}</span>
          </div>
          <div className="space-y-0.5">
            {lines.map((line) => (
              <p key={line} className="text-xs sm:text-sm font-medium text-gray-300 leading-tight whitespace-nowrap max-sm:whitespace-normal">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
