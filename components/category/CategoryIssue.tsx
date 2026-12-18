"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { formatINR } from "@/data/products";
import { getCategory, itemsFor, specText, type CategoryConfig, type CategoryItem } from "@/data/categories";
import { img } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;
const turnEase = [0.65, 0, 0.35, 1] as const;
const TURN_SECONDS = 0.95;
const AUTO_SECONDS = 6;


const pad = (n: number) => String(n).padStart(2, "0");

/** A plausible-looking barcode: fixed bar widths so it never changes between renders. */
const BARS = [2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2];

function Barcode({ code }: { code: string }) {
  return (
    <div aria-hidden className="bg-white px-[1.4cqw] pb-[0.6cqw] pt-[1.2cqw] text-ink">
      <div className="flex h-[8cqw] items-stretch gap-[0.35cqw]">
        {BARS.map((w, i) => (
          <span key={i} className={i % 2 ? "bg-transparent" : "bg-ink"} style={{ width: `${w * 0.32}cqw` }} />
        ))}
      </div>
      <p className="mt-[0.4cqw] text-center font-mono text-[1.9cqw] tracking-[0.18em]">{code}</p>
    </div>
  );
}

/** One magazine cover. Sized with container units so the type scales with the cover. */
function Cover({ config, product, n, live }: { config: CategoryConfig; product: CategoryItem; n: number; live: boolean }) {
  const title = config.issue!.title.join(" ").replace(/.$/, "");
  return (
    <div className="@container absolute inset-0 overflow-hidden bg-ink text-white">
      <Image
        src={img(product.image, 1400)}
        alt={live ? `${product.name} on the cover of DPLAY ${title.toLowerCase()}` : ""}
        fill
        loading="eager"
        priority={n === 0}
        sizes="(min-width: 1024px) 38vw, 92vw"
        style={{ objectPosition: config.frame?.[product.id] ?? product.position }}
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />

      {/* masthead */}
      <div className="absolute inset-x-0 top-0 px-[4cqw] pt-[3cqw]">
        <div className="flex items-center justify-between font-mono text-[2.3cqw] font-bold tracking-[0.14em]">
          <span>{title}</span>
          <span>NO. {pad(n + 1)}</span>
        </div>
        <p aria-hidden className="mt-[0.5cqw] font-display text-[30cqw] italic uppercase leading-[0.8] -skew-x-6">
          DPLAY
        </p>
        <p className="mt-[1.5cqw] max-w-[46cqw] font-mono text-[2.4cqw] font-bold uppercase leading-snug tracking-[0.12em]">
          {specText(config, product.spec)}
        </p>
      </div>

      {/* price sticker */}
      <div className="absolute right-[5cqw] top-[48%] grid size-[21cqw] -rotate-12 place-items-center rounded-full bg-white text-center text-ink shadow-lg">
        <p className="leading-none">
          <span className="block font-mono text-[2.2cqw] font-bold tracking-wider">ONLY</span>
          <span className="block font-display text-[6cqw]">{formatINR(product.price)}</span>
        </p>
      </div>

      {/* cover line */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[3cqw] px-[4cqw] pb-[4cqw]">
        <div className="min-w-0">
          <p className="font-mono text-[2.4cqw] font-bold tracking-[0.14em] text-white/80">COVER STORY</p>
          <p className="font-display text-[10.5cqw] italic uppercase leading-[0.9] -skew-x-6">{product.name}</p>
          <p className="mt-[1cqw] text-[3.1cqw] text-white/85">{product.tagline}</p>
          <Link
            href={product.href}
            tabIndex={live ? undefined : -1}
            className="group mt-[2.5cqw] inline-flex min-h-11 items-center gap-2 bg-white px-4 font-mono text-[12px] font-bold uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-white"
          >
            SHOP THE COVER
            <ArrowUpRight aria-hidden size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="w-[22cqw] shrink-0">
          <Barcode code={`8 ${config.issue!.no}${pad(n + 1)} 2026`} />
        </div>
      </div>
    </div>
  );
}

type Turn = { id: number; from: number; dir: 1 | -1 };

/** Category hero as a magazine: each product is a cover, and covers change with a 3D page turn. */
export function CategoryIssue({ slug }: { slug: string }) {
  const config = getCategory(slug)!;
  const items = itemsFor(config);
  const covers = config.covers.map((id) => items.find((s) => s.id === id)).filter((s): s is CategoryItem => !!s);
  const issue = config.issue!;
  const [titleA, titleB] = issue.title;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [auto, setAuto] = useState(true);
  const [hover, setHover] = useState(false);
  const swipe = useRef<number | null>(null);
  const turnId = useRef(0);
  const n = covers.length;
  const playing = auto && inView && !hover && !reduce;

  // desktop tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const tiltX = useSpring(rx, { stiffness: 150, damping: 18 });
  const tiltY = useSpring(ry, { stiffness: 150, damping: 18 });

  const goTo = (target: number, manual: boolean) => {
    const next = (target + n) % n;
    if (next === index) return;
    if (manual) setAuto(false);
    const forward = (next - index + n) % n <= n / 2;
    if (!reduce) setTurn({ id: ++turnId.current, from: index, dir: forward ? 1 : -1 });
    setIndex(next);
  };

  // auto-advance until the visitor takes over
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      setTurn({ id: ++turnId.current, from: index, dir: 1 });
      setIndex((i) => (i + 1) % n);
    }, AUTO_SECONDS * 1000);
    return () => clearTimeout(t);
  }, [playing, index, n]);

  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  const onSwipeStart = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipe.current = e.clientX;
  };
  const onSwipeEnd = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 45) goTo(index + (dx < 0 ? 1 : -1), true);
  };

  // which cover sits underneath while a page is turning
  const base = turn && turn.dir === -1 ? turn.from : index;
  const flying = turn ? (turn.dir === 1 ? turn.from : index) : null;
  const product = covers[index];

  return (
    <section
      ref={ref}
      aria-labelledby="category-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative isolate overflow-hidden pb-10 lg:pb-[3vw]"
    >
      <div
        aria-hidden
        className="grain absolute inset-0 -z-10 bg-[#c4c4c4]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 15%, #e2e2e2 0%, transparent 55%), radial-gradient(ellipse at 85% 30%, #d6d6d6 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, #9a9a9a 0%, transparent 60%)",
        }}
      />

      <div className="mx-auto grid max-w-[1600px] gap-8 px-5 pt-5 lg:grid-cols-[1fr_minmax(0,auto)] lg:items-center lg:gap-[4vw] lg:px-10 lg:pt-[2vw]">
        {/* Editorial column */}
        <div className="flex flex-col">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] font-bold uppercase tracking-wider">
            <ol className="flex flex-wrap items-center gap-2 text-black/60">
              <li>
                <Link href="/" className="hover:text-black">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/shop" className="hover:text-black">
                  Shop
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-black">
                {config.label}
              </li>
            </ol>
          </nav>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 font-mono text-[11px] font-bold tracking-wider lg:mt-[2vw] lg:text-[13px]"
          >
            DPLAY MAGAZINE {"//"} ISSUE {issue.no}
          </motion.p>
          <h1 id="category-heading" aria-label={`${config.label}: ${titleA} ${titleB}`.toLowerCase().replace(/.$/, "")} className="mt-1 font-display text-[15vw] italic uppercase leading-[0.88] -skew-x-6 sm:text-[11vw] lg:text-[6.4vw]">
            {[titleA, titleB].map((line, li) => (
              <span key={line} aria-hidden className="block overflow-hidden px-[0.04em]">
                <motion.span
                  className={`block ${li === 1 ? "text-outline" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.25 + li * 0.14, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-4 hidden max-w-md text-[14px] text-black/75 sm:block lg:text-[15px]"
          >
            {issue.intro}
          </motion.p>

          {/* Contents (desktop) */}
          <div className="mt-8 hidden lg:block">
            <p className="mb-2 font-mono text-[11px] font-bold tracking-wider">IN THIS ISSUE</p>
            <ol className="border-t border-ink">
              {covers.map((c, i) => {
                const on = i === index;
                return (
                  <li key={c.id} className="border-b border-ink/25">
                    <button
                      type="button"
                      onClick={() => goTo(i, true)}
                      aria-current={on}
                      className="group relative flex min-h-12 w-full items-center gap-4 overflow-hidden text-left"
                    >
                      <span
                        aria-hidden
                        className={`absolute inset-0 origin-left bg-ink transition-transform duration-500 ease-out ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-[0.02]"}`}
                      />
                      <span className={`relative w-10 pl-2 font-mono text-[12px] font-bold transition-colors ${on ? "text-white" : ""}`}>{pad(i + 1)}</span>
                      <span className={`relative flex-1 font-display text-[1.5vw] uppercase leading-none transition-all duration-300 ${on ? "translate-x-1 text-white" : "group-hover:translate-x-1"}`}>
                        {c.name}
                      </span>
                      <span className={`relative pr-3 font-mono text-[11px] transition-colors ${on ? "text-white/80" : "text-black/60"}`}>
                        {c.spec.fabric} · {formatINR(c.price)}
                      </span>
                      {on && playing && (
                        <motion.span
                          key={`${index}-auto`}
                          aria-hidden
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_SECONDS, ease: "linear" }}
                          className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-white/70"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
            <a href="#finder-heading" className="mt-5 inline-flex min-h-11 items-center gap-2 font-mono text-[12px] font-bold tracking-wider underline underline-offset-4 hover:opacity-60">
              ALL {items.length} {config.noun[1].toUpperCase()} <ArrowDown size={14} />
            </a>
          </div>
        </div>

        {/* The magazine */}
        <div className="flex flex-col items-center">
          <div
            onPointerMove={onTilt}
            onPointerLeave={resetTilt}
            onPointerDown={onSwipeStart}
            onPointerUp={onSwipeEnd}
            onPointerCancel={() => (swipe.current = null)}
            className="relative w-full touch-pan-y select-none [perspective:1800px] lg:w-[min(38vw,calc((100svh-13rem)*0.8))]"
          >
            <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }} className="relative aspect-[4/5]">
              {/* back issues */}
              {[
                "translate-x-[3.5%] translate-y-[2.5%] rotate-[4deg] bg-[#e9e6df]",
                "translate-x-[1.8%] translate-y-[1.2%] rotate-[2deg] bg-[#f4f2ec]",
              ].map((c) => (
                <span key={c} aria-hidden className={`absolute inset-0 shadow-xl ${c}`} />
              ))}

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 40, rotate: -3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.15, ease }}
                className="absolute inset-0 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.7)] [transform-style:preserve-3d]"
                role="group"
                aria-roledescription="slide"
                aria-label={`Cover ${index + 1} of ${n}: ${product.name}`}
              >
                {/* every cover is mounted so a turn never reveals an unloaded photo */}
                {covers.map((c, i) => (
                  <div key={c.id} inert={i !== base} aria-hidden={i !== base} className={`absolute inset-0 ${i === base ? "z-[1]" : "invisible"}`}>
                    <Cover config={config} product={c} n={i} live={i === base && !turn} />
                  </div>
                ))}

                {/* the page that is turning */}
                {turn && flying !== null && (
                  <motion.div
                    key={turn.id}
                    aria-hidden
                    inert
                    initial={{ rotateY: turn.dir === 1 ? 0 : -105 }}
                    animate={{ rotateY: turn.dir === 1 ? -105 : 0 }}
                    transition={{ duration: TURN_SECONDS, ease: turnEase }}
                    onAnimationComplete={() => setTurn(null)}
                    style={{ transformOrigin: "0% 50%", backfaceVisibility: "hidden" }}
                    className="absolute inset-0 z-[3]"
                  >
                    <Cover config={config} product={covers[flying]} n={flying} live={false} />
                    <motion.span
                      initial={{ opacity: turn.dir === 1 ? 0 : 0.7 }}
                      animate={{ opacity: turn.dir === 1 ? 0.7 : 0 }}
                      transition={{ duration: TURN_SECONDS, ease: turnEase }}
                      className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/30 to-transparent"
                    />
                  </motion.div>
                )}

                {/* gloss sweep after each turn */}
                {!reduce && (
                  <span aria-hidden className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
                    <motion.span
                      key={`sheen-${index}`}
                      initial={{ x: "-130%" }}
                      animate={{ x: "130%" }}
                      transition={{ duration: 1.3, delay: turn ? TURN_SECONDS * 0.6 : 0.9, ease: "easeInOut" }}
                      className="absolute inset-0 bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.28)_50%,transparent_65%)]"
                    />
                  </span>
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* page controls */}
          <div className="mt-7 flex w-full items-center justify-between gap-3 lg:mt-9 lg:w-[min(38vw,calc((100svh-13rem)*0.8))]">
            <button
              type="button"
              onClick={() => goTo(index - 1, true)}
              aria-label="Previous cover"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-white active:scale-90"
            >
              <ChevronLeft size={18} />
            </button>
            <ol className="flex items-center gap-1" aria-label="Covers">
              {covers.map((c, i) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => goTo(i, true)}
                    aria-label={`Cover ${i + 1}: ${c.name}`}
                    aria-current={i === index}
                    className="grid h-11 min-w-9 place-items-center font-mono text-[12px] font-bold"
                  >
                    <span className={`border-b-2 pb-0.5 transition-colors ${i === index ? "border-ink" : "border-transparent text-black/45 hover:text-black"}`}>{pad(i + 1)}</span>
                  </button>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => goTo(index + 1, true)}
              aria-label="Next cover"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-white active:scale-90"
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <p className="mt-2 font-mono text-[10px] tracking-wider text-black/55 lg:hidden">SWIPE THE COVER TO TURN THE PAGE</p>
        </div>
      </div>
    </section>
  );
}
