"use client";

import Image from "next/image";
import { useId, useMemo, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { getCategory, itemsFor, matchScore, prefCount, type CategoryItem, type Prefs } from "@/data/categories";
import { img } from "@/lib/images";
import { QuickAdd } from "@/components/shop/QuickAdd";
import { Reveal } from "@/components/ui/Reveal";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { CategoryCard } from "./CategoryCard";
import { CompareSheet } from "./CompareSheet";

const ease = [0.22, 1, 0.36, 1] as const;
const MAX_COMPARE = 3;

type Sort = "match" | "price-asc" | "price-desc";


function Segmented<T extends string>({
  name,
  label,
  options,
  value,
  onChange,
}: {
  name: string;
  label: string;
  options: readonly T[];
  value: T | null;
  onChange: (v: T | null) => void;
}) {
  const id = useId();
  const all: (T | null)[] = [null, ...options];
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
      <p id={id} className="w-20 shrink-0 font-mono text-[12px] font-bold tracking-wider">
        {label}
      </p>
      <div role="radiogroup" aria-labelledby={id} className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {all.map((o) => {
          const on = value === o;
          return (
            <label key={o ?? "any"} className="relative shrink-0 cursor-pointer">
              <input type="radio" name={name} checked={on} onChange={() => onChange(o)} className="peer sr-only" />
              <span
                className={`relative grid min-h-11 min-w-16 place-items-center overflow-hidden border px-4 font-mono text-[12px] font-bold tracking-wider transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                  on ? "border-ink text-white" : "border-black/30 hover:border-ink"
                }`}
              >
                {on && <motion.span aria-hidden layoutId={`seg-${name}`} className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                <span className="relative">{o ?? "ANY"}</span>
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function CategoryExperience({ slug }: { slug: string }) {
  const config = getCategory(slug)!;
  const products = useMemo(() => itemsFor(config), [config]);
  const noPrefs: Prefs = useMemo(() => Object.fromEntries([...config.questions.map((q) => q.key), "fabric"].map((k) => [k, null])), [config]);
  const [plural, singular] = [config.noun[1], config.noun[0]];
  const finderTitle = config.copy?.finder ?? ["FIND", "YOUR FIT"];
  const fabricTitle = config.copy?.fabric ?? ["KNOW", "YOUR CLOTH"];
  const reduce = useReducedMotion();
  const [prefs, setPrefs] = useState<Prefs>(noPrefs);
  const [sort, setSort] = useState<Sort>("match");
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quick, setQuick] = useState<{ product: CategoryItem | null; open: boolean }>({ product: null, open: false });

  const set = (k: string, v: string | null) => setPrefs((p) => ({ ...p, [k]: v }));
  const active = prefCount(prefs);

  const ranked = useMemo(() => {
    const list = products.map((s) => ({ product: s, score: matchScore(s.spec, prefs) }));
    // a fabric picked in the guide promises "showing first", so it wins ties
    const fabricHit = (s: CategoryItem) => Number(!!prefs.fabric && s.spec.fabric === prefs.fabric);
    return list.sort((a, b) => {
      const byMatch = (b.score ?? 0) - (a.score ?? 0) || fabricHit(b.product) - fabricHit(a.product);
      if (sort === "price-asc") return byMatch || a.product.price - b.product.price;
      if (sort === "price-desc") return byMatch || b.product.price - a.product.price;
      return byMatch;
    });
  }, [prefs, sort, products]);

  const perfect = ranked.filter((r) => r.score === 1).length;
  const compared = compare.map((id) => products.find((s) => s.id === id)).filter((s): s is CategoryItem => !!s);
  const toggleCompare = (id: string) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < MAX_COMPARE ? [...c, id] : c));
  const openQuick = (s: CategoryItem) => setQuick({ product: s, open: true });

  const pickFabric = (f: string) => {
    set("fabric", prefs.fabric === f ? null : f);
    document.getElementById("product-grid")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <>
      {/* Fit finder */}
      <section aria-labelledby="finder-heading" className="border-b border-black/10 bg-white py-8 lg:py-[2.5vw]">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-5 lg:grid-cols-[22.5%_1fr] lg:gap-0 lg:px-10">
          <div>
            <h2 id="finder-heading" className="font-display text-[44px] uppercase leading-[0.95] lg:text-[3.6vw]">
              {finderTitle[0]}
              <br />
              {finderTitle[1]}
            </h2>
            <p className="mt-3 max-w-[16rem] text-[14px] text-black/70">Tell us what you like. Every product stays on the page, the closest ones move to the front.</p>
          </div>
          <div className="space-y-4">
            {config.questions.map((q) => (
              <Segmented key={q.key} name={q.key} label={q.label} options={q.options} value={prefs[q.key] ?? null} onChange={(v) => set(q.key, v)} />
            ))}

            <div className="flex min-h-11 flex-wrap items-center gap-3 border-t border-black/10 pt-4" aria-live="polite">
              {prefs.fabric && (
                <button
                  type="button"
                  onClick={() => set("fabric", null)}
                  aria-label={`Remove fabric ${prefs.fabric}`}
                  className="flex min-h-9 items-center gap-1.5 bg-[#efefef] px-3 font-mono text-[11px] font-bold tracking-wider"
                >
                  FABRIC: {prefs.fabric} <X size={13} />
                </button>
              )}
              {active === 0 ? (
                <p className="font-mono text-[12px] text-black/60">No preferences set. Showing all {products.length} {plural}.</p>
              ) : (
                <>
                  <p className="flex items-center gap-1.5 font-mono text-[12px] font-bold tracking-wider">
                    <RollingNumber value={perfect} prefix="" className="text-[16px]" />
                    {perfect === 1 ? "PERFECT MATCH" : "PERFECT MATCHES"}
                  </p>
                  <button type="button" onClick={() => setPrefs(noPrefs)} className="min-h-9 font-mono text-[11px] font-bold tracking-wider underline underline-offset-4">
                    RESET
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section id="product-grid" aria-label={`All ${plural}`} className={`scroll-mt-16 bg-[#f7f7f7] py-6 lg:py-[2.5vw] ${compare.length ? "pb-28" : ""}`}>
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="font-mono text-[12px] font-bold tracking-wider">
              {products.length} {plural.toUpperCase()}{active > 0 && <span className="hidden font-normal text-black/50 sm:inline"> {"// BEST MATCH FIRST"}</span>}
            </p>
            <label className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider">
              <span className="sr-only sm:not-sr-only">SORT</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="min-h-11 border border-ink bg-white px-3 font-mono text-[12px] font-bold uppercase tracking-wider"
              >
                <option value="match">RECOMMENDED</option>
                <option value="price-asc">PRICE: LOW TO HIGH</option>
                <option value="price-desc">PRICE: HIGH TO LOW</option>
              </select>
            </label>
          </div>

          <ul className="grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-x-[1.5vw] lg:gap-y-[3vw]">
            {ranked.map(({ product, score }, i) => (
              <motion.li key={product.id} layout={!reduce} transition={{ duration: 0.55, ease }}>
                <CategoryCard
                  slug={slug}
                  product={product}
                  score={score}
                  index={i}
                  comparing={compare.includes(product.id)}
                  compareFull={compare.length >= MAX_COMPARE}
                  onCompare={toggleCompare}
                  onQuickAdd={openQuick}
                />
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fabric guide */}
      <section aria-labelledby="fabric-heading" className="grain relative isolate bg-ink py-10 text-white lg:py-[4vw]">
        <div className="relative z-10 mx-auto max-w-[1600px] px-5 lg:px-10">
          <Reveal className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end lg:mb-[2.5vw]">
            <h2 id="fabric-heading" className="font-display text-[44px] uppercase leading-[0.95] lg:text-[3.6vw]">
              {fabricTitle[0]}
              <br />
              {fabricTitle[1]}
            </h2>
            <p className="max-w-xs font-mono text-[12px] leading-snug text-white/70">Different cloths, different feels. Pick one to bring those {plural} to the front.</p>
          </Reveal>

          <ul className={`grid grid-cols-2 gap-3 lg:gap-[1.5vw] ${config.fabrics.length === 4 ? "lg:grid-cols-4" : config.fabrics.length === 3 ? "lg:grid-cols-3" : "lg:mx-auto lg:max-w-[58%] lg:grid-cols-2"}`}>
            {config.fabrics.map((f, i) => {
              const count = products.filter((s) => s.spec.fabric === f.id).length;
              const on = prefs.fabric === f.id;
              return (
                <motion.li
                  key={f.id}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease }}
                >
                  <button
                    type="button"
                    onClick={() => pickFabric(f.id)}
                    aria-pressed={on}
                    className={`group flex h-full w-full flex-col border text-left transition-colors duration-300 ${on ? "border-white bg-white text-ink" : "border-white/25 hover:border-white"}`}
                  >
                    <span
                      aria-hidden
                      className="weave block aspect-[4/3] w-full"
                      style={{ backgroundColor: f.tint, backgroundImage: f.pattern, backgroundSize: f.size, "--weave-shift": f.shift } as CSSProperties}
                    />
                    <span className="flex flex-1 flex-col p-3 lg:p-4">
                      <span className="font-display text-[26px] uppercase leading-none lg:text-[2vw]">{f.id}</span>
                      <span className={`mt-1 font-mono text-[10px] font-bold tracking-wider ${on ? "text-black/60" : "text-white/60"}`}>{f.feel}</span>
                      <span className={`mt-2 text-[13px] leading-snug ${on ? "text-black/80" : "text-white/80"}`}>{f.text}</span>
                      <span className={`mt-2 font-mono text-[10px] ${on ? "text-black/60" : "text-white/60"}`}>BEST FOR: {f.bestFor}</span>
                      <span className="mt-auto flex items-center gap-1.5 pt-4 font-mono text-[11px] font-bold tracking-wider">
                        {on ? "SHOWING FIRST ✓" : `SEE ${count} ${(count === 1 ? singular : plural).toUpperCase()}`}
                        {!on && <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Compare tray */}
      <AnimatePresence>
        {compared.length > 0 && (
          <motion.div
            role="region"
            aria-label="Compare tray"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: reduce ? 0 : 0.4, ease }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-10px_30px_-18px_rgba(0,0,0,0.4)]"
          >
            <div className="mx-auto flex max-w-[1600px] items-center gap-3 px-4 py-3 lg:px-10">
              <ul className="flex gap-2">
                <AnimatePresence initial={false} mode="popLayout">
                  {compared.map((s) => (
                    <motion.li key={s.id} layout initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="relative">
                      <span className="relative block size-12 overflow-hidden bg-[#e4e4e4]">
                        <Image src={img(s.image, 200)} alt={s.name} fill sizes="48px" style={{ objectPosition: s.position }} className="object-cover" />
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCompare(s.id)}
                        aria-label={`Remove ${s.name} from compare`}
                        className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-ink text-white"
                      >
                        <X size={12} strokeWidth={3} />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
              <p className="min-w-0 flex-1 font-mono text-[11px] leading-snug" aria-live="polite">
                {compared.length === 1 ? "Pick one more to compare." : `${compared.length} of ${MAX_COMPARE} selected.`}
              </p>
              <button type="button" onClick={() => setCompare([])} className="hidden min-h-11 px-1 font-mono text-[11px] font-bold tracking-wider underline underline-offset-4 sm:block">
                CLEAR
              </button>
              <button
                type="button"
                disabled={compared.length < 2}
                onClick={() => setCompareOpen(true)}
                className="min-h-12 bg-ink px-5 font-mono text-[12px] font-bold tracking-wider text-white transition-opacity active:scale-95 disabled:opacity-35"
              >
                COMPARE ({compared.length})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CompareSheet slug={slug} open={compareOpen && compared.length >= 2} onClose={() => setCompareOpen(false)} items={compared} onQuickAdd={openQuick} />
      <QuickAdd product={quick.product} open={quick.open} onClose={() => setQuick((q) => ({ ...q, open: false }))} />
    </>
  );
}
