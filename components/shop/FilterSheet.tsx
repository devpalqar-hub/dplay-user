"use client";

import { useId } from "react";
import { X } from "lucide-react";
import { Sheet } from "@/components/ui/Sheet";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { activeCount, colourGroups, dropOptions, priceBuckets, shopCategories, sizeOptions, sortOptions, type FilterGroup, type Filters, type SortId } from "@/data/shop";

const panel = "lg:max-w-[440px] lg:bg-white lg:shadow-2xl";

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-11 min-w-12 border px-4 font-mono text-[12px] font-bold uppercase tracking-wider transition-colors duration-200 active:scale-95 ${
        on ? "border-ink bg-ink text-white" : "border-black/30 hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id} className="border-b border-black/10 py-5">
      <h3 id={id} className="mb-3 font-display text-[19px] uppercase tracking-wide">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

export function FilterSheet({
  open,
  onClose,
  filters,
  onToggle,
  onClear,
  resultCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  onToggle: (group: FilterGroup, value: string) => void;
  onClear: () => void;
  resultCount: number;
}) {
  const has = (g: FilterGroup, v: string) => filters[g].includes(v);
  const n = activeCount(filters);

  return (
    <Sheet open={open} onClose={onClose} label="Filter products" side="adaptive" panelClassName={panel}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-5 pb-3 lg:py-4">
          <h2 className="font-display text-[26px] uppercase leading-none">
            FILTER{n > 0 && <span className="ml-2 font-mono text-[13px] font-bold">({n})</span>}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close filters" className="-mr-2 grid size-11 place-items-center transition-transform hover:rotate-90">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5">
          <Section title="Category">
            {shopCategories.map((c) => (
              <Chip key={c.id} on={has("category", c.id)} onClick={() => onToggle("category", c.id)}>
                {c.label}
              </Chip>
            ))}
          </Section>
          <Section title="Size">
            {sizeOptions.map((s) => (
              <Chip key={s} on={has("size", s)} onClick={() => onToggle("size", s)}>
                {s}
              </Chip>
            ))}
          </Section>
          <Section title="Colour">
            {colourGroups.map((c) => {
              const on = has("colour", c.name);
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onToggle("colour", c.name)}
                  className={`flex min-h-11 items-center gap-2 border px-3 font-mono text-[12px] font-bold uppercase tracking-wider transition-colors active:scale-95 ${
                    on ? "border-ink bg-ink text-white" : "border-black/30 hover:border-ink"
                  }`}
                >
                  <span aria-hidden className="size-4 rounded-full border border-white/40 ring-1 ring-black/20" style={{ background: c.hex }} />
                  {c.name}
                </button>
              );
            })}
          </Section>
          <Section title="Price">
            {priceBuckets.map((b) => (
              <Chip key={b.id} on={has("price", b.id)} onClick={() => onToggle("price", b.id)}>
                {b.label}
              </Chip>
            ))}
          </Section>
          <Section title="Drop">
            {dropOptions.map((d) => (
              <Chip key={d} on={has("drop", d)} onClick={() => onToggle("drop", d)}>
                {d}
              </Chip>
            ))}
          </Section>
        </div>

        <div className="flex items-center gap-3 border-t border-black/10 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            onClick={onClear}
            disabled={n === 0}
            className="min-h-12 px-2 font-mono text-[12px] font-bold uppercase tracking-wider underline underline-offset-4 disabled:opacity-30"
          >
            CLEAR ALL
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 bg-ink font-mono text-[13px] font-bold uppercase tracking-wider text-white transition-colors active:bg-black/80"
          >
            SHOW <RollingNumber value={resultCount} prefix="" className="text-[15px]" /> {resultCount === 1 ? "PIECE" : "PIECES"}
          </button>
        </div>
      </div>
    </Sheet>
  );
}

export function SortSheet({ open, onClose, sort, onSort }: { open: boolean; onClose: () => void; sort: SortId; onSort: (s: SortId) => void }) {
  return (
    <Sheet open={open} onClose={onClose} label="Sort products" side="adaptive" panelClassName={panel}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-5 pb-3 lg:py-4">
          <h2 className="font-display text-[26px] uppercase leading-none">SORT BY</h2>
          <button type="button" onClick={onClose} aria-label="Close sort" className="-mr-2 grid size-11 place-items-center transition-transform hover:rotate-90">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>
        <fieldset className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <legend className="sr-only">Sort order</legend>
          {sortOptions.map((o) => (
            <label key={o.id} className="flex min-h-14 cursor-pointer items-center justify-between border-b border-black/10 font-mono text-[13px] font-bold tracking-wider">
              <input
                type="radio"
                name="sort"
                value={o.id}
                checked={sort === o.id}
                onChange={() => {
                  onSort(o.id);
                  onClose();
                }}
                className="peer sr-only"
              />
              <span className="peer-focus-visible:underline">{o.label}</span>
              <span
                aria-hidden
                className={`grid size-5 place-items-center rounded-full border-2 transition-colors ${sort === o.id ? "border-ink" : "border-black/30"}`}
              >
                <span className={`size-2.5 rounded-full bg-ink transition-transform ${sort === o.id ? "scale-100" : "scale-0"}`} />
              </span>
            </label>
          ))}
        </fieldset>
      </div>
    </Sheet>
  );
}
