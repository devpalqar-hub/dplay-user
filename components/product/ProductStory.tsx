"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import type { ProductDetail } from "@/data/catalog";
import { img } from "@/lib/images";
import { focusOffset } from "@/lib/focus";

const ease = [0.22, 1, 0.36, 1] as const;

function FeatureRow({ n, title, text, active }: { n: number; title: string; text: string; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  return (
    <li ref={ref} className="relative flex min-h-[44svh] flex-col justify-center py-8 lg:min-h-[58svh]">
      <motion.span
        aria-hidden
        initial={reduce ? false : { scaleX: 0 }}
        animate={seen ? { scaleX: 1 } : undefined}
        transition={{ duration: 1, ease }}
        className="mb-6 block h-px origin-left bg-ink"
      />
      <p
        aria-hidden
        className={`font-display text-[22vw] italic leading-none transition-all duration-700 sm:text-[12vw] lg:text-[8vw] ${
          active ? "text-ink" : "text-transparent"
        }`}
        style={active ? undefined : { WebkitTextStroke: "1.5px rgba(10,10,10,0.35)" }}
      >
        {String(n).padStart(2, "0")}
      </p>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28 }}
        animate={seen ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.8, delay: 0.15, ease }}
      >
        <h3 className="mt-2 font-display text-[28px] uppercase leading-none tracking-wide lg:text-[2.2vw]">{title}</h3>
        <p className="mt-3 max-w-md text-[14px] leading-relaxed text-black/75 lg:text-[15px]">{text}</p>
      </motion.div>
    </li>
  );
}

/**
 * Guided tour: the photo stays pinned while the page scrolls through the features,
 * and the camera glides to the matching part of the garment.
 */
export function ProductStory({ product }: { product: ProductDetail }) {
  const list = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const n = product.features.length;
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 55%", "end 55%"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    setActive((cur) => (cur === i ? cur : i));
  });

  const f = product.features[active];
  const off = focusOffset(f.focus, f.focus.scale);

  return (
    <section aria-labelledby="story-heading" className="bg-white py-12 lg:py-[4vw]">
      <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end lg:mb-[2.5vw]">
          <h2 id="story-heading" className="font-display text-[44px] uppercase leading-[0.95] lg:text-[3.6vw]">
            LOOK
            <br />
            CLOSER
          </h2>
          <p className="max-w-xs font-mono text-[12px] text-black/60">
            {n} DETAILS {"//"} {product.name}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-[5vw]">
          <div className="sticky top-16 z-10 -mx-5 self-start bg-white px-5 pb-3 pt-2 lg:top-24 lg:mx-0 lg:bg-transparent lg:p-0">
            <div className="relative aspect-[16/11] overflow-hidden bg-[#e4e4e4] lg:aspect-[4/5]">
              <motion.div
                className="absolute inset-0"
                animate={{ scale: f.focus.scale, x: `${off.x}%`, y: `${off.y}%` }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 20 }}
              >
                <Image
                  src={img(product.image, 1400)}
                  alt={`${product.name}, showing: ${f.title.toLowerCase()}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  style={{ objectPosition: product.position }}
                  className="object-cover"
                />
              </motion.div>

              {/* viewfinder: corner brackets + a label that follows the active feature */}
              {(["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"] as const).map((c) => (
                <span key={c} aria-hidden className={`pointer-events-none absolute size-5 border-white mix-blend-difference ${c}`} />
              ))}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-[11px] font-bold tracking-wider text-white"
                    aria-live="polite"
                  >
                    {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} {"//"} {f.title}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <ul ref={list}>
            {product.features.map((feat, i) => (
              <FeatureRow key={feat.title} n={i + 1} title={feat.title} text={feat.text} active={i === active} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
