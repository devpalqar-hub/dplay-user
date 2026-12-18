import { catalog, type ProductDetail } from "@/data/catalog";
import { categories } from "@/data/homepage";
import type { DropCategory } from "@/data/newDrops";

export type Filters = { category: string[]; size: string[]; colour: string[]; price: string[]; drop: string[] };
export const emptyFilters: Filters = { category: [], size: [], colour: [], price: [], drop: [] };
export type FilterGroup = keyof Filters;

/** Category rail: reuses the homepage category imagery. Labels match `DropCategory`. */
export const shopCategories = categories.map((c) => ({
  id: c.label as DropCategory,
  label: c.label,
  image: c.image,
  position: c.position,
}));

export const colourGroups = [
  { name: "Black", hex: "#0a0a0a" },
  { name: "Grey", hex: "#9b9b9b" },
  { name: "White", hex: "#ececec" },
  { name: "Navy", hex: "#1f2b45" },
  { name: "Blue", hex: "#8fb0c9" },
  { name: "Purple", hex: "#c9bfe0" },
  { name: "Pink", hex: "#e8b4bc" },
  { name: "Orange", hex: "#e0662a" },
  { name: "Yellow", hex: "#d6a62b" },
  { name: "Beige", hex: "#c8b79a" },
  { name: "Brown", hex: "#7a5136" },
  { name: "Green", hex: "#59604a" },
  { name: "Red", hex: "#8a3b2c" },
] as const;

const groupOf: Record<string, string> = {
  Black: "Black",
  Charcoal: "Black",
  Grey: "Grey",
  "Heather grey": "Grey",
  White: "White",
  "Off-white": "White",
  Navy: "Navy",
  "Sky blue": "Blue",
  Lilac: "Purple",
  Blush: "Pink",
  Orange: "Orange",
  Mustard: "Yellow",
  Khaki: "Beige",
  Mocha: "Brown",
  Indigo: "Blue",
  "Light wash": "Blue",
  Olive: "Green",
  Brick: "Red",
};

export const priceBuckets = [
  { id: "u15", label: "UNDER ₹1,500", test: (p: number) => p < 1500 },
  { id: "15-25", label: "₹1,500 – ₹2,499", test: (p: number) => p >= 1500 && p < 2500 },
  { id: "25+", label: "₹2,500 & ABOVE", test: (p: number) => p >= 2500 },
] as const;

const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36", "ONE SIZE"];
export const sizeOptions = SIZE_ORDER.filter((s) => catalog.some((p) => p.sizes.includes(s)));
export const dropOptions = [...new Set(catalog.map((p) => p.drop))].sort().reverse();

export const sortOptions = [
  { id: "featured", label: "FEATURED", short: "SORT" },
  { id: "newest", label: "NEWEST FIRST", short: "NEWEST" },
  { id: "bestsellers", label: "BESTSELLERS", short: "BESTSELLERS" },
  { id: "price-asc", label: "PRICE: LOW TO HIGH", short: "PRICE ↑" },
  { id: "price-desc", label: "PRICE: HIGH TO LOW", short: "PRICE ↓" },
] as const;
export type SortId = (typeof sortOptions)[number]["id"];

const availableSizes = (p: ProductDetail) => p.sizes.filter((s) => !p.soldOutSizes.includes(s));
const colours = (p: ProductDetail) => p.swatches.map((s) => groupOf[s.name] ?? s.name);
const dropNumber = (p: ProductDetail) => parseInt(p.drop.replace(/\D/g, ""), 10) || 0;

export function applyFilters(list: ProductDetail[], f: Filters) {
  return list.filter(
    (p) =>
      (!f.category.length || f.category.includes(p.category)) &&
      (!f.size.length || availableSizes(p).some((s) => f.size.includes(s))) &&
      (!f.colour.length || colours(p).some((c) => f.colour.includes(c))) &&
      (!f.price.length || priceBuckets.some((b) => f.price.includes(b.id) && b.test(p.price))) &&
      (!f.drop.length || f.drop.includes(p.drop)),
  );
}

export function sortProducts(list: ProductDetail[], sort: SortId) {
  const out = [...list];
  switch (sort) {
    case "newest":
      return out.sort((a, b) => dropNumber(b) - dropNumber(a));
    case "bestsellers":
      return out.sort((a, b) => Number(b.badge === "BESTSELLER") - Number(a.badge === "BESTSELLER"));
    case "price-asc":
      return out.sort((a, b) => a.price - b.price);
    case "price-desc":
      return out.sort((a, b) => b.price - a.price);
    default:
      return out;
  }
}

export const activeCount = (f: Filters) => Object.values(f).reduce((n, v) => n + v.length, 0);

export const filterLabel = (group: FilterGroup, value: string) =>
  group === "price" ? (priceBuckets.find((b) => b.id === value)?.label ?? value) : group === "size" ? `SIZE ${value}` : value.toUpperCase();
