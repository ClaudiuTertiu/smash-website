"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import PadelBall from "./PadelBall";

/** Page scroll progress along the bottom edge of the navbar, led by a rolling padel ball. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const x = useTransform(progress, (v) => `${v * 100}%`);
  const rotate = useTransform(progress, [0, 1], [0, 3600]);
  /* The ball only appears once the page has been scrolled a little */
  const opacity = useTransform(progress, [0, 0.015], [0, 1]);

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[72px] z-10 h-4 -translate-y-1/2"
      aria-hidden
    >
      <div className="absolute inset-x-0 top-[7px] h-0.5 bg-white/5">
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-primary-700 to-primary"
          style={{ scaleX: progress }}
        />
      </div>
      {/* Track is one ball short of full width, so the ball never leaves the screen. */}
      <motion.div className="absolute inset-y-0 left-0 right-4" style={{ x, opacity }}>
        <motion.div
          className="h-4 w-4 drop-shadow-[0_0_5px_rgba(204,10,30,0.9)]"
          style={{ rotate }}
        >
          <PadelBall className="block h-4 w-4" />
        </motion.div>
      </motion.div>
    </div>
  );
}
