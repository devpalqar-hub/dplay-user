"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { bagCount, bagTotal, closeBag, removeFromBag, setQty, useBag, MAX_QTY } from "@/lib/cart";
import { formatINR } from "@/data/products";
import { img } from "@/lib/images";
import { Sheet } from "@/components/ui/Sheet";
import { GiftCardFace, getGiftDesign } from "@/components/extras/GiftCardFace";
import { RollingNumber } from "@/components/ui/RollingNumber";

const FREE_SHIPPING_AT = 999;

export function BagDrawer() {
  const { items, open } = useBag();
  const total = bagTotal(items);
  const count = bagCount(items);
  const remaining = Math.max(FREE_SHIPPING_AT - total, 0);
  const progress = Math.min(total / FREE_SHIPPING_AT, 1);

  return (
    <Sheet open={open} onClose={closeBag} label="Shopping bag" panelClassName="max-w-[440px] bg-white shadow-2xl">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h2 className="font-display text-[26px] uppercase leading-none">
            YOUR BAG <span className="font-mono text-[13px] font-bold">({count})</span>
          </h2>
          <button type="button" onClick={closeBag} aria-label="Close bag" className="grid size-10 place-items-center transition-transform hover:rotate-90">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b border-black/10 bg-[#f4f4f4] px-5 py-3">
            <p className="font-mono text-[11px] font-bold tracking-wider" aria-live="polite">
              {remaining > 0 ? `ADD ${formatINR(remaining)} MORE FOR FREE SHIPPING` : "YOU'VE UNLOCKED FREE SHIPPING ✓"}
            </p>
            <div className="mt-2 h-1 overflow-hidden bg-black/15">
              <motion.div
                initial={false}
                animate={{ scaleX: progress }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-ink"
              />
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
            <ShoppingBag aria-hidden size={44} strokeWidth={1.2} />
            <p className="font-display text-[34px] uppercase leading-none">NOTHING HERE YET</p>
            <p className="max-w-xs text-[14px] text-black/70">Your bag is empty. Fresh drops are waiting.</p>
            <Link
              href="/new-drops"
              onClick={closeBag}
              className="bg-ink px-6 py-3 font-mono text-[12px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-black/80"
            >
              SHOP NEW DROPS
            </Link>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-black/10 overflow-y-auto px-5">
            {items.map((it) => (
              <li key={it.key} className="flex gap-4 py-4">
                <Link href={it.href} onClick={closeBag} className="relative block aspect-[4/5] w-24 shrink-0 overflow-hidden bg-[#e4e4e4]">
                  {it.image.startsWith("gift:") ? (
                    // gift cards have no photo: draw the chosen design
                    <span className="absolute inset-0 grid place-items-center p-2">
                      <GiftCardFace design={getGiftDesign(it.image.slice(5))} />
                    </span>
                  ) : (
                    <Image src={img(it.image, 300)} alt={it.name} fill sizes="96px" style={{ objectPosition: it.position }} className="object-cover" />
                  )}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={it.href} onClick={closeBag} className="font-display text-[16px] uppercase leading-tight tracking-wide hover:underline">
                      {it.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromBag(it.key)}
                      aria-label={`Remove ${it.name}, size ${it.size}, from bag`}
                      className="-mr-1 grid size-7 shrink-0 place-items-center text-black/60 transition-colors hover:text-black"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-black/60">
                    {it.size} · {it.color}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center border border-black/25">
                      <button
                        type="button"
                        onClick={() => setQty(it.key, it.qty - 1)}
                        aria-label={`Decrease quantity of ${it.name}`}
                        className="grid size-8 place-items-center transition-colors hover:bg-black/5"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center font-mono text-[12px] font-bold" aria-live="polite">
                        {it.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty(it.key, it.qty + 1)}
                        disabled={it.qty >= MAX_QTY}
                        aria-label={`Increase quantity of ${it.name}`}
                        className="grid size-8 place-items-center transition-colors hover:bg-black/5 disabled:opacity-30"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <RollingNumber value={it.price * it.qty} className="font-display text-[17px]" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className="border-t border-black/10 bg-white px-5 py-5">
            <div className="flex items-end justify-between">
              <span className="font-mono text-[12px] font-bold tracking-wider">SUBTOTAL</span>
              <RollingNumber value={total} className="font-display text-[28px]" />
            </div>
            <p className="mt-1 font-mono text-[10px] text-black/60">Taxes included. Shipping and discounts are applied at checkout.</p>
            <button
              type="button"
              className="group mt-4 flex w-full items-center justify-center gap-3 bg-ink py-4 font-mono text-[13px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-black/80"
            >
              CHECKOUT
            </button>
            <button
              type="button"
              onClick={closeBag}
              className="mt-3 w-full py-2 text-center font-mono text-[11px] font-bold uppercase tracking-wider underline underline-offset-4 hover:opacity-60"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </div>
    </Sheet>
  );
}
