import type { CSSProperties } from "react";

export type GiftDesign = { id: string; bg: string; fg: string; pattern?: string; size?: string };

const tone = (pct: number) => `color-mix(in srgb, currentColor ${pct}%, transparent)`;

/** Six colourways drawn in CSS: no image files, crisp at any size. */
export const giftDesigns: GiftDesign[] = [
  { id: "INK", bg: "#0a0a0a", fg: "#ffffff", pattern: `repeating-linear-gradient(115deg, ${tone(9)} 0 2px, transparent 2px 16px)` },
  { id: "PAPER", bg: "#efede8", fg: "#0a0a0a", pattern: `repeating-linear-gradient(0deg, ${tone(8)} 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, ${tone(8)} 0 1px, transparent 1px 12px)` },
  { id: "CONCRETE", bg: "#9b9b9b", fg: "#0a0a0a", pattern: `radial-gradient(${tone(22)} 1px, transparent 1.6px)`, size: "9px 9px" },
  { id: "BRICK", bg: "#8a3b2c", fg: "#ffffff", pattern: `repeating-linear-gradient(0deg, ${tone(10)} 0 2px, transparent 2px 13px), repeating-linear-gradient(90deg, ${tone(10)} 0 2px, transparent 2px 30px)` },
  { id: "NAVY", bg: "#1f2b45", fg: "#ffffff", pattern: `repeating-linear-gradient(65deg, ${tone(10)} 0 1px, transparent 1px 9px)` },
  { id: "OLIVE", bg: "#59604a", fg: "#ffffff", pattern: `repeating-conic-gradient(${tone(9)} 0 25%, transparent 0 50%)`, size: "22px 22px" },
];

export const getGiftDesign = (id: string) => giftDesigns.find((d) => d.id === id) ?? giftDesigns[0];
export const formatAmount = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const base = (d: GiftDesign): CSSProperties => ({ backgroundColor: d.bg, color: d.fg, backgroundImage: d.pattern, backgroundSize: d.size });

/** Front of the card. Sized with container units, so it works from a 40px thumbnail to full width. */
export function GiftCardFace({ design, amount, to, className = "" }: { design: GiftDesign; amount?: number; to?: string; className?: string }) {
  return (
    <div className={`@container aspect-[1.586] w-full ${className}`}>
      <div className="relative flex size-full flex-col justify-between overflow-hidden rounded-[5cqw] p-[5.5cqw]" style={base(design)}>
        <div className="flex items-start justify-between font-mono text-[3.4cqw] font-bold tracking-[0.16em]">
          <span>GIFT CARD</span>
          <svg aria-hidden viewBox="0 0 32 32" className="size-[7cqw]">
            <path d="M16 0v32M0 16h32" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <p aria-hidden className="-ml-[0.5cqw] font-display text-[27cqw] italic leading-[0.8] -skew-x-6">
          DPLAY
        </p>
        <div className="flex items-end justify-between gap-[3cqw]">
          <p className="font-display text-[9cqw] leading-none">{amount ? formatAmount(amount) : " "}</p>
          {to !== undefined && (
            <p className="min-w-0 truncate text-right font-mono text-[3.4cqw] font-bold uppercase tracking-[0.12em]">
              <span className="opacity-60">TO </span>
              {to || "SOMEONE GOOD"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1];

/** Back of the card: the personal message. */
export function GiftCardBack({ design, message, from, className = "" }: { design: GiftDesign; message: string; from: string; className?: string }) {
  return (
    <div className={`@container aspect-[1.586] w-full ${className}`}>
      <div className="relative flex size-full flex-col overflow-hidden rounded-[5cqw]" style={{ backgroundColor: design.bg, color: design.fg }}>
        <span aria-hidden className="mt-[7cqw] block h-[11cqw] w-full bg-black/85" />
        <div className="flex flex-1 flex-col justify-between p-[5.5cqw]">
          <p className="line-clamp-3 break-words font-sans text-[4.6cqw] leading-snug">{message || "Your message will appear here."}</p>
          <div className="flex items-end justify-between gap-[3cqw]">
            <p className="min-w-0 truncate font-mono text-[3.4cqw] font-bold uppercase tracking-[0.12em]">
              <span className="opacity-60">FROM </span>
              {from || "YOU"}
            </p>
            <div aria-hidden className="shrink-0 bg-white px-[1.5cqw] py-[1.2cqw]">
              <div className="flex h-[7cqw] items-stretch gap-[0.4cqw]">
                {BARS.map((w, i) => (
                  <span key={i} className={i % 2 ? "" : "bg-black"} style={{ width: `${w * 0.4}cqw` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
