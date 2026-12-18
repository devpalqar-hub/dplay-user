"use client";

import { motion, useReducedMotion } from "framer-motion";
import { catalog } from "@/data/catalog";

const ease = [0.22, 1, 0.36, 1] as const;

/** Compact on purpose: on a phone the products should start within one thumb-scroll. */
export function ShopHero() {
  const reduce = useReducedMotion();
  return (
    <section
      aria-labelledby="shop-heading"
      className="grain relative isolate overflow-hidden bg-[#c4c4c4] px-5 pb-6 pt-7 lg:px-10 lg:pb-[2vw] lg:pt-[2.5vw]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 20% 15%, #e2e2e2 0%, transparent 55%), radial-gradient(ellipse at 85% 30%, #d6d6d6 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, #9a9a9a 0%, transparent 60%)",
      }}
    >
      <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-4">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-mono text-[11px] font-bold uppercase tracking-wider lg:text-[13px]"
          >
            <span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-ink align-middle" />
            {"// THE FULL STORE"}
          </motion.p>
          <h1
            id="shop-heading"
            aria-label="Shop all"
            className="mt-2 font-display text-[19vw] italic uppercase leading-[0.88] -skew-x-6 sm:text-[13vw] lg:text-[9vw]"
          >
            {["SHOP", "ALL"].map((w, i) => (
              <span key={w} aria-hidden className="block overflow-hidden pr-2 lg:mr-[0.2em] lg:inline-block lg:align-bottom">
                <motion.span
                  className={`inline-block ${i === 1 ? "text-outline" : ""}`}
                  initial={reduce ? false : { y: "115%", rotate: 5 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="shrink-0 pb-2 text-right font-mono text-[11px] font-bold leading-snug tracking-wider lg:text-[13px]"
        >
          {catalog.length} PIECES
          <span className="block font-normal text-black/60">LIMITED RUNS</span>
        </motion.p>
      </div>
    </section>
  );
}
