"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useAnimate, useInView, useReducedMotion } from "framer-motion";
import { Check, Copy, Heart, Minus, Plus, RefreshCw, Ruler, Share2, ShieldCheck, Truck } from "lucide-react";
import type { ProductDetail } from "@/data/catalog";
import { couponOffer } from "@/data/homepage";
import { formatINR } from "@/data/products";
import { MAX_QTY, addToBag, openBag, useBagCount } from "@/lib/cart";
import { img } from "@/lib/images";
import { useIsClient } from "@/lib/useIsClient";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { Accordion, type AccordionItem } from "./Accordion";
import { SizeGuide } from "./SizeGuide";

const ease = [0.22, 1, 0.36, 1] as const;
const FLY_W = 120;
const FLY_H = 150;

type Point = { x: number; y: number };
type Flight = { id: number; from: Point; to: Point };
type Pin = { kind: "idle" } | { kind: "ok"; date: string } | { kind: "bad" };

const centre = (r: DOMRect): Point => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 });

export function BuyBox({ product }: { product: ProductDetail }) {
  const reduce = useReducedMotion();
  const isClient = useIsClient();
  const bagCount = useBagCount();

  const needsSize = product.sizes.length > 0;
  const oneSize = product.sizes.length === 1;
  const [color, setColor] = useState(product.swatches[0].name);
  const [size, setSize] = useState<string | null>(oneSize ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [added, setAdded] = useState(false);
  const [flight, setFlight] = useState<Flight | null>(null);
  const [guide, setGuide] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [pin, setPin] = useState("");
  const [pinState, setPinState] = useState<Pin>({ kind: "idle" });

  const cta = useRef<HTMLButtonElement>(null);
  const [sizeScope, animateSize] = useAnimate<HTMLFieldSetElement>();
  const ctaInView = useInView(cta);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const commit = () => {
    addToBag(
      { id: product.id, name: product.name, price: product.price, image: product.image, position: product.position, href: product.href, size: size ?? "", color },
      qty,
    );
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 3200);
  };

  const onAdd = () => {
    if (needsSize && !size) {
      setSizeError(true);
      sizeScope.current?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      if (!reduce) animateSize(sizeScope.current, { x: [0, -9, 9, -6, 6, 0] }, { duration: 0.45 });
      return;
    }
    const target = document.querySelector<HTMLElement>("[data-bag-target]");
    const source = document.getElementById("pdp-stage") ?? cta.current;
    if (reduce || !target || !source) return commit();
    const stage = source.getBoundingClientRect();
    // On mobile the stage may be scrolled out of view: launch from the CTA instead.
    const visible = stage.bottom > 0 && stage.top < window.innerHeight;
    const from = centre((visible ? source : (cta.current ?? source)).getBoundingClientRect());
    setFlight({ id: Date.now(), from, to: centre(target.getBoundingClientRect()) });
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(couponOffer.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: the code is visible, the user can type it */
    }
  };

  const share = async () => {
    const data = { title: `${product.name} — DPLAY`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else await navigator.clipboard.writeText(data.url);
      setShared(true);
      setTimeout(() => setShared(false), 1800);
    } catch {
      /* share sheet dismissed */
    }
  };

  // Demo logic: a real build would call a serviceability API with the pincode.
  const checkPin = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[1-9]\d{5}$/.test(pin)) return setPinState({ kind: "bad" });
    const d = new Date();
    d.setDate(d.getDate() + 4);
    setPinState({ kind: "ok", date: d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" }) });
  };

  const sections: AccordionItem[] = [
    { id: "desc", title: "Description", body: <p>{product.description}</p> },
    {
      id: "fit",
      title: "Details & Fit",
      body: (
        <>
          <p className="mb-3">{product.fit}</p>
          <ul className="list-disc space-y-1 pl-5">
            {product.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: "care",
      title: "Material & Care",
      body: (
        <div className="grid gap-4 sm:grid-cols-2">
          <ul className="list-disc space-y-1 pl-5">
            {product.material.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <ul className="list-disc space-y-1 pl-5">
            {product.care.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "ship",
      title: "Shipping & Returns",
      body: (
        <ul className="list-disc space-y-1 pl-5">
          <li>Free shipping on orders above ₹999.</li>
          <li>Easy returns within 7 days.</li>
          <li>Need help? Our support team is available 24/7.</li>
        </ul>
      ),
    },
  ];

  const lastFew = product.stockLeft !== undefined;
  const addLabel = added ? "ADDED TO BAG" : needsSize && !size ? "SELECT A SIZE" : "ADD TO BAG";

  return (
    <div className="relative z-10 flex flex-col gap-6 lg:pl-2">
      {/* Title block */}
      <div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-wider">
          <span className="bg-ink px-2 py-1 text-white">{product.badge}</span>
          <span className="text-black/60">
            {product.drop} {"//"} {product.category}
          </span>
        </div>
        <h1
          aria-label={product.name}
          className="mt-3 font-display text-[13vw] italic uppercase leading-[0.92] -skew-x-6 sm:text-[8vw] lg:text-[4.2vw]"
        >
          {product.name.split(" ").map((w, i) => (
            <span key={`${w}-${i}`} aria-hidden className="mr-[0.22em] inline-block overflow-hidden pr-2 align-bottom">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: "115%", rotate: 5 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.1, ease }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-2 text-[14px] text-black/70">{product.tagline}</p>
        <div className="mt-4 flex items-end gap-3">
          <RollingNumber value={product.price * qty} className="font-display text-[34px] lg:text-[2.2vw]" />
          <p className="pb-1 font-mono text-[11px] text-black/60">
            {qty > 1 ? `${formatINR(product.price)} × ${qty} · ` : ""}MRP incl. of all taxes
          </p>
        </div>
        {lastFew && (
          <div className="mt-3" role="status">
            <p className="font-mono text-[11px] font-bold tracking-wider text-[#b3261e]">ONLY {product.stockLeft} LEFT</p>
            <div className="mt-1.5 h-1 w-40 overflow-hidden bg-black/10">
              <motion.div
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: (product.stockLeft ?? 0) / 25 }}
                transition={{ duration: 1.2, delay: 0.6, ease }}
                className="h-full origin-left bg-[#b3261e]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Offer */}
      <div className="flex items-center justify-between gap-3 border border-dashed border-ink px-4 py-3">
        <p className="font-mono text-[12px] leading-snug">
          <span className="font-bold">FLAT 20% OFF</span> with <span className="font-bold">{couponOffer.code}</span>
          <span className="block text-[10px] text-black/60">Min. order ₹1,999. Applied at checkout.</span>
        </p>
        <button
          type="button"
          onClick={copyCode}
          className="flex shrink-0 items-center gap-1.5 border border-ink px-3 py-2 font-mono text-[11px] font-bold tracking-wider transition-colors hover:bg-ink hover:text-white"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span aria-live="polite">{copied ? "COPIED" : "COPY"}</span>
        </button>
      </div>

      {/* Colour */}
      <fieldset>
        <legend className="mb-3 font-mono text-[12px] font-bold tracking-wider">
          COLOUR: <span className="font-normal">{color.toUpperCase()}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {product.swatches.map((s) => (
            <label key={s.name} className="relative cursor-pointer" title={s.name}>
              <input
                type="radio"
                name="colour"
                value={s.name}
                checked={color === s.name}
                onChange={() => setColor(s.name)}
                className="peer sr-only"
              />
              <span className="sr-only">{s.name}</span>
              <span
                aria-hidden
                className="block size-9 rounded-full border border-black/20 transition-transform duration-300 hover:scale-110 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink"
                style={{ background: s.color }}
              />
              {color === s.name && (
                <motion.span
                  aria-hidden
                  layoutId="swatch-ring"
                  className="pointer-events-none absolute -inset-1.5 rounded-full border-2 border-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Size */}
      <fieldset ref={sizeScope} aria-describedby={sizeError ? "size-error" : undefined}>
        <div className="mb-3 flex items-center justify-between">
          <legend className="font-mono text-[12px] font-bold tracking-wider">
            {oneSize ? "SIZE" : "SELECT SIZE"}
          </legend>
          <button
            type="button"
            onClick={() => setGuide(true)}
            className="flex items-center gap-1.5 font-mono text-[11px] font-bold tracking-wider underline underline-offset-4 hover:opacity-60"
          >
            <Ruler size={14} /> SIZE GUIDE
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => {
            const out = product.soldOutSizes.includes(s);
            const on = size === s;
            return (
              <label key={s} className={`relative ${out ? "cursor-not-allowed" : "cursor-pointer"}`}>
                <input
                  type="radio"
                  name="size"
                  value={s}
                  disabled={out}
                  checked={on}
                  onChange={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  className="peer sr-only"
                />
                <span
                  className={`relative grid h-11 min-w-14 place-items-center overflow-hidden border px-4 font-mono text-[13px] font-bold transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                    out ? "border-black/15 text-black/30" : on ? "border-ink text-white" : "border-black/30 hover:border-ink"
                  } ${sizeError && !size ? "border-[#b3261e]" : ""}`}
                >
                  {on && (
                    <motion.span
                      aria-hidden
                      layoutId="size-fill"
                      className="absolute inset-0 bg-ink"
                      transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    />
                  )}
                  <span className="relative">{s}</span>
                  {out && <span aria-hidden className="absolute left-0 top-1/2 h-px w-[140%] -translate-y-1/2 -rotate-[24deg] bg-black/30" />}
                </span>
                {out && <span className="sr-only"> (sold out)</span>}
              </label>
            );
          })}
        </div>
        <AnimatePresence>
          {sizeError && (
            <motion.p
              id="size-error"
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]"
            >
              Please select a size to continue.
            </motion.p>
          )}
        </AnimatePresence>
      </fieldset>

      {/* Quantity + CTA */}
      <div>
        <div className="flex gap-3">
          <div className="flex h-14 shrink-0 items-center border border-ink" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
              className="grid size-12 place-items-center transition-colors hover:bg-black/5 disabled:opacity-30"
            >
              <Minus size={16} />
            </button>
            <span className="w-8 text-center font-mono text-[14px] font-bold" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              disabled={qty >= MAX_QTY}
              aria-label="Increase quantity"
              className="grid size-12 place-items-center transition-colors hover:bg-black/5 disabled:opacity-30"
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            ref={cta}
            type="button"
            onClick={onAdd}
            disabled={!!flight}
            className="group relative flex h-14 flex-1 items-center justify-center gap-3 overflow-hidden border border-ink bg-ink font-mono text-[13px] font-bold uppercase tracking-wider text-white transition-colors"
          >
            {/* hover: a white fill sweeps across */}
            <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
            <span className="relative z-10 flex items-center gap-3 transition-colors duration-500 group-hover:text-ink">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={addLabel}
                  initial={reduce ? false : { y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? undefined : { y: -14, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center gap-2"
                >
                  {added && (
                    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <motion.path d="M4 12.5l5 5L20 6.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
                    </svg>
                  )}
                  {addLabel}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>

          <motion.button
            type="button"
            onClick={() => setWished((w) => !w)}
            aria-pressed={wished}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            whileTap={reduce ? undefined : { scale: 0.85 }}
            className="relative grid size-14 shrink-0 place-items-center border border-ink transition-colors hover:bg-black/5"
          >
            <AnimatePresence>
              {wished && !reduce && (
                <motion.span
                  key="burst"
                  aria-hidden
                  initial={{ scale: 0.4, opacity: 0.8 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-3 rounded-full border-2 border-ink"
                />
              )}
            </AnimatePresence>
            <motion.span animate={wished && !reduce ? { scale: [1, 1.35, 1] } : { scale: 1 }} transition={{ duration: 0.4 }}>
              <Heart size={22} strokeWidth={1.75} fill={wished ? "#0a0a0a" : "transparent"} />
            </motion.span>
          </motion.button>
        </div>

        <div className="mt-2 h-5" aria-live="polite">
          <AnimatePresence>
            {added && (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                onClick={openBag}
                className="font-mono text-[11px] font-bold uppercase tracking-wider underline underline-offset-4 hover:opacity-60"
              >
                View bag ({bagCount}) →
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Delivery */}
      <form onSubmit={checkPin} noValidate className="border-t border-black/10 pt-5">
        <label htmlFor="pincode" className="mb-2 flex items-center gap-2 font-mono text-[12px] font-bold tracking-wider">
          <Truck size={16} /> CHECK DELIVERY
        </label>
        <div className="flex border border-ink">
          <input
            id="pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value.replace(/\D/g, ""));
              setPinState({ kind: "idle" });
            }}
            placeholder="ENTER 6-DIGIT PINCODE"
            aria-invalid={pinState.kind === "bad"}
            aria-describedby="pin-status"
            className="min-w-0 flex-1 bg-transparent px-4 py-3 font-mono text-[12px] uppercase outline-none placeholder:text-black/40 focus-visible:bg-black/5"
          />
          <button type="submit" className="bg-ink px-5 font-mono text-[12px] font-bold tracking-wider text-white transition-colors hover:bg-black/80">
            CHECK
          </button>
        </div>
        <p id="pin-status" role="status" className="mt-2 min-h-4 font-mono text-[12px]">
          {pinState.kind === "ok" && (
            <span className="font-bold">
              ✓ Delivery by {pinState.date}. Free shipping on orders above ₹999.
            </span>
          )}
          {pinState.kind === "bad" && <span className="font-bold text-[#b3261e]">Enter a valid 6-digit pincode.</span>}
        </p>
      </form>

      {/* Trust */}
      <ul className="grid grid-cols-3 gap-2 border-y border-black/10 py-4 text-center">
        {[
          { Icon: Truck, label: "FREE SHIPPING", sub: "Above ₹999" },
          { Icon: RefreshCw, label: "EASY RETURNS", sub: "Within 7 days" },
          { Icon: ShieldCheck, label: "SECURE PAYMENTS", sub: "100% safe" },
        ].map(({ Icon, label, sub }) => (
          <li key={label} className="flex flex-col items-center gap-1">
            <Icon aria-hidden size={22} strokeWidth={1.4} />
            <span className="font-sans text-[10px] font-bold tracking-wide">{label}</span>
            <span className="text-[10px] text-black/60">{sub}</span>
          </li>
        ))}
      </ul>

      <Accordion items={sections} defaultOpen="desc" />

      <button
        type="button"
        onClick={share}
        className="flex w-fit items-center gap-2 font-mono text-[11px] font-bold tracking-wider underline underline-offset-4 hover:opacity-60"
      >
        <Share2 size={14} /> <span aria-live="polite">{shared ? "LINK READY ✓" : "SHARE THIS PIECE"}</span>
      </button>

      <SizeGuide open={guide} onClose={() => setGuide(false)} kind={product.sizeChart} fit={product.fit} selected={size} />

      {/* Sticky mobile buy bar */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {!ctaInView && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.4, ease }}
                className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-black/10 bg-white px-4 py-3 lg:hidden"
              >
                <div className="relative size-12 shrink-0 overflow-hidden bg-[#e4e4e4]">
                  <Image src={img(product.image, 200)} alt="" fill sizes="48px" style={{ objectPosition: product.position }} className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[14px] uppercase tracking-wide">{product.name}</p>
                  <p className="font-display text-[14px] text-black/70">{formatINR(product.price * qty)}</p>
                </div>
                <button
                  type="button"
                  onClick={onAdd}
                  disabled={!!flight}
                  className="h-12 bg-ink px-5 font-mono text-[12px] font-bold uppercase tracking-wider text-white active:scale-95"
                >
                  {needsSize && !size ? "SELECT SIZE" : added ? "ADDED ✓" : "ADD TO BAG"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      {/* The product photo lifts off the page and drops into the bag icon */}
      {flight &&
        createPortal(
          <motion.div
            key={flight.id}
            aria-hidden
            initial={{ x: flight.from.x - FLY_W / 2, y: flight.from.y - FLY_H / 2, scale: 1.4, rotate: -4, opacity: 1 }}
            animate={{ x: flight.to.x - FLY_W / 2, y: flight.to.y - FLY_H / 2, scale: 0.12, rotate: 14, opacity: [1, 1, 1, 0.85] }}
            transition={{
              x: { duration: 0.9, ease: [0.3, 0.7, 0.35, 1] },
              y: { duration: 0.9, ease: [0.6, 0, 0.9, 0.5] },
              scale: { duration: 0.9, ease: [0.5, 0, 0.6, 1] },
              rotate: { duration: 0.9 },
              opacity: { duration: 0.9 },
            }}
            onAnimationComplete={() => {
              setFlight(null);
              commit();
            }}
            style={{ width: FLY_W, height: FLY_H }}
            className="pointer-events-none fixed left-0 top-0 z-[100] overflow-hidden bg-ink shadow-2xl"
          >
            <Image src={img(product.image, 300)} alt="" fill sizes="120px" style={{ objectPosition: product.position }} className="object-cover" />
          </motion.div>,
          document.body,
        )}
    </div>
  );
}
