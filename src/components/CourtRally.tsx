"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { easeSmooth } from "@/lib/transitions";

/*
 * The court is described in ground units: 200 x 100 (20 m x 10 m), net at x = 100.
 * GROUND projects those units onto the screen as a parallelogram seen from the near side line:
 *   screenX = x - 0.4 * y + 50,  screenY = 0.5 * y + 38,  and height lifts a point straight up.
 */
const GROUND = "matrix(1 0 -0.4 0.5 50 38)";

const courtLines = [
  "M0 0H200V100H0Z", // outer lines
  "M30.5 0V100", // service line, left
  "M169.5 0V100", // service line, right
  "M30.5 50H169.5", // centre line
];

/* Doubles: the first player on each side is the one hitting. */
const players = [
  { x: 22, y: 70, hitter: true },
  { x: 60, y: 28, hitter: false },
  { x: 182, y: 28, hitter: true },
  { x: 140, y: 72, hitter: false },
];

/* One rally loop: left player -> bounce right -> right player -> bounce left -> left player. */
const LOOP = 2.7;
const BOUNCE_RIGHT = 1 / LOOP;
const HIT_RIGHT = 1.35 / LOOP;
const BOUNCE_LEFT = 2.35 / LOOP;
const APEX_1 = 0.42 / LOOP;
const APEX_2 = 1.78 / LOOP;

/* Where the ball is over the ground (already projected), at each of those moments. */
const groundPath = {
  x: [44, 184, 220.8, 77.2, 44],
  y: [73, 58, 52, 69, 73],
};
const groundTimes = [0, BOUNCE_RIGHT, HIT_RIGHT, BOUNCE_LEFT, 1];

/* Height of the ball, as screen offset: racket, apex, bounce, racket, apex, bounce, racket. */
const heightPath = [-10, -22, 0, -9, -22, 0, -10];
const heightTimes = [0, APEX_1, BOUNCE_RIGHT, HIT_RIGHT, APEX_2, BOUNCE_LEFT, 1];
const rise = [0.33, 0.67, 0.67, 1] as const; // decelerating, like a ball going up
const fall = [0.33, 0, 0.67, 0.33] as const; // accelerating, like a ball coming down
const heightEase = [rise, fall, rise, rise, fall, rise];

const bounces = [
  { x: 150, y: 40, at: BOUNCE_RIGHT },
  { x: 52, y: 62, at: BOUNCE_LEFT },
];

const viewport = { once: true, margin: "-40px" } as const;
const still = { duration: 0 };

/** Animated padel court with a rally in progress. Purely decorative. */
export default function CourtRally({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();
  const playing = inView && !reducedMotion;
  const loop = { duration: LOOP, repeat: Infinity };

  return (
    <svg ref={ref} viewBox="0 0 260 96" className={className} aria-hidden>
      <defs>
        <pattern id="court-net-mesh" width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 0H3M0 0V3" stroke="white" strokeOpacity="0.4" strokeWidth="0.4" />
        </pattern>
      </defs>

      {/* Glass walls behind the play: far side wall and right back wall */}
      <g className="fill-white/[0.03] stroke-white/20" strokeWidth="0.6" strokeLinejoin="round">
        <path d="M50 38H250V8H50Z" />
        <path d="M210 88L250 38V8L210 58Z" />
      </g>

      <g transform={GROUND}>
        <rect width="200" height="100" className="fill-primary/25" />
        {courtLines.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="white"
            strokeOpacity="0.75"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={viewport}
            transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: easeSmooth }}
          />
        ))}
        {bounces.map((bounce) => (
          <motion.circle
            key={bounce.at}
            cx={bounce.x}
            cy={bounce.y}
            fill="none"
            stroke="white"
            strokeWidth="1"
            initial={{ r: 0, opacity: 0 }}
            animate={playing ? { r: [0, 0, 11, 11], opacity: [0, 0.8, 0, 0] } : { r: 0, opacity: 0 }}
            transition={
              playing
                ? { ...loop, times: [0, bounce.at, bounce.at + 0.12, 1], ease: "linear" }
                : still
            }
          />
        ))}
        {players.map((player) => (
          <circle
            key={`${player.x}-${player.y}`}
            cx={player.x}
            cy={player.y}
            r="6"
            className={player.hitter ? "fill-primary-400" : "fill-primary/60"}
            stroke="white"
            strokeOpacity="0.6"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Net: mesh, tape along the top, and the two posts */}
      <path d="M110 88L150 38V28L110 78Z" fill="url(#court-net-mesh)" />
      <path
        d="M110 88V78L150 28V38"
        fill="none"
        stroke="white"
        strokeOpacity="0.8"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Ball: the group follows the ground path with its shadow, the ball itself adds height */}
      <motion.g
        initial={{ x: groundPath.x[0], y: groundPath.y[0] }}
        animate={playing ? groundPath : { x: groundPath.x[0], y: groundPath.y[0] }}
        transition={playing ? { ...loop, times: groundTimes, ease: "linear" } : still}
      >
        <ellipse rx="3" ry="1.3" fill="black" opacity="0.45" />
        <motion.circle
          r="2.6"
          fill="white"
          style={{ filter: "drop-shadow(0 0 1.5px rgba(255, 255, 255, 0.9))" }}
          initial={{ y: heightPath[0] }}
          animate={playing ? { y: heightPath } : { y: heightPath[0] }}
          transition={playing ? { ...loop, times: heightTimes, ease: heightEase } : still}
        />
      </motion.g>

      {/* Glass between the viewer and the court: left back wall and near side wall */}
      <g className="fill-white/[0.03] stroke-white/20" strokeWidth="0.6" strokeLinejoin="round">
        <path d="M10 88L50 38V8L10 58Z" />
        <path d="M10 88H210V58H10Z" />
      </g>
    </svg>
  );
}
