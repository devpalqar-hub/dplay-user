"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { getCategory, itemsFor, specText, type CategoryItem } from "@/data/categories";
import { formatINR } from "@/data/products";
import { img } from "@/lib/images";
import { QuickAdd } from "@/components/shop/QuickAdd";
import { Orbit } from "./Orbit";
import { ExtrasShell } from "./ExtrasShell";

const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Orbit hero for a product category in Extras (caps, accessories). */
export function ExtrasHero({ slug }: { slug: string }) {
  const config = getCategory(slug)!;
  const items = itemsFor(config);
  const ring = config.covers.map((id) => items.find((p) => p.id === id)).filter((p): p is CategoryItem => !!p);
  const n = ring.length;
  const router = useRouter();
  const reduce = useReducedMotion();
  const [front, setFront] = useState(0);
  const [quick, setQuick] = useState<{ product: CategoryItem | null; open: boolean }>({ product: null, open: false });
  const p = ring[front];

  return (
    <>
      <ExtrasShell
        title={config.label}
        activeHref={`/shop/${slug}`}
        intro={config.intro ?? ""}
        position={`${pad(front + 1)} / ${pad(n)}`}
        onPrev={() => setFront((f) => (f - 1 + n) % n)}
        onNext={() => setFront((f) => (f + 1) % n)}
        orbit={
          <Orbit
            count={n}
            word={config.label}
            aspect={1.25}
            sizeClass="[--w:150px] [--gap:20px] sm:[--w:190px] lg:[--w:230px] lg:[--gap:46px]"
            front={front}
            onFront={setFront}
            onActivate={(i) => router.push(ring[i].href)}
            renderCard={(i) => (
              <Image
                src={img(ring[i].image, 600)}
                alt=""
                fill
                draggable={false}
                loading="eager"
                sizes="230px"
                style={{ objectPosition: ring[i].position }}
                className="object-cover"
              />
            )}
          />
        }
        caption={
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={p.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease }}
              aria-live="polite"
            >
              <p className="truncate px-4 font-mono text-[10px] font-bold tracking-wider text-white/60 lg:text-[11px]">
                {p.badge} {"//"} {specText(config, p.spec)}
              </p>
              <p className="mt-1 px-2 font-display text-[26px] italic uppercase leading-[1.05] -skew-x-6 sm:text-[30px] lg:text-[2.6vw]">{p.name}</p>
              <p className="mt-1 px-4 text-[13px] text-white/75">{p.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <Link
                  href={p.href}
                  className="group inline-flex min-h-11 items-center gap-2 bg-white px-4 font-mono text-[12px] font-bold uppercase tracking-wider text-ink transition-colors hover:bg-white/85 sm:px-5"
                >
                  VIEW · {formatINR(p.price)}
                  <ArrowUpRight aria-hidden size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setQuick({ product: p, open: true })}
                  aria-label={`Quick add ${p.name}`}
                  className="grid size-11 shrink-0 place-items-center border border-white transition-colors hover:bg-white hover:text-ink active:scale-90"
                >
                  <Plus size={18} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        }
      />
      <QuickAdd product={quick.product} open={quick.open} onClose={() => setQuick((q) => ({ ...q, open: false }))} />
    </>
  );
}
