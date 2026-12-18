"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { formatINR } from "@/data/products";
import { getCategory, type CategoryItem } from "@/data/categories";
import { img } from "@/lib/images";
import { Sheet } from "@/components/ui/Sheet";

type Row = { label: string; values: string[] };

export function CompareSheet({
  slug,
  open,
  onClose,
  items,
  onQuickAdd,
}: {
  slug: string;
  open: boolean;
  onClose: () => void;
  items: CategoryItem[];
  onQuickAdd: (s: CategoryItem) => void;
}) {
  const config = getCategory(slug)!;
  const rows: Row[] = [
    { label: "PRICE", values: items.map((s) => formatINR(s.price)) },
    ...config.questions.map((q) => ({ label: q.label, values: items.map((s) => s.spec[q.key]) })),
    { label: "FABRIC", values: items.map((s) => s.spec.fabric) },
    { label: "IN STOCK", values: items.map((s) => s.sizes.filter((z) => !s.soldOutSizes.includes(z)).join(" ")) },
    { label: "COLOURS", values: items.map((s) => s.swatches.map((c) => c.name).join(", ")) },
  ];
  const differs = (r: Row) => new Set(r.values).size > 1;

  return (
    <Sheet open={open} onClose={onClose} label={`Compare ${config.noun[1]}`} side="adaptive" panelClassName="lg:max-w-[760px] lg:bg-white lg:shadow-2xl">
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-black/10 px-5 pb-3 lg:py-4">
          <div>
            <h2 className="font-display text-[26px] uppercase leading-none">COMPARE</h2>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-black/60">
              <span aria-hidden className="inline-block size-2 rounded-full bg-ink" /> marks where they differ
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close compare" className="-mr-2 grid size-11 place-items-center transition-transform hover:rotate-90">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto overscroll-contain px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Side by side comparison of the selected {config.noun[1]}</caption>
            <colgroup>
              <col className="w-[74px] lg:w-[110px]" />
              {items.map((s) => (
                <col key={s.id} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <td />
                {items.map((s) => (
                  <th key={s.id} scope="col" className="px-1.5 pb-3 pt-4 align-top font-normal">
                    <Link href={s.href} onClick={onClose} className="group block">
                      <span className="relative block aspect-[4/5] overflow-hidden bg-[#e4e4e4]">
                        <Image src={img(s.image, 400)} alt="" fill sizes="200px" style={{ objectPosition: s.position }} className="object-cover" />
                      </span>
                      <span className="mt-2 block font-display text-[13px] uppercase leading-tight tracking-wide group-hover:underline lg:text-[16px]">{s.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const diff = differs(r);
                return (
                  <tr key={r.label} className={`border-t border-black/10 ${diff ? "bg-[#f4f4f4]" : ""}`}>
                    <th scope="row" className="py-3 pl-1 pr-1 align-top font-mono text-[10px] font-bold tracking-wider">
                      {diff && <span aria-hidden className="mr-1 inline-block size-2 rounded-full bg-ink" />}
                      {r.label}
                      {diff && <span className="sr-only"> (differs)</span>}
                    </th>
                    {r.values.map((v, i) => (
                      <td key={i} className={`px-1.5 py-3 align-top font-mono text-[11px] leading-snug lg:text-[13px] ${diff ? "font-bold" : "text-black/70"}`}>
                        {v}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr className="border-t border-black/10">
                <td />
                {items.map((s) => (
                  <td key={s.id} className="px-1.5 pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickAdd(s);
                      }}
                      aria-label={`Add ${s.name} to bag`}
                      className="min-h-11 w-full bg-ink font-mono text-[11px] font-bold tracking-wider text-white active:bg-black/80"
                    >
                      ADD
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Sheet>
  );
}
