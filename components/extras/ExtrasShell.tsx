"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { extrasTabs } from "@/data/categories";

/**
 * Shared frame for the Extras heroes (accessories, caps, gift cards): dark stage, breadcrumb,
 * section tabs, the orbit, and the caption for whichever card is at the front.
 */
export function ExtrasShell({
  title,
  activeHref,
  intro,
  orbit,
  caption,
  onPrev,
  onNext,
  position,
}: {
  /** page heading for assistive tech; the giant orbit word is the visual title */
  title: string;
  activeHref: string;
  intro: string;
  orbit: ReactNode;
  caption: ReactNode;
  onPrev: () => void;
  onNext: () => void;
  /** e.g. "02 / 06" */
  position: string;
}) {
  return (
    <section aria-labelledby="extras-heading" aria-roledescription="carousel" className="relative isolate overflow-hidden bg-ink pb-8 text-white lg:pb-[2.5vw]">
      <div
        aria-hidden
        className="grain absolute inset-0 -z-10"
        style={{ backgroundImage: "radial-gradient(ellipse 70% 55% at 50% 42%, #3a3a3a 0%, #151515 55%, #0a0a0a 100%)" }}
      />

      <div className="mx-auto max-w-[1600px] px-5 pt-5 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] font-bold uppercase tracking-wider">
            <ol className="flex flex-wrap items-center gap-2 text-white/60">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/shop" className="hover:text-white">
                  Shop
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-white/60">Extras</li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                {title}
              </li>
            </ol>
          </nav>

          <nav aria-label="Extras" className="-mx-5 px-5 lg:mx-0 lg:px-0">
            <ul className="grid grid-cols-3 gap-1.5 sm:inline-flex sm:gap-2">
              {extrasTabs.map((t) => {
                const on = t.href === activeHref;
                return (
                  <li key={t.href} className="min-w-0">
                    <Link
                      href={t.href}
                      aria-current={on ? "page" : undefined}
                      className={`relative grid min-h-11 place-items-center overflow-hidden border px-2 font-mono text-[10px] font-bold tracking-wider transition-colors duration-300 sm:px-4 sm:text-[12px] ${
                        on ? "border-white text-ink" : "border-white/30 hover:border-white"
                      }`}
                    >
                      {on && <motion.span layoutId="extras-tab" className="absolute inset-0 bg-white" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                      <span className="relative truncate">{t.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <h1 id="extras-heading" className="sr-only">
          {title}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-6 max-w-[17rem] text-center font-mono text-[12px] leading-snug text-white/75 sm:max-w-md lg:mt-[1.5vw] lg:text-[13px]"
        >
          {intro}
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 lg:mt-2"
      >
        {orbit}
      </motion.div>

      <div className="mx-auto mt-2 flex max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-5 lg:px-10">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-ink active:scale-90 sm:size-11"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="min-h-[132px] min-w-0 flex-1 text-center">{caption}</div>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-white/60 transition-colors hover:bg-white hover:text-ink active:scale-90 sm:size-11"
        >
          <ChevronRight size={18} />
        </button>
      </div>
      <p className="mt-2 text-center font-mono text-[10px] tracking-wider text-white/45">
        {position} · DRAG TO SPIN
      </p>
    </section>
  );
}
