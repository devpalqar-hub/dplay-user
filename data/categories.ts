import { catalog, type ProductDetail } from "@/data/catalog";
import type { DropCategory } from "@/data/newDrops";

/* ------------------------------------------------------------------ */
/* Category pages (/shop/[category]). Each category is one "issue" of   */
/* the DPLAY magazine with its own fit finder and fabric guide.         */
/* Specs are placeholders until real product data exists.               */
/* ------------------------------------------------------------------ */

export type Spec = Record<string, string> & { fabric: string };
export type Question = { key: string; label: string; options: readonly string[]; suffix?: string };
export type FabricInfo = { id: string; feel: string; text: string; bestFor: string; tint: string; pattern: string; size?: string; shift: string };

export type CategoryConfig = {
  slug: string;
  category: DropCategory;
  label: string;
  /** used in copy: "8 shirts", "pick a tee" */
  noun: [singular: string, plural: string];
  /** which hero the page opens with: the magazine cover or the 3D orbit */
  hero: "issue" | "orbit";
  /** magazine hero copy (hero: "issue") */
  issue?: { no: string; title: [string, string]; intro: string };
  /** orbit hero intro line (hero: "orbit") */
  intro?: string;
  /** section headline overrides */
  copy?: { finder?: [string, string]; fabric?: [string, string] };
  questions: Question[];
  /** spec keys shown on cards and covers, in order */
  summary: string[];
  fabrics: FabricInfo[];
  /** product ids that become magazine covers, in order */
  covers: string[];
  /** cover framing per product (object-position) */
  frame?: Record<string, string>;
  specs: Record<string, Spec>;
  /** product ids whose photos are weaker placeholders: they go to the end of the grid */
  last?: string[];
};

export type CategoryItem = ProductDetail & { spec: Spec };

const line = (a: number) => `rgba(10,10,10,${a})`;

const FABRIC = {
  POPLIN: {
    id: "POPLIN",
    feel: "LIGHT · SMOOTH · CRISP",
    text: "A tight plain weave. Cool on the skin and sharp when pressed.",
    bestFor: "Hot days, tucked fits",
    tint: "#ecebe6",
    pattern: `repeating-linear-gradient(0deg, ${line(0.16)} 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, ${line(0.16)} 0 1px, transparent 1px 4px)`,
    shift: "8px",
  },
  OXFORD: {
    id: "OXFORD",
    feel: "MID · TEXTURED · SOFT",
    text: "A basket weave with visible texture that softens with every wash.",
    bestFor: "Everyday wear, all year",
    tint: "#dfe6ee",
    pattern: `repeating-conic-gradient(${line(0.2)} 0 25%, transparent 0 50%)`,
    size: "10px 10px",
    shift: "10px",
  },
  TWILL: {
    id: "TWILL",
    feel: "MID · DRAPEY · DURABLE",
    text: "A diagonal weave that hangs well and resists creasing.",
    bestFor: "Untucked, layered looks",
    tint: "#e6e1d8",
    pattern: `repeating-linear-gradient(45deg, ${line(0.24)} 0 2px, transparent 2px 7px)`,
    shift: "9.9px",
  },
  FLANNEL: {
    id: "FLANNEL",
    feel: "HEAVY · BRUSHED · WARM",
    text: "Brushed cotton with a soft nap. Works as a shirt or a light jacket.",
    bestFor: "Cold days, overshirts",
    tint: "#dcdccf",
    pattern: `repeating-linear-gradient(0deg, ${line(0.2)} 0 10px, transparent 10px 26px), repeating-linear-gradient(90deg, ${line(0.2)} 0 10px, transparent 10px 26px)`,
    shift: "26px",
  },
  FLEECE: {
    id: "FLEECE",
    feel: "HEAVY · BRUSHED · WARM",
    text: "Brushed on the inside into a soft, dense pile that traps heat.",
    bestFor: "Cold days, lounging",
    tint: "#e4e1db",
    pattern: `radial-gradient(${line(0.24)} 1px, transparent 1.6px)`,
    size: "7px 7px",
    shift: "7px",
  },
  LOOPBACK: {
    id: "LOOPBACK",
    feel: "MID · BREATHABLE · SOFT",
    text: "Small cotton loops on the inside. Lighter than fleece and breathes better.",
    bestFor: "Layering, warmer days",
    tint: "#ecdfe0",
    pattern: `radial-gradient(circle, transparent 1.8px, ${line(0.3)} 2.2px, transparent 2.9px)`,
    size: "9px 9px",
    shift: "9px",
  },
  JERSEY: {
    id: "JERSEY",
    feel: "SOFT · STRETCHY · EVERYDAY",
    text: "The classic tee knit. Smooth on the outside, soft and a little stretchy.",
    bestFor: "Every single day",
    tint: "#ebe9e4",
    pattern: `repeating-linear-gradient(60deg, ${line(0.18)} 0 1px, transparent 1px 6px), repeating-linear-gradient(-60deg, ${line(0.18)} 0 1px, transparent 1px 6px)`,
    shift: "6.93px",
  },
  SLUB: {
    id: "SLUB",
    feel: "LIGHT · TEXTURED · AIRY",
    text: "Uneven yarn gives a subtle, lived-in texture and a light feel.",
    bestFor: "Heat, holidays",
    tint: "#efece4",
    pattern: `repeating-linear-gradient(0deg, ${line(0.2)} 0 1px, transparent 1px 3px, ${line(0.1)} 3px 5px, transparent 5px 9px), repeating-linear-gradient(90deg, ${line(0.07)} 0 1px, transparent 1px 13px)`,
    shift: "13px",
  },
  DENIM: {
    id: "DENIM",
    feel: "HEAVY · RIGID · FADES",
    text: "Indigo twill that starts stiff and moulds to you, fading where you move.",
    bestFor: "Daily wear for years",
    tint: "#4f6f93",
    pattern: "repeating-linear-gradient(60deg, rgba(255,255,255,0.2) 0 2px, transparent 2px 5px)",
    shift: "5.77px",
  },
  RIPSTOP: {
    id: "RIPSTOP",
    feel: "LIGHT · TOUGH · TECHNICAL",
    text: "A reinforced grid in the weave stops small tears from spreading.",
    bestFor: "Travel, movement",
    tint: "#d5d6c4",
    pattern: `repeating-linear-gradient(0deg, ${line(0.28)} 0 1.5px, transparent 1.5px 12px), repeating-linear-gradient(90deg, ${line(0.28)} 0 1.5px, transparent 1.5px 12px), repeating-linear-gradient(0deg, ${line(0.08)} 0 1px, transparent 1px 3px)`,
    shift: "12px",
  },
  CANVAS: {
    id: "CANVAS",
    feel: "HEAVY · TOUGH · MATTE",
    text: "A coarse, tightly woven cotton that takes years of knocks and softens as it goes.",
    bestFor: "Daily carry, hard wear",
    tint: "#ddd3bf",
    pattern: `repeating-linear-gradient(0deg, ${line(0.2)} 0 2px, transparent 2px 6px), repeating-linear-gradient(90deg, ${line(0.2)} 0 2px, transparent 2px 6px)`,
    shift: "6px",
  },
  LEATHER: {
    id: "LEATHER",
    feel: "RICH · FIRM · AGES WELL",
    text: "Full-grain hide that darkens and softens with use. No two pieces age the same.",
    bestFor: "Pieces you keep for years",
    tint: "#7a5136",
    pattern: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.14) 0.8px, transparent 1.4px), radial-gradient(circle at 70% 75%, rgba(0,0,0,0.25) 0.8px, transparent 1.4px)",
    size: "9px 9px",
    shift: "9px",
  },
  KNIT: {
    id: "KNIT",
    feel: "SOFT · STRETCHY · WARM",
    text: "Looped yarn with natural stretch. Patterns are knitted in, so they never fade.",
    bestFor: "Socks, cold weather",
    tint: "#e6dfd6",
    pattern: `repeating-linear-gradient(90deg, ${line(0.24)} 0 2px, transparent 2px 7px), repeating-linear-gradient(0deg, ${line(0.08)} 0 1px, transparent 1px 3px)`,
    shift: "7px",
  },
  NYLON: {
    id: "NYLON",
    feel: "LIGHT · STRONG · WATER-RESISTANT",
    text: "A tight synthetic weave that shrugs off rain and weighs almost nothing.",
    bestFor: "Travel, bad weather",
    tint: "#3d4759",
    pattern: "repeating-linear-gradient(0deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 5px), repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 5px)",
    shift: "5px",
  },
} satisfies Record<string, FabricInfo>;

const FIT = { key: "fit", label: "FIT", suffix: "FIT" } as const;

export const categoryConfigs: CategoryConfig[] = [
  {
    slug: "shirts",
    category: "SHIRTS",
    label: "SHIRTS",
    noun: ["shirt", "shirts"],
    hero: "issue",
    issue: { no: "003", title: ["THE SHIRT", "ISSUE."], intro: "Five covers, five ways to wear a shirt. Turn the pages, then shop the one that speaks to you." },
    questions: [
      { key: "sleeve", label: "SLEEVE", options: ["SHORT", "LONG"], suffix: "SLEEVE" },
      { ...FIT, options: ["BOXY", "RELAXED", "REGULAR"] },
      { key: "weight", label: "WEIGHT", options: ["LIGHT", "MID", "HEAVY"] },
    ],
    summary: ["fit", "sleeve", "fabric"],
    fabrics: [FABRIC.POPLIN, FABRIC.OXFORD, FABRIC.TWILL, FABRIC.FLANNEL],
    covers: ["grid-flannel-overshirt", "trace-oxford-shirt", "static-dot-shirt", "clean-line-shirt", "off-duty-shirt"],
    frame: {
      "grid-flannel-overshirt": "50% 40%",
      "trace-oxford-shirt": "50% 40%",
      "static-dot-shirt": "50% 70%",
      "clean-line-shirt": "50% 55%",
      "off-duty-shirt": "50% 45%",
    },
    specs: {
      "outline-shirt": { sleeve: "SHORT", fit: "BOXY", weight: "LIGHT", fabric: "POPLIN" },
      "grid-flannel-overshirt": { sleeve: "LONG", fit: "RELAXED", weight: "HEAVY", fabric: "FLANNEL" },
      "trace-oxford-shirt": { sleeve: "LONG", fit: "REGULAR", weight: "MID", fabric: "OXFORD" },
      "static-dot-shirt": { sleeve: "LONG", fit: "REGULAR", weight: "LIGHT", fabric: "POPLIN" },
      "signal-print-shirt": { sleeve: "LONG", fit: "RELAXED", weight: "MID", fabric: "TWILL" },
      "clean-line-shirt": { sleeve: "LONG", fit: "REGULAR", weight: "MID", fabric: "TWILL" },
      "off-duty-shirt": { sleeve: "SHORT", fit: "BOXY", weight: "MID", fabric: "OXFORD" },
      "soft-focus-shirt": { sleeve: "LONG", fit: "RELAXED", weight: "LIGHT", fabric: "POPLIN" },
    },
    last: ["outline-shirt"],
  },
  {
    slug: "hoodies",
    category: "HOODIES",
    label: "HOODIES",
    noun: ["hoodie", "hoodies"],
    hero: "issue",
    issue: { no: "004", title: ["THE HOODIE", "ISSUE."], intro: "Pullovers, zips and crews. Five covers for cold mornings and late nights." },
    questions: [
      { key: "style", label: "STYLE", options: ["PULLOVER", "ZIP", "CREW"] },
      { ...FIT, options: ["BOXY", "RELAXED", "REGULAR"] },
      { key: "weight", label: "WEIGHT", options: ["MID", "HEAVY"] },
    ],
    summary: ["fit", "style", "fabric"],
    fabrics: [FABRIC.FLEECE, FABRIC.LOOPBACK],
    covers: ["mono-pullover-hoodie", "concrete-hoodie", "flare-hoodie", "blush-hoodie", "core-hoodie"],
    specs: {
      "mono-pullover-hoodie": { style: "PULLOVER", fit: "RELAXED", weight: "HEAVY", fabric: "FLEECE" },
      "concrete-hoodie": { style: "PULLOVER", fit: "REGULAR", weight: "MID", fabric: "LOOPBACK" },
      "flare-hoodie": { style: "PULLOVER", fit: "BOXY", weight: "HEAVY", fabric: "FLEECE" },
      "outline-back-hoodie": { style: "PULLOVER", fit: "RELAXED", weight: "HEAVY", fabric: "LOOPBACK" },
      "blush-hoodie": { style: "PULLOVER", fit: "RELAXED", weight: "MID", fabric: "LOOPBACK" },
      "core-crew-sweat": { style: "CREW", fit: "REGULAR", weight: "MID", fabric: "FLEECE" },
      "core-hoodie": { style: "PULLOVER", fit: "RELAXED", weight: "HEAVY", fabric: "FLEECE" },
      "static-zip": { style: "ZIP", fit: "BOXY", weight: "HEAVY", fabric: "FLEECE" },
    },
    last: ["static-zip"],
  },
  {
    slug: "t-shirts",
    category: "T-SHIRTS",
    label: "T-SHIRTS",
    noun: ["tee", "tees"],
    hero: "issue",
    issue: { no: "005", title: ["THE TEE", "ISSUE."], intro: "Plain, printed, heavy or light. Five covers for the piece you wear the most." },
    questions: [
      { key: "print", label: "PRINT", options: ["GRAPHIC", "PLAIN"] },
      { ...FIT, options: ["BOXY", "OVERSIZED", "REGULAR"] },
      { key: "weight", label: "WEIGHT", options: ["LIGHT", "MID", "HEAVY"] },
    ],
    summary: ["fit", "print", "fabric"],
    fabrics: [FABRIC.JERSEY, FABRIC.SLUB],
    covers: ["blank-canvas-tee", "seal-tee", "summit-graphic-tee", "studio-graphic-tee", "crosshair-tee"],
    specs: {
      "seal-tee": { print: "GRAPHIC", fit: "BOXY", weight: "HEAVY", fabric: "JERSEY" },
      "blank-canvas-tee": { print: "PLAIN", fit: "REGULAR", weight: "MID", fabric: "JERSEY" },
      "cold-open-tee": { print: "PLAIN", fit: "REGULAR", weight: "LIGHT", fabric: "SLUB" },
      "summit-graphic-tee": { print: "GRAPHIC", fit: "BOXY", weight: "MID", fabric: "JERSEY" },
      "studio-graphic-tee": { print: "GRAPHIC", fit: "OVERSIZED", weight: "MID", fabric: "JERSEY" },
      "everyday-heavy-tee": { print: "PLAIN", fit: "REGULAR", weight: "HEAVY", fabric: "JERSEY" },
      "crosshair-tee": { print: "GRAPHIC", fit: "OVERSIZED", weight: "MID", fabric: "JERSEY" },
      "glitch-tee": { print: "GRAPHIC", fit: "BOXY", weight: "HEAVY", fabric: "JERSEY" },
      "brick-tee": { print: "GRAPHIC", fit: "OVERSIZED", weight: "HEAVY", fabric: "JERSEY" },
    },
    last: ["glitch-tee", "brick-tee"],
  },
  {
    slug: "bottoms",
    category: "BOTTOMS",
    label: "BOTTOMS",
    noun: ["piece", "pieces"],
    hero: "issue",
    issue: { no: "006", title: ["THE BOTTOMS", "ISSUE."], intro: "Denim, chinos, joggers and shorts. Five covers for everything from the waist down." },
    questions: [
      { key: "style", label: "STYLE", options: ["JEANS", "CHINOS", "JOGGERS", "CARGO", "SHORTS"] },
      { ...FIT, options: ["RELAXED", "STRAIGHT", "TAPERED"] },
      { key: "waist", label: "WAIST", options: ["BUTTON", "ELASTIC"], suffix: "WAIST" },
    ],
    summary: ["fit", "style", "fabric"],
    fabrics: [FABRIC.DENIM, FABRIC.TWILL, FABRIC.FLEECE, FABRIC.RIPSTOP],
    covers: ["field-chino", "raw-straight-jean", "blush-jogger", "block-relaxed-jean", "fray-denim-short"],
    specs: {
      "field-chino": { style: "CHINOS", fit: "TAPERED", waist: "BUTTON", fabric: "TWILL" },
      "raw-straight-jean": { style: "JEANS", fit: "STRAIGHT", waist: "BUTTON", fabric: "DENIM" },
      "blush-jogger": { style: "JOGGERS", fit: "RELAXED", waist: "ELASTIC", fabric: "FLEECE" },
      "block-relaxed-jean": { style: "JEANS", fit: "RELAXED", waist: "BUTTON", fabric: "DENIM" },
      "fray-denim-short": { style: "SHORTS", fit: "RELAXED", waist: "BUTTON", fabric: "DENIM" },
      "print-track-pant": { style: "JOGGERS", fit: "TAPERED", waist: "ELASTIC", fabric: "RIPSTOP" },
      "trace-cargo": { style: "CARGO", fit: "STRAIGHT", waist: "ELASTIC", fabric: "TWILL" },
    },
  },
];

/** The Extras section: these three pages share the orbit hero and a tab bar. Gift cards have their own page. */
export const extrasTabs = [
  { label: "ACCESSORIES", href: "/shop/accessories" },
  { label: "CAPS", href: "/shop/caps" },
  { label: "GIFT CARDS", href: "/shop/gift-cards" },
] as const;

categoryConfigs.push(
  {
    slug: "caps",
    category: "ACCESSORIES",
    label: "CAPS",
    noun: ["cap", "caps"],
    hero: "orbit",
    intro: "Soft, structured, washed or clean. Spin the rack and pick your crown.",
    questions: [
      { key: "crown", label: "CROWN", options: ["SOFT", "STRUCTURED"], suffix: "CROWN" },
      { key: "brim", label: "BRIM", options: ["CURVED", "FLAT"], suffix: "BRIM" },
      { key: "closure", label: "CLOSURE", options: ["STRAP", "SNAP"] },
    ],
    summary: ["crown", "brim", "fabric"],
    fabrics: [FABRIC.TWILL, FABRIC.CANVAS],
    covers: ["washed-dad-cap", "whiteout-cap", "patch-cap", "edge-cap", "scoop-cap", "palm-cap"],
    specs: {
      "whiteout-cap": { crown: "SOFT", brim: "CURVED", closure: "STRAP", fabric: "TWILL" },
      "washed-dad-cap": { crown: "SOFT", brim: "CURVED", closure: "STRAP", fabric: "CANVAS" },
      "palm-cap": { crown: "STRUCTURED", brim: "FLAT", closure: "SNAP", fabric: "TWILL" },
      "patch-cap": { crown: "SOFT", brim: "CURVED", closure: "STRAP", fabric: "CANVAS" },
      "scoop-cap": { crown: "STRUCTURED", brim: "CURVED", closure: "SNAP", fabric: "TWILL" },
      "edge-cap": { crown: "STRUCTURED", brim: "CURVED", closure: "STRAP", fabric: "TWILL" },
    },
  },
  {
    slug: "accessories",
    category: "ACCESSORIES",
    label: "ACCESSORIES",
    noun: ["piece", "pieces"],
    hero: "orbit",
    intro: "Bags, socks, shades and leather. The small things that finish the fit.",
    copy: { finder: ["FIND", "YOUR PIECE"], fabric: ["KNOW YOUR", "MATERIALS"] },
    questions: [
      { key: "type", label: "TYPE", options: ["BAG", "SOCKS", "EYEWEAR", "WALLET", "BELT"] },
      { key: "use", label: "MADE FOR", options: ["EVERYDAY", "TRAVEL", "GIFTING"] },
    ],
    summary: ["type", "fabric"],
    fabrics: [FABRIC.CANVAS, FABRIC.LEATHER, FABRIC.KNIT, FABRIC.NYLON],
    covers: ["transit-backpack", "wire-shades", "rust-daypack", "fold-wallet", "loud-socks", "carry-tote", "hide-belt", "pattern-crew-socks"],
    specs: {
      "transit-backpack": { type: "BAG", use: "TRAVEL", fabric: "NYLON" },
      "rust-daypack": { type: "BAG", use: "EVERYDAY", fabric: "CANVAS" },
      "carry-tote": { type: "BAG", use: "EVERYDAY", fabric: "CANVAS" },
      "loud-socks": { type: "SOCKS", use: "GIFTING", fabric: "KNIT" },
      "pattern-crew-socks": { type: "SOCKS", use: "GIFTING", fabric: "KNIT" },
      "wire-shades": { type: "EYEWEAR", use: "TRAVEL", fabric: "METAL" },
      "fold-wallet": { type: "WALLET", use: "GIFTING", fabric: "LEATHER" },
      "hide-belt": { type: "BELT", use: "EVERYDAY", fabric: "LEATHER" },
    },
  },
);

export const getCategory = (slug: string) => categoryConfigs.find((c) => c.slug === slug);

export function itemsFor(config: CategoryConfig): CategoryItem[] {
  const last = config.last ?? [];
  return catalog
    .filter((p) => p.category === config.category && config.specs[p.id])
    .map((p) => ({ ...p, spec: config.specs[p.id] }))
    .sort((a, b) => Number(last.includes(a.id)) - Number(last.includes(b.id)));
}

export type Prefs = Record<string, string | null>;
export const prefCount = (p: Prefs) => Object.values(p).filter(Boolean).length;

/** 0–1: share of the chosen preferences this item satisfies. Null when nothing is chosen. */
export function matchScore(spec: Spec, prefs: Prefs): number | null {
  const keys = Object.keys(prefs).filter((k) => prefs[k]);
  if (!keys.length) return null;
  return keys.filter((k) => spec[k] === prefs[k]).length / keys.length;
}

/** "RELAXED FIT · LONG SLEEVE · FLANNEL" */
export function specText(config: CategoryConfig, spec: Spec, keys = config.summary) {
  return keys
    .map((k) => {
      const q = config.questions.find((x) => x.key === k);
      return q?.suffix ? `${spec[k]} ${q.suffix}` : spec[k];
    })
    .join(" · ");
}
