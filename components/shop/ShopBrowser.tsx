"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, LayoutGrid, Rows3, SlidersHorizontal, X } from "lucide-react";
import { catalog, type ProductDetail } from "@/data/catalog";
import {
  activeCount,
  applyFilters,
  emptyFilters,
  filterLabel,
  shopCategories,
  sortOptions,
  sortProducts,
  type FilterGroup,
  type Filters,
  type SortId,
} from "@/data/shop";
import { img } from "@/lib/images";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { ShopCard } from "./ShopCard";
import { FilterSheet, SortSheet } from "./FilterSheet";
import { QuickAdd } from "./QuickAdd";

const ease = [0.22, 1, 0.36, 1] as const;

export function ShopBrowser() {
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [sort, setSort] = useState<SortId>("featured");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [quick, setQuick] = useState<{ product: ProductDetail | null; open: boolean }>({ product: null, open: false });

  const results = useMemo(() => sortProducts(applyFilters(catalog, filters), sort), [filters, sort]);
  const n = activeCount(filters);
  const sortLabel = sortOptions.find((o) => o.id === sort)?.short ?? "SORT";

  const toggle = (group: FilterGroup, value: string) =>
    setFilters((f) => ({ ...f, [group]: f[group].includes(value) ? f[group].filter((v) => v !== value) : [...f[group], value] }));
  const clear = () => setFilters(emptyFilters);

  const pickCategory = (id: string | null) => setFilters((f) => ({ ...f, category: id ? [id] : [] }));
  const railActive = (id: string | null) => (id === null ? filters.category.length === 0 : filters.category.length === 1 && filters.category[0] === id);

  const chips = (Object.keys(filters) as FilterGroup[]).flatMap((g) => filters[g].map((v) => ({ g, v })));

  return (
    <>
      {/* Category rail: tap to jump straight into a category */}
      <section aria-label="Categories" className="border-b border-black/10 bg-white">
        <ul className="hide-scrollbar mx-auto flex max-w-[1600px] snap-x gap-4 overflow-x-auto px-5 py-4 lg:gap-8 lg:px-10">
          {[{ id: null, label: "ALL", image: "", position: undefined }, ...shopCategories].map((c, i) => {
            const on = railActive(c.id);
            return (
              <motion.li
                key={c.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.06, ease }}
                className="snap-start"
              >
                <button
                  type="button"
                  onClick={() => pickCategory(c.id)}
                  aria-pressed={on}
                  className="group flex w-[72px] flex-col items-center gap-2 active:scale-95 lg:w-24"
                >
                  <span
                    className={`relative grid size-[68px] place-items-center overflow-hidden rounded-full bg-[#e4e4e4] transition-all duration-300 lg:size-24 ${
                      on ? "ring-2 ring-ink ring-offset-[3px]" : "ring-1 ring-black/15 group-hover:ring-black/40"
                    }`}
                  >
                    {c.image ? (
                      <Image src={img(c.image, 200)} alt="" fill sizes="96px" style={{ objectPosition: c.position }} className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    ) : (
                      <span className={`font-display text-[22px] ${on ? "text-ink" : "text-black/70"}`}>ALL</span>
                    )}
                  </span>
                  <span className={`font-mono text-[10px] font-bold tracking-wider lg:text-[11px] ${on ? "underline underline-offset-4" : "text-black/70"}`}>
                    {c.label}
                  </span>
                </button>
              </motion.li>
            );
          })}
        </ul>
      </section>

      {/* Sticky toolbar */}
      <div className="sticky top-16 z-30 border-b border-black/10 bg-white/95 backdrop-blur">
        <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_1fr_auto] items-stretch gap-2 px-5 py-2 lg:flex lg:justify-between lg:px-10">
          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            aria-haspopup="dialog"
            className="flex min-h-11 items-center justify-center gap-2 border border-ink font-mono text-[12px] font-bold uppercase tracking-wider transition-colors active:bg-ink active:text-white lg:w-48 lg:hover:bg-ink lg:hover:text-white"
          >
            <SlidersHorizontal size={16} /> FILTER
            <AnimatePresence initial={false}>
              {n > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="grid size-5 place-items-center rounded-full bg-ink text-[10px] text-white"
                >
                  {n}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            type="button"
            onClick={() => setSortOpen(true)}
            aria-haspopup="dialog"
            className="flex min-h-11 min-w-0 items-center justify-center gap-2 border border-ink px-2 font-mono text-[12px] font-bold uppercase tracking-wider transition-colors active:bg-ink active:text-white lg:w-56 lg:hover:bg-ink lg:hover:text-white"
          >
            <ArrowDownUp size={16} className="shrink-0" />
            <span className="truncate">{sortLabel}</span>
          </button>
          <div role="group" aria-label="Layout" className="flex border border-ink lg:hidden">
            {(
              [
                { id: "grid", label: "Two column grid", Icon: LayoutGrid },
                { id: "list", label: "Single column list", Icon: Rows3 },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={`relative grid min-h-11 w-11 place-items-center transition-colors ${view === id ? "text-white" : ""}`}
              >
                {view === id && <motion.span layoutId="view-pill" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                <Icon size={18} className="relative" />
              </button>
            ))}
          </div>
        </div>

        {/* Active filters */}
        <AnimatePresence initial={false}>
          {chips.length > 0 && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease }}
              className="overflow-hidden"
            >
              <ul className="hide-scrollbar mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-5 pb-2 lg:px-10">
                {chips.map(({ g, v }) => (
                  <li key={`${g}-${v}`} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => toggle(g, v)}
                      aria-label={`Remove filter ${filterLabel(g, v)}`}
                      className="flex min-h-9 items-center gap-1.5 bg-[#efefef] px-3 font-mono text-[11px] font-bold tracking-wider active:bg-black/15"
                    >
                      {filterLabel(g, v)} <X size={13} />
                    </button>
                  </li>
                ))}
                <li className="shrink-0">
                  <button type="button" onClick={clear} className="min-h-9 px-2 font-mono text-[11px] font-bold tracking-wider underline underline-offset-4">
                    CLEAR ALL
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results */}
      <section aria-label="Products" className="bg-[#f7f7f7] py-5 lg:py-[2.5vw]">
        <div className="mx-auto max-w-[1600px] px-5 lg:px-10">
          <p className="mb-4 flex items-center gap-1.5 font-mono text-[12px] font-bold tracking-wider" aria-live="polite">
            <RollingNumber value={results.length} prefix="" className="text-[16px]" />
            {results.length === 1 ? "PIECE" : "PIECES"}
            {n > 0 && <span className="font-normal text-black/50">{"// FILTERED"}</span>}
          </p>

          {results.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4 py-16 text-center"
            >
              <p className="font-display text-[15vw] italic uppercase leading-none -skew-x-6 sm:text-[8vw]">
                <span className="text-outline">NO</span> MATCH
              </p>
              <p className="max-w-xs text-[14px] text-black/70">Nothing fits all of those filters. Loosen one or start over.</p>
              <button
                type="button"
                onClick={clear}
                className="min-h-12 bg-ink px-8 font-mono text-[12px] font-bold uppercase tracking-wider text-white active:bg-black/80"
              >
                CLEAR ALL FILTERS
              </button>
            </motion.div>
          ) : (
            <ul
              className={
                view === "grid"
                  ? "grid grid-cols-2 gap-x-3 gap-y-7 lg:grid-cols-4 lg:gap-x-[1.5vw] lg:gap-y-[3vw]"
                  : "grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-3 lg:grid-cols-4 lg:gap-x-[1.5vw] lg:gap-y-[3vw]"
              }
            >
              <AnimatePresence mode="popLayout">
                {results.map((p, i) => (
                  <motion.li key={p.id} layout exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.4, ease }}>
                    <ShopCard product={p} view={view} index={i} onQuickAdd={(prod) => setQuick({ product: prod, open: true })} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </section>

      <FilterSheet open={filterOpen} onClose={() => setFilterOpen(false)} filters={filters} onToggle={toggle} onClear={clear} resultCount={results.length} />
      <SortSheet open={sortOpen} onClose={() => setSortOpen(false)} sort={sort} onSort={setSort} />
      <QuickAdd product={quick.product} open={quick.open} onClose={() => setQuick((q) => ({ ...q, open: false }))} />
    </>
  );
}
