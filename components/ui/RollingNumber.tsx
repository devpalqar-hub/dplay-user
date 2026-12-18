"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

function Digit({ value }: { value: string }) {
  const reduce = useReducedMotion();
  return (
    <span className="relative inline-block h-[1em] w-[0.56em] overflow-hidden align-top leading-none">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          initial={reduce ? false : { y: "100%" }}
          animate={{ y: 0 }}
          exit={reduce ? undefined : { y: "-100%" }}
          transition={{ duration: 0.4, ease }}
          className="absolute inset-0 text-center"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Indian-formatted amount whose digits roll like a counter when the value changes. */
export function RollingNumber({ value, prefix = "₹", className = "" }: { value: number; prefix?: string; className?: string }) {
  const text = value.toLocaleString("en-IN");
  const chars = text.split("");
  return (
    <span className={`inline-flex h-[1em] leading-none ${className}`}>
      <span className="sr-only">{`${prefix}${text}`}</span>
      <span aria-hidden className="inline-flex">
        <span>{prefix}</span>
        {chars.map((ch, i) => {
          const fromEnd = chars.length - i;
          return /\d/.test(ch) ? <Digit key={fromEnd} value={ch} /> : <span key={fromEnd}>{ch}</span>;
        })}
      </span>
    </span>
  );
}
