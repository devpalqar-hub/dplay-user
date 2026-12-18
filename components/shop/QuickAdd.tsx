"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import type { ProductDetail } from "@/data/catalog";
import { formatINR } from "@/data/products";
import { addToBag, openBag } from "@/lib/cart";
import { img } from "@/lib/images";
import { Sheet } from "@/components/ui/Sheet";

function Body({ product, onClose }: { product: ProductDetail; onClose: () => void }) {
  const reduce = useReducedMotion();
  const oneSize = product.sizes.length === 1;
  const [color, setColor] = useState(product.swatches[0].name);
  const [size, setSize] = useState<string | null>(oneSize ? product.sizes[0] : null);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);

  const add = () => {
    if (!size) return setError(true);
    addToBag(
      { id: product.id, name: product.name, price: product.price, image: product.image, position: product.position, href: product.href, size, color },
      1,
    );
    setAdded(true);
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-start gap-4 border-b border-black/10 px-5 pb-4 lg:py-5">
        <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden bg-[#e4e4e4]">
          <Image src={img(product.image, 300)} alt="" fill sizes="80px" style={{ objectPosition: product.position }} className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] font-bold tracking-wider text-black/50">
            {product.drop} {"//"} {product.category}
          </p>
          <h2 className="font-display text-[24px] uppercase leading-tight">{product.name}</h2>
          <p className="font-display text-[18px]">{formatINR(product.price)}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close quick add" className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center transition-transform hover:rotate-90">
          <X size={22} strokeWidth={1.6} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.div
              key="done"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-3 py-6 text-center"
              role="status"
            >
              <span className="grid size-14 place-items-center rounded-full bg-ink text-white">
                <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <motion.path d="M4 12.5l5 5L20 6.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.1 }} />
                </svg>
              </span>
              <p className="font-display text-[26px] uppercase leading-none">ADDED TO BAG</p>
              <p className="font-mono text-[12px] text-black/60">
                {product.name} · {size} · {color}
              </p>
            </motion.div>
          ) : (
            <motion.div key="pick" exit={{ opacity: 0 }} className="space-y-6">
              <fieldset>
                <legend className="mb-3 font-mono text-[12px] font-bold tracking-wider">
                  COLOUR: <span className="font-normal">{color.toUpperCase()}</span>
                </legend>
                <div className="flex flex-wrap gap-3">
                  {product.swatches.map((s) => (
                    <label key={s.name} className="relative cursor-pointer" title={s.name}>
                      <input type="radio" name="qa-colour" checked={color === s.name} onChange={() => setColor(s.name)} className="peer sr-only" />
                      <span className="sr-only">{s.name}</span>
                      <span
                        aria-hidden
                        className="block size-11 rounded-full border border-black/20 transition-transform active:scale-90 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink"
                        style={{ background: s.color }}
                      />
                      {color === s.name && <motion.span aria-hidden layoutId="qa-ring" className="pointer-events-none absolute -inset-1 rounded-full border-2 border-ink" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 font-mono text-[12px] font-bold tracking-wider">{oneSize ? "SIZE" : "SELECT SIZE"}</legend>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => {
                    const out = product.soldOutSizes.includes(s);
                    const on = size === s;
                    return (
                      <label key={s} className={`relative ${out ? "cursor-not-allowed" : "cursor-pointer"}`}>
                        <input
                          type="radio"
                          name="qa-size"
                          disabled={out}
                          checked={on}
                          onChange={() => {
                            setSize(s);
                            setError(false);
                          }}
                          className="peer sr-only"
                        />
                        <span
                          className={`relative grid h-12 min-w-14 place-items-center overflow-hidden border px-4 font-mono text-[13px] font-bold transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                            out ? "border-black/15 text-black/30" : on ? "border-ink text-white" : error ? "border-[#b3261e]" : "border-black/30"
                          }`}
                        >
                          {on && <motion.span aria-hidden layoutId="qa-size" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                          <span className="relative">{s}</span>
                          {out && <span aria-hidden className="absolute left-0 top-1/2 h-px w-[140%] -translate-y-1/2 -rotate-[24deg] bg-black/30" />}
                        </span>
                        {out && <span className="sr-only"> (sold out)</span>}
                      </label>
                    );
                  })}
                </div>
                {error && (
                  <p role="alert" className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]">
                    Please select a size.
                  </p>
                )}
              </fieldset>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-2 border-t border-black/10 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {added ? (
          <>
            <button
              type="button"
              onClick={() => {
                onClose();
                openBag();
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-ink font-mono text-[13px] font-bold uppercase tracking-wider text-white active:bg-black/80"
            >
              <Check size={16} /> VIEW BAG
            </button>
            <button type="button" onClick={onClose} className="min-h-11 w-full font-mono text-[12px] font-bold uppercase tracking-wider underline underline-offset-4">
              KEEP SHOPPING
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={add}
              className="min-h-12 w-full bg-ink font-mono text-[13px] font-bold uppercase tracking-wider text-white transition-colors active:bg-black/80"
            >
              {size ? "ADD TO BAG" : "SELECT A SIZE"}
            </button>
            <Link
              href={product.href}
              onClick={onClose}
              className="grid min-h-11 w-full place-items-center font-mono text-[12px] font-bold uppercase tracking-wider underline underline-offset-4"
            >
              VIEW FULL DETAILS →
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export function QuickAdd({ product, open, onClose }: { product: ProductDetail | null; open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} label="Quick add" side="adaptive" panelClassName="lg:max-w-[440px] lg:bg-white lg:shadow-2xl">
      {product && <Body key={product.id} product={product} onClose={onClose} />}
    </Sheet>
  );
}
