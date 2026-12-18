"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { formatINR } from "@/data/products";
import { getCategory, itemsFor, type CategoryItem } from "@/data/categories";
import { img } from "@/lib/images";

const SCENE_SECONDS = 5;
const WIPE_SECONDS = 1.1;
const ease = [0.22, 1, 0.36, 1] as const;
const wipe = [0.76, 0, 0.24, 1] as const;



/** One camera move per scene: slow push-in, pan, pull-out, tilt. */
const moves = [
  { from: { scale: 1.28, x: "0%", y: "0%" }, to: { scale: 1.06, x: "0%", y: "0%" } },
  { from: { scale: 1.18, x: "-3%", y: "0%" }, to: { scale: 1.18, x: "3%", y: "0%" } },
  { from: { scale: 1.06, x: "0%", y: "0%" }, to: { scale: 1.3, x: "0%", y: "-2%" } },
  { from: { scale: 1.2, x: "0%", y: "3%" }, to: { scale: 1.2, x: "0%", y: "-3%" } },
];

const OPEN = "inset(0% 0% 0% 0%)";
const CLOSED = "inset(0% 0% 0% 100%)";
const pad = (n: number) => String(n).padStart(2, "0");

/** Running timecode (HH:MM:SS:FF at 24fps). Decorative, so it writes straight to the DOM. */
function Timecode({ playing }: { playing: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const t = elapsed.current / 1000;
      if (ref.current) ref.current.textContent = `00:${pad(Math.floor(t / 60) % 60)}:${pad(Math.floor(t) % 60)}:${pad(Math.floor((t % 1) * 24))}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return (
    <span ref={ref} aria-hidden className="tabular-nums">
      00:00:00:00
    </span>
  );
}

/**
 * Alternative category hero with the feel of a campaign film: scenes with camera moves, wipe cuts,
 * letterbox and timecode. Scenes are the category's cover products. To use a real video, replace the scene stack with a <video>.
 */
export function CategoryFilm({ slug }: { slug: string }) {
  const config = getCategory(slug)!;
  const items = itemsFor(config);
  const scenes = config.covers.map((id) => items.find((s) => s.id === id)).filter((s): s is CategoryItem => !!s);
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.35 });
  const [{ index, prev }, setCut] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const playing = !paused && inView && !reduce;
  const n = scenes.length;
  const scene = scenes[index];

  const go = (i: number) => setCut((c) => (i === c.index ? c : { index: (i + n) % n, prev: c.index }));

  return (
    <section
      ref={ref}
      aria-labelledby="category-heading"
      aria-roledescription="carousel"
      className="relative isolate h-[calc(100svh-6.5rem)] min-h-[600px] overflow-hidden bg-ink text-white lg:max-h-[940px]"
    >
      {/* Scenes */}
      {scenes.map((s, i) => {
        const state = i === index ? "in" : i === prev ? "under" : "off";
        const m = moves[i % moves.length];
        const visible = state !== "off";
        return (
          <motion.div
            key={s.id}
            aria-hidden={state !== "in"}
            initial={false}
            animate={{ clipPath: visible ? OPEN : CLOSED, opacity: visible ? 1 : 0 }}
            transition={{ clipPath: { duration: state === "in" && !reduce ? WIPE_SECONDS : 0, ease: wipe }, opacity: { duration: 0 } }}
            style={{ zIndex: state === "in" ? 2 : state === "under" ? 1 : 0 }}
            className="absolute inset-0"
          >
            <motion.div
              initial={false}
              animate={reduce ? undefined : visible ? m.to : m.from}
              transition={visible ? { duration: SCENE_SECONDS + 1.5, ease: "linear" } : { duration: 0 }}
              className="absolute inset-0"
            >
              <Image
                src={img(s.image, 1800)}
                alt={state === "in" ? `${s.name} — DPLAY` : ""}
                fill
                priority={i === 0}
                // every scene is preloaded: a cut must never reveal a photo that has not arrived yet
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                style={{ "--pos": s.position ?? "50% 50%", "--pos-wide": config.frame?.[s.id] ?? s.position ?? "50% 50%" } as CSSProperties}
                className="object-cover [object-position:var(--pos)] lg:[object-position:var(--pos-wide)]"
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* the bright edge that travels with each cut */}
      {prev !== null && !reduce && (
        <motion.span
          key={index}
          aria-hidden
          initial={{ left: "100%", opacity: 1 }}
          animate={{ left: "0%", opacity: [1, 1, 0] }}
          transition={{ duration: WIPE_SECONDS, ease: wipe }}
          className="absolute inset-y-0 z-[3] w-[2px] bg-white/90 shadow-[0_0_24px_4px_rgba(255,255,255,0.5)]"
        />
      )}

      {/* grade, grain and letterbox */}
      <div aria-hidden className="grain absolute inset-0 z-[4] bg-gradient-to-t from-black/90 via-black/20 to-black/55" />
      <div aria-hidden className="absolute inset-0 z-[4] bg-gradient-to-r from-black/55 via-transparent to-transparent" />
      {(["top-0 origin-top", "bottom-0 origin-bottom"] as const).map((c) => (
        <motion.div
          key={c}
          aria-hidden
          initial={reduce ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className={`absolute inset-x-0 z-[5] h-6 bg-black lg:h-9 ${c}`}
        />
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-5 pb-10 pt-10 lg:px-10 lg:pb-14 lg:pt-14">
        <div className="flex items-start justify-between gap-4 font-mono text-[11px] font-bold uppercase tracking-wider lg:text-[12px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-white/70">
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
              <li aria-current="page" className="text-white">
                {config.label}
              </li>
            </ol>
          </nav>
          <p className="flex shrink-0 items-center gap-2">
            <span aria-hidden className={`inline-block size-2 rounded-full bg-[#e5372b] ${playing ? "animate-pulse" : "opacity-40"}`} />
            <Timecode playing={playing} />
          </p>
        </div>

        <div>
          <div className="grid gap-4 lg:grid-cols-[1fr_minmax(0,30vw)] lg:items-end lg:gap-10">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="font-mono text-[11px] font-bold tracking-wider text-white/80 lg:text-[13px]"
              >
                THE {config.noun[0].toUpperCase()} EDIT {"//"} DROP_003
              </motion.p>
              <h1 id="category-heading" aria-label={config.label} className="font-display text-[23vw] italic uppercase leading-[0.9] -skew-x-6 sm:text-[16vw] lg:text-[12vw]">
                <span aria-hidden className="block overflow-hidden whitespace-nowrap px-[0.06em]">
                  {config.label.split("").map((ch, i) => (
                    <motion.span
                      key={i}
                      className="inline-block"
                      initial={reduce ? false : { y: "115%", rotate: 6 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ duration: 1, delay: 0.35 + i * 0.06, ease }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>

            {/* scene caption */}
            <div className="min-h-[136px] lg:min-h-[170px] lg:text-right">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={scene.id}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <p className="font-mono text-[11px] font-bold tracking-wider text-white/70">
                    SCENE {pad(index + 1)} / {pad(n)} {"//"} {scene.spec.fabric}
                  </p>
                  <p className="-mx-3 overflow-hidden px-3 font-display text-[30px] italic uppercase leading-[1.05] -skew-x-6 lg:text-[2.6vw]">
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.7, delay: 0.4, ease }}
                    >
                      {scene.name}
                    </motion.span>
                  </p>
                  <p className="mt-1 text-[14px] text-white/85">{scene.tagline}</p>
                  <Link
                    href={scene.href}
                    className="group mt-3 inline-flex min-h-11 items-center gap-3 border border-white bg-white px-5 font-mono text-[12px] font-bold uppercase tracking-wider text-ink transition-colors duration-300 hover:bg-transparent hover:text-white"
                  >
                    SHOP THIS {config.noun[0].toUpperCase()} · {formatINR(scene.price)}
                    <ArrowUpRight aria-hidden size={15} strokeWidth={2.25} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* transport: pause + scene bars */}
          <div className="mt-5 flex items-center gap-3">
            {!reduce && (
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Play the film" : "Pause the film"}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-white/70 transition-colors hover:bg-white hover:text-ink active:scale-90"
              >
                {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
              </button>
            )}
            <ul className="flex flex-1 gap-1.5 lg:gap-2">
              {scenes.map((s, i) => {
                const active = i === index;
                return (
                  <li key={s.id} className="flex-1">
                    <button
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Scene ${i + 1}: ${s.name}`}
                      aria-current={active}
                      className="group flex h-11 w-full items-center"
                    >
                      <span className="relative block h-[3px] w-full overflow-hidden bg-white/30 transition-colors group-hover:bg-white/50">
                        {i < index && <span className="absolute inset-0 bg-white" />}
                        {active && (
                          <motion.span
                            key={`${index}-${playing}`}
                            className="absolute inset-0 origin-left bg-white"
                            initial={{ scaleX: playing ? 0 : 1, opacity: playing ? 1 : 0.6 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: playing ? SCENE_SECONDS : 0, ease: "linear" }}
                            onAnimationComplete={() => playing && go(index + 1)}
                          />
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p aria-hidden className="hidden shrink-0 font-mono text-[11px] font-bold tracking-wider text-white/70 sm:block">
              {items.length} STYLES ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
