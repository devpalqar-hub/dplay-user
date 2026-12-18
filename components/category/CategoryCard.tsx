"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Check, Heart, Plus } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { formatINR } from "@/data/products";
import { getCategory, specText, type CategoryItem } from "@/data/categories";
import { img } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

export function CategoryCard({
  slug,
  product,
  score,
  index,
  comparing,
  compareFull,
  onCompare,
  onQuickAdd,
}: {
  slug: string;
  product: CategoryItem;
  /** 0–1 match against the fit finder, or null when the finder is unused */
  score: number | null;
  index: number;
  comparing: boolean;
  compareFull: boolean;
  onCompare: (id: string) => void;
  onQuickAdd: (s: CategoryItem) => void;
}) {
  const [wished, setWished] = useState(false);
  const config = getCategory(slug)!;
  const reduce = useReducedMotion();
  const pct = score === null ? null : Math.round(score * 100);
  const miss = score === 0;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08, ease }}
      className={`group transition-opacity duration-500 ${miss ? "opacity-45 focus-within:opacity-100 hover:opacity-100" : ""}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#e4e4e4]">
        <Link href={product.href} aria-label={`View ${product.name}`} className="absolute inset-0 block">
          <Image
            src={img(product.image, 800)}
            alt={`${product.name} — DPLAY`}
            fill
            sizes="(min-width: 1024px) 22vw, 50vw"
            style={{ objectPosition: product.position }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        <span className="pointer-events-none absolute left-2.5 top-2.5 bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
          {product.badge}
        </span>

        <motion.button
          type="button"
          onClick={() => setWished((w) => !w)}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          whileTap={reduce ? undefined : { scale: 0.8 }}
          className="absolute right-1.5 top-1.5 grid size-11 place-items-center text-ink"
        >
          <span className="grid size-9 place-items-center rounded-full bg-white/85 backdrop-blur-sm">
            <Heart size={19} strokeWidth={1.75} fill={wished ? "#0a0a0a" : "transparent"} />
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onQuickAdd(product)}
          aria-label={`Quick add ${product.name}`}
          whileTap={reduce ? undefined : { scale: 0.88, rotate: 90 }}
          className="absolute bottom-2.5 right-2.5 grid size-11 place-items-center rounded-full bg-white text-ink shadow-md transition-colors hover:bg-ink hover:text-white"
        >
          <Plus size={20} strokeWidth={2} />
        </motion.button>

        {/* match meter */}
        {pct !== null && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0">
            <p className="mb-1.5 ml-2.5 inline-block bg-white px-2 py-1 font-mono text-[10px] font-bold tracking-wider">
              {pct === 100 ? "PERFECT MATCH" : `${pct}% MATCH`}
            </p>
            <div className="h-1.5 bg-white/50">
              <motion.div
                initial={false}
                animate={{ scaleX: score ?? 0 }}
                transition={{ duration: reduce ? 0 : 0.6, ease }}
                className="h-full origin-left bg-ink"
              />
            </div>
          </div>
        )}
      </div>

      <div className="px-0.5 pt-3">
        <h3 className="font-display text-[15px] uppercase tracking-wide">{product.name}</h3>
        <p className="font-display text-[14px] text-black/80">{formatINR(product.price)}</p>
        <p className="mt-1 font-mono text-[10px] tracking-wider text-black/60">
          {specText(config, product.spec)}
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <ul className="flex gap-1.5" aria-label="Available colours">
            {product.swatches.map((s) => (
              <li key={s.name} title={s.name} className="size-3.5 rounded-full border border-black/20" style={{ background: s.color }}>
                <span className="sr-only">{s.name}</span>
              </li>
            ))}
          </ul>
          <label
            className={`flex min-h-10 items-center gap-2 font-mono text-[10px] font-bold tracking-wider ${
              compareFull && !comparing ? "cursor-not-allowed text-black/35" : "cursor-pointer"
            }`}
            title={compareFull && !comparing ? `You can compare up to 3 ${config.noun[1]}` : undefined}
          >
            <input
              type="checkbox"
              checked={comparing}
              disabled={compareFull && !comparing}
              onChange={() => onCompare(product.id)}
              className="peer sr-only"
            />
            <span
              aria-hidden
              className={`grid size-[18px] place-items-center border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                comparing ? "border-ink bg-ink text-white" : "border-black/40"
              }`}
            >
              {comparing && <Check size={13} strokeWidth={3} />}
            </span>
            COMPARE<span className="sr-only"> {product.name}</span>
          </label>
        </div>
      </div>
    </motion.article>
  );
}
