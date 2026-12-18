"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryView } from "@/data/catalog";
import { img } from "@/lib/images";
import { focusCss } from "@/lib/focus";
import { Sheet } from "@/components/ui/Sheet";

const ease = [0.22, 1, 0.36, 1] as const;

export function Lightbox({
  open,
  onClose,
  views,
  index,
  onIndex,
  name,
}: {
  open: boolean;
  onClose: () => void;
  views: GalleryView[];
  index: number;
  onIndex: (i: number) => void;
  name: string;
}) {
  const reduce = useReducedMotion();
  const n = views.length;
  const go = (d: number) => onIndex((index + d + n) % n);
  const v = views[index];

  return (
    <Sheet open={open} onClose={onClose} label={`${name} images`} side="full" panelClassName="bg-ink text-white">
      <div
        className="flex h-full flex-col"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 font-mono text-[12px] font-bold tracking-wider lg:px-10">
          <p>
            {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} {"//"} {v.label}
          </p>
          <button type="button" onClick={onClose} aria-label="Close image viewer" className="grid size-10 place-items-center transition-transform hover:rotate-90">
            <X size={24} strokeWidth={1.6} />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 lg:px-24">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-2 z-10 grid size-12 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-ink lg:left-8"
          >
            <ChevronLeft size={22} />
          </button>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={reduce ? false : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="relative aspect-[4/5] h-full max-h-[calc(100svh-9rem)] overflow-hidden bg-charcoal"
            >
              <div className="absolute inset-0" style={{ transform: focusCss(v.focus, v.scale) }}>
                <Image
                  src={img(v.src, 1400)}
                  alt={`${name}: ${v.label.toLowerCase()}`}
                  fill
                  sizes="(min-width: 1024px) 60vh, 100vw"
                  style={{ objectPosition: v.position }}
                  className="object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-2 z-10 grid size-12 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-ink lg:right-8"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <ul className="flex justify-center gap-2 px-5 py-4">
          {views.map((view, i) => (
            <li key={view.label}>
              <button
                type="button"
                onClick={() => onIndex(i)}
                aria-label={`Show ${view.label.toLowerCase()}`}
                aria-current={i === index}
                className={`h-[3px] w-10 transition-all lg:w-16 ${i === index ? "bg-white" : "bg-white/30 hover:bg-white/60"}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
