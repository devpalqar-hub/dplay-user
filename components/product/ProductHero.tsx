"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { ProductDetail } from "@/data/catalog";
import { Gallery } from "./Gallery";
import { BuyBox } from "./BuyBox";

/** Gallery + buy box. A giant outlined product name drifts sideways behind them as you scroll. */
export function ProductHero({ product }: { product: ProductDetail }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["4%", "-30%"]);

  return (
    <section ref={ref} aria-label={`${product.name} product details`} className="relative isolate overflow-hidden bg-[#f4f4f4]">
      <motion.span
        aria-hidden
        style={{ x, color: "transparent", WebkitTextStroke: "1.5px rgba(10,10,10,0.1)" }}
        className="pointer-events-none absolute left-0 top-[2%] -z-10 select-none whitespace-nowrap font-display text-[34vw] italic uppercase leading-none -skew-x-6"
      >
        {product.name}
      </motion.span>
      <div className="mx-auto grid max-w-[1600px] gap-8 px-5 pb-12 pt-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-[3vw] lg:px-10 lg:pb-[4vw]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Gallery name={product.name} badge={product.badge} views={product.gallery} />
        </div>
        <BuyBox product={product} />
      </div>
    </section>
  );
}
