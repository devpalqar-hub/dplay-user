"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import type { GalleryView } from "@/data/catalog";
import { img } from "@/lib/images";
import { focusCss } from "@/lib/focus";
import { Lightbox } from "./Lightbox";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * One scroll-snap stage serves touch (swipe), mouse (arrows, thumbnails, keyboard) and screen readers.
 * Desktop adds a cursor-tracking zoom; any tap/click opens the full-screen viewer.
 */
export function Gallery({ name, badge, views }: { name: string; badge: string; views: GalleryView[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const n = views.length;

  const scrollTo = (i: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollTo({ left: ((i + n) % n) * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  const track = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ox", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--oy", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const closeViewer = () => {
    setLightbox(false);
    const el = scroller.current;
    if (el) el.scrollTo({ left: index * el.clientWidth, behavior: "auto" });
  };

  return (
    <div className="grid gap-3 lg:grid-cols-[84px_1fr]">
      {/* Thumbnails: a vertical "contact sheet" on desktop, a row on mobile */}
      <ul className="order-2 flex gap-2 lg:order-1 lg:flex-col" aria-label="Choose image">
        {views.map((v, i) => (
          <motion.li
            key={v.label}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: [0, 1, 0.45, 1], y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 + i * 0.09, ease }}
            className="w-[22%] lg:w-full"
          >
            <button
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Show ${v.label.toLowerCase()}`}
              aria-current={i === index}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-[#e4e4e4]"
            >
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                <div className="absolute inset-0" style={{ transform: focusCss(v.focus, v.scale) }}>
                  <Image src={img(v.src, 300)} alt="" fill sizes="84px" style={{ objectPosition: v.position }} className="object-cover" />
                </div>
              </div>
              <span
                aria-hidden
                className={`absolute inset-0 border-2 transition-colors duration-300 ${i === index ? "border-ink" : "border-transparent group-hover:border-black/30"}`}
              />
            </button>
          </motion.li>
        ))}
      </ul>

      <motion.div
        id="pdp-stage"
        initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1, ease }}
        className="relative order-1 overflow-hidden bg-[#e4e4e4] lg:order-2"
      >
        <ul
          ref={scroller}
          onScroll={onScroll}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") scrollTo(index + 1);
            if (e.key === "ArrowLeft") scrollTo(index - 1);
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${name} images`}
          className="hide-scrollbar flex snap-x snap-mandatory overflow-x-auto outline-offset-[-3px]"
        >
          {views.map((v, i) => (
            <li
              key={v.label}
              onPointerMove={track}
              aria-label={`${i + 1} of ${n}: ${v.label}`}
              className="group relative aspect-[4/5] w-full shrink-0 snap-center overflow-hidden"
            >
              <div
                className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.7]"
                style={{ transformOrigin: "var(--ox, 50%) var(--oy, 50%)" }}
              >
                <div className="absolute inset-0" style={{ transform: focusCss(v.focus, v.scale) }}>
                  <Image
                    src={img(v.src, 1200)}
                    alt={`${name}: ${v.label.toLowerCase()}`}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    style={{ objectPosition: v.position }}
                    className="object-cover"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(true)}
                aria-label={`Open ${v.label.toLowerCase()} full screen`}
                className="absolute inset-0 cursor-zoom-in"
              />
            </li>
          ))}
        </ul>

        {/* overlays (never block the stage) */}
        <span className="pointer-events-none absolute left-3 top-3 bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
          {badge}
        </span>
        <p className="pointer-events-none absolute right-3 top-3 bg-white/85 px-2 py-1 font-mono text-[10px] font-bold tracking-wider backdrop-blur-sm" aria-live="polite">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <p className="pointer-events-none absolute bottom-3 left-3 bg-white px-2 py-1 font-mono text-[10px] font-bold tracking-wider">
          {views[index].label}
        </p>
        <div className="absolute bottom-3 right-3 flex gap-2">
          <button
            type="button"
            onClick={() => scrollTo(index - 1)}
            aria-label="Previous image"
            className="grid size-10 place-items-center rounded-full bg-white/90 transition-all hover:bg-ink hover:text-white active:scale-90"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollTo(index + 1)}
            aria-label="Next image"
            className="grid size-10 place-items-center rounded-full bg-white/90 transition-all hover:bg-ink hover:text-white active:scale-90"
          >
            <ChevronRight size={18} />
          </button>
          <button
            type="button"
            onClick={() => setLightbox(true)}
            aria-label="View full screen"
            className="hidden size-10 place-items-center rounded-full bg-white/90 transition-all hover:bg-ink hover:text-white active:scale-90 sm:grid"
          >
            <Expand size={16} />
          </button>
        </div>
      </motion.div>

      <Lightbox open={lightbox} onClose={closeViewer} views={views} index={index} onIndex={setIndex} name={name} />
    </div>
  );
}
