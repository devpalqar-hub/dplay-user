"use client";

import { X } from "lucide-react";
import { sizeCharts, type SizeChartKind } from "@/data/catalog";
import { Sheet } from "@/components/ui/Sheet";

export function SizeGuide({
  open,
  onClose,
  kind,
  fit,
  selected,
}: {
  open: boolean;
  onClose: () => void;
  kind: SizeChartKind;
  fit: string;
  selected: string | null;
}) {
  const chart = sizeCharts[kind];
  return (
    <Sheet open={open} onClose={onClose} label="Size guide" panelClassName="max-w-[480px] bg-white shadow-2xl">
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <h2 className="font-display text-[26px] uppercase leading-none">SIZE GUIDE</h2>
          <button type="button" onClick={onClose} aria-label="Close size guide" className="grid size-10 place-items-center transition-transform hover:rotate-90">
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>
        <div className="px-5 py-6">
          <p className="mb-5 bg-[#f4f4f4] p-4 font-mono text-[12px] leading-snug">
            <span className="font-bold">FIT:</span> {fit}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[320px] border-collapse text-left">
              <caption className="sr-only">Garment measurements in inches</caption>
              <thead>
                <tr className="border-b-2 border-ink">
                  {chart.columns.map((c) => (
                    <th key={c} scope="col" className="py-3 pr-3 font-mono text-[11px] font-bold tracking-wider">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((row) => {
                  const active = row[0] === selected;
                  return (
                    <tr key={row[0]} className={`border-b border-black/10 transition-colors ${active ? "bg-ink text-white" : "hover:bg-black/5"}`}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-3 pl-2 pr-3 font-display text-[18px] font-normal">
                            {cell}
                          </th>
                        ) : (
                          <td key={i} className="py-3 pr-3 font-mono text-[13px]">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 font-mono text-[11px] leading-snug text-black/60">{chart.note}</p>
          {selected && <p className="mt-2 font-mono text-[11px] font-bold">YOUR SELECTION: {selected}</p>}
        </div>
      </div>
    </Sheet>
  );
}
