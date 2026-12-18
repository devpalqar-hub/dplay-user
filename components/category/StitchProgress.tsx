"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Scroll progress as a line of stitches sewn across the page under the header,
 * led by a shirt button. Blends against whatever is behind it, so it reads on light and dark.
 */
export function StitchProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const clip = useTransform(p, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  const left = useTransform(p, (v) => `${v * 100}%`);
  const opacity = useTransform(p, [0, 0.02], [0, 1]);

  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none sticky top-16 z-40 h-0 mix-blend-difference">
      <div className="relative h-[3px]">
        <motion.div
          style={{ clipPath: clip, backgroundImage: "repeating-linear-gradient(90deg, #fff 0 10px, transparent 10px 16px)" }}
          className="absolute inset-0"
        />
        <motion.span
          style={{
            left,
            opacity,
            backgroundImage: "radial-gradient(circle at 35% 50%, #000 0 1.3px, transparent 1.6px), radial-gradient(circle at 65% 50%, #000 0 1.3px, transparent 1.6px)",
          }}
          className="absolute -top-[5px] size-[13px] -translate-x-1/2 rounded-full bg-white"
        />
      </div>
    </div>
  );
}
