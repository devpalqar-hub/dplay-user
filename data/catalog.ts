import { IMG } from "@/lib/images";
import { dropProducts, type DropCategory, type DropProduct } from "@/data/newDrops";

export type GalleryView = { src: string; position: string; scale: number; focus: { x: number; y: number }; label: string };
/** Where the "guided tour" zooms into the photo for a feature. x/y (0–1) is the point to centre on. */
export type Feature = { title: string; text: string; focus: { x: number; y: number; scale: number } };
export type SizeChartKind = "tops" | "bottoms" | "cap" | "one";

export type ProductDetail = DropProduct & {
  tagline: string;
  description: string;
  fit: string;
  sizes: string[];
  soldOutSizes: string[];
  sizeChart: SizeChartKind;
  stockLeft?: number;
  gallery: GalleryView[];
  features: Feature[];
  details: string[];
  material: string[];
  care: string[];
};

type Extra = Omit<ProductDetail, keyof DropProduct>;

const TOP_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

type F = { x: number; y: number };

/**
 * Placeholder gallery: the hero shot, two focus-centred close-ups and a lookbook frame.
 * Focus points are tuned to the current stock photos. Swap `gallery` for real product
 * photography (and re-tune or drop the close-ups) when it exists.
 */
const views = (src: string, position: string, close: [F, F], lookbook: string, lookbookPos = "50% 30%"): GalleryView[] => [
  { src, position, scale: 1, focus: { x: 0.5, y: 0.5 }, label: "FRONT" },
  { src, position, scale: 2.1, focus: close[0], label: "CLOSE-UP" },
  { src, position, scale: 2.3, focus: close[1], label: "DETAIL" },
  { src: lookbook, position: lookbookPos, scale: 1, focus: { x: 0.5, y: 0.5 }, label: "LOOKBOOK" },
];

const care = ["Machine wash cold, inside out", "Do not bleach", "Tumble dry low or hang dry", "Iron on reverse, never on the print"];

const extras: Record<string, Extra> = {
  "glitch-tee": {
    tagline: "A heavyweight tee with a signal gone wrong.",
    description:
      "The Glitch Tee is built around a distorted front graphic that looks different from every angle. Cut boxy, worn loose, finished with a ribbed collar that holds its shape.",
    fit: "Boxy oversized fit. Take your usual size for the intended look, size down for a closer fit.",
    sizes: TOP_SIZES,
    soldOutSizes: ["XS"],
    sizeChart: "tops",
    gallery: views(IMG.prodGlitch, "50% 40%", [{ x: 0.5, y: 0.88 }, { x: 0.2, y: 0.93 }], IMG.heroTee, "50% 25%"),
    features: [
      { title: "DISTORTED FRONT PRINT", text: "A high-density print with a deliberate misregistration, so the graphic looks like it is mid-transmission.", focus: { x: 0.5, y: 0.9, scale: 2 } },
      { title: "RIBBED COLLAR", text: "Double-stitched and reinforced so it stays crisp after wash after wash.", focus: { x: 0.5, y: 0.8, scale: 2.6 } },
      { title: "DROP SHOULDER CUT", text: "A dropped shoulder and a boxy body give the tee its relaxed street silhouette.", focus: { x: 0.2, y: 0.9, scale: 2.2 } },
    ],
    details: ["Boxy oversized fit", "Drop shoulder", "High-density front graphic", "Ribbed crew collar"],
    material: ["100% combed cotton", "Heavyweight jersey", "Pre-washed to reduce shrinkage"],
    care,
  },
  "crosshair-tee": {
    tagline: "Lock on. Stand out.",
    description:
      "A clean white base with a sharp crosshair graphic across the chest. Minimal until you look closely, which is exactly the point.",
    fit: "Regular oversized fit. True to size.",
    sizes: TOP_SIZES,
    soldOutSizes: [],
    sizeChart: "tops",
    gallery: views(IMG.prodCrosshair, "50% 35%", [{ x: 0.5, y: 0.3 }, { x: 0.5, y: 0.68 }], IMG.prodShirt, "50% 35%"),
    features: [
      { title: "CROSSHAIR GRAPHIC", text: "Fine-line screen print, placed dead centre and registered by hand.", focus: { x: 0.5, y: 0.3, scale: 1.9 } },
      { title: "SOFT-HAND FABRIC", text: "Brushed on the inside for a broken-in feel from the first wear.", focus: { x: 0.72, y: 0.45, scale: 2.4 } },
      { title: "CLEAN FINISH", text: "Tubular hem and tonal stitching keep the silhouette sharp.", focus: { x: 0.5, y: 0.72, scale: 2.2 } },
    ],
    details: ["Regular oversized fit", "Fine-line screen print", "Brushed interior", "Tonal stitching"],
    material: ["100% combed cotton", "Mid-weight jersey"],
    care,
  },
  "core-hoodie": {
    tagline: "The everyday hoodie, built properly.",
    description:
      "The Core Hoodie is the piece you reach for first. Thick brushed fleece, a roomy double-layer hood and a kangaroo pocket deep enough for everything.",
    fit: "Relaxed fit with a dropped shoulder. True to size, size down for a closer fit.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: ["S"],
    sizeChart: "tops",
    gallery: views(IMG.prodHoodie, "50% 50%", [{ x: 0.5, y: 0.62 }, { x: 0.35, y: 0.86 }], IMG.heroJacket),
    features: [
      { title: "DOUBLE-LAYER HOOD", text: "Holds its shape, frames the face and keeps the wind out.", focus: { x: 0.5, y: 0.6, scale: 2 } },
      { title: "BRUSHED FLEECE", text: "A dense, soft interior that stays warm without feeling bulky.", focus: { x: 0.3, y: 0.8, scale: 2.2 } },
      { title: "KANGAROO POCKET", text: "Deep, reinforced and cut wide enough for both hands.", focus: { x: 0.5, y: 0.93, scale: 2.2 } },
    ],
    details: ["Relaxed fit", "Double-layer hood", "Kangaroo pocket", "Ribbed cuffs and hem"],
    material: ["80% cotton, 20% polyester", "Brushed fleece interior", "Pre-washed"],
    care,
  },
  "outline-shirt": {
    tagline: "Sharp lines, soft fabric.",
    description:
      "The Outline Shirt is the centrepiece of DROP_003. A relaxed button-up with contrast outline detailing on the chest and a boxy, open-collar cut.",
    fit: "Relaxed boxy fit. True to size.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    sizeChart: "tops",
    gallery: views(IMG.prodShirt, "50% 35%", [{ x: 0.57, y: 0.3 }, { x: 0.5, y: 0.45 }], IMG.campaign, "50% 30%"),
    features: [
      { title: "OUTLINE DETAILING", text: "Contrast stitched outlines trace the chest pocket and yoke.", focus: { x: 0.57, y: 0.28, scale: 2.8 } },
      { title: "OPEN COLLAR", text: "A camp collar that sits flat open or buttoned to the top.", focus: { x: 0.56, y: 0.22, scale: 3 } },
      { title: "BOXY BODY", text: "A straight hem and wide body that drapes cleanly, tucked or loose.", focus: { x: 0.55, y: 0.4, scale: 2.2 } },
    ],
    details: ["Relaxed boxy fit", "Camp collar", "Chest pocket", "Contrast outline stitching"],
    material: ["100% cotton poplin", "Garment washed for softness"],
    care: ["Machine wash cold", "Do not bleach", "Hang dry", "Warm iron"],
  },
  "trace-cargo": {
    tagline: "Utility with a straight face.",
    description:
      "Wide-leg cargos with six pockets, an adjustable hem and a washed finish. Built to carry a day's worth of stuff without looking like it.",
    fit: "Relaxed straight leg. Take your usual waist size.",
    sizes: ["28", "30", "32", "34", "36"],
    soldOutSizes: ["36"],
    sizeChart: "bottoms",
    gallery: views(IMG.catBottoms, "50% 50%", [{ x: 0.55, y: 0.3 }, { x: 0.58, y: 0.62 }], IMG.catTee, "50% 35%"),
    features: [
      { title: "SIX-POCKET LAYOUT", text: "Two hip pockets, two cargo pockets and two rear pockets with snap closures.", focus: { x: 0.6, y: 0.6, scale: 2 } },
      { title: "ADJUSTABLE HEM", text: "Drawcord cuffs let you stack them on the shoe or cinch them tight.", focus: { x: 0.45, y: 0.9, scale: 2 } },
      { title: "WASHED FINISH", text: "Garment washed for a lived-in colour and a soft hand from day one.", focus: { x: 0.4, y: 0.3, scale: 2 } },
    ],
    details: ["Relaxed straight leg", "Six pockets", "Drawcord hems", "Elastic back waist"],
    material: ["98% cotton, 2% elastane", "Washed twill"],
    care: ["Machine wash cold, inside out", "Do not bleach", "Tumble dry low", "Cool iron"],
  },
  "edge-cap": {
    tagline: "The finishing line.",
    description:
      "A structured six-panel cap with a flat embroidered DPLAY mark and a low, curved brim. Adjustable at the back, so one size fits most.",
    fit: "One size, adjustable strap.",
    sizes: ["ONE SIZE"],
    soldOutSizes: [],
    sizeChart: "cap",
    stockLeft: 5,
    gallery: views(IMG.catAccessory, "50% 45%", [{ x: 0.55, y: 0.3 }, { x: 0.72, y: 0.45 }], IMG.heroBrick, "50% 40%"),
    features: [
      { title: "EMBROIDERED MARK", text: "Dense flat embroidery with a clean raised edge.", focus: { x: 0.52, y: 0.33, scale: 2.4 } },
      { title: "CURVED BRIM", text: "Pre-curved and stiffened so it keeps its line.", focus: { x: 0.68, y: 0.5, scale: 2.2 } },
      { title: "METAL STRAP BACK", text: "Slides to fit most head sizes and locks with a metal buckle.", focus: { x: 0.85, y: 0.4, scale: 2.2 } },
    ],
    details: ["Structured six-panel", "Curved brim", "Metal strap back", "Embroidered logo"],
    material: ["100% cotton twill", "Moisture-wicking sweatband"],
    care: ["Spot clean only", "Do not machine wash", "Air dry"],
  },
  "static-zip": {
    tagline: "Zip up. Tune out.",
    description:
      "A full-zip hoodie in washed charcoal with a boxy cut, oversized hood and a metal zip that runs smooth. The heavier sibling of the Core Hoodie.",
    fit: "Boxy relaxed fit. True to size.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    soldOutSizes: [],
    sizeChart: "tops",
    gallery: views(IMG.heroJacket, "50% 30%", [{ x: 0.5, y: 0.62 }, { x: 0.25, y: 0.78 }], IMG.catHoodie, "50% 15%"),
    features: [
      { title: "FULL METAL ZIP", text: "A heavy-duty zip with a branded puller and a smooth, snag-free run.", focus: { x: 0.5, y: 0.6, scale: 2.2 } },
      { title: "OVERSIZED HOOD", text: "Wide enough to wear over a cap and deep enough for the cold.", focus: { x: 0.5, y: 0.4, scale: 2 } },
      { title: "WASHED CHARCOAL", text: "Garment dyed and washed for a soft, faded colour that gets better with wear.", focus: { x: 0.3, y: 0.8, scale: 2 } },
    ],
    details: ["Boxy relaxed fit", "Full metal zip", "Oversized hood", "Side seam pockets"],
    material: ["80% cotton, 20% polyester", "Brushed fleece interior", "Garment dyed"],
    care,
  },
  "brick-tee": {
    tagline: "The colour that started DROP_002.",
    description:
      "A brick-red staple with a small chest graphic and a heavy, structured body. A bestseller since the day it dropped.",
    fit: "Regular oversized fit. True to size.",
    sizes: TOP_SIZES,
    soldOutSizes: ["XXL"],
    sizeChart: "tops",
    gallery: views(IMG.heroBrick, "50% 40%", [{ x: 0.5, y: 0.42 }, { x: 0.45, y: 0.62 }], IMG.heroTee, "50% 25%"),
    features: [
      { title: "BRICK DYE", text: "Garment dyed in small batches, so every piece has its own depth of colour.", focus: { x: 0.45, y: 0.5, scale: 2 } },
      { title: "CHEST GRAPHIC", text: "A small, sharp mark over the heart. Quiet until you notice it.", focus: { x: 0.6, y: 0.4, scale: 2.4 } },
      { title: "HEAVY STRUCTURE", text: "A dense jersey that drapes instead of clinging.", focus: { x: 0.5, y: 0.7, scale: 2 } },
    ],
    details: ["Regular oversized fit", "Garment dyed", "Chest graphic", "Ribbed collar"],
    material: ["100% combed cotton", "Heavyweight jersey"],
    care,
  },
};

/* ------------------------------------------------------------------ */
/* Shirts range. Placeholder products: names, copy, specs and prices   */
/* are invented, photos are stock. Replace with the real line.         */
/* ------------------------------------------------------------------ */

const SHIRT_SIZES = ["S", "M", "L", "XL", "XXL"];
const shirtCare = ["Machine wash cold", "Do not bleach", "Hang dry", "Warm iron"];

type ShirtInput = Pick<
  ProductDetail,
  "id" | "name" | "price" | "badge" | "image" | "position" | "swatches" | "tagline" | "description" | "fit" | "details" | "material"
> & {
  soldOut?: string[];
  stockLeft?: number;
  close: [F, F];
  features: [string, string, F & { scale: number }][];
};

const shirt = (s: ShirtInput): ProductDetail => ({
  id: s.id,
  name: s.name,
  price: s.price,
  badge: s.badge,
  image: s.image,
  position: s.position,
  href: `/product/${s.id}`,
  swatches: s.swatches,
  category: "SHIRTS",
  drop: "DROP_003",
  tagline: s.tagline,
  description: s.description,
  fit: s.fit,
  sizes: SHIRT_SIZES,
  soldOutSizes: s.soldOut ?? [],
  sizeChart: "tops",
  stockLeft: s.stockLeft,
  gallery: views(s.image, s.position ?? "50% 50%", s.close, IMG.shirtRack, "50% 50%"),
  features: s.features.map(([title, text, focus]) => ({ title, text, focus })),
  details: s.details,
  material: s.material,
  care: shirtCare,
});

export const shirtProducts: ProductDetail[] = [
  shirt({
    id: "grid-flannel-overshirt",
    name: "GRID FLANNEL OVERSHIRT",
    price: 2699,
    badge: "NEW",
    image: IMG.shirtFlannel,
    position: "50% 40%",
    swatches: [
      { name: "Olive", color: "#59604a" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "A shirt that works like a jacket.",
    description: "A heavyweight brushed flannel in an oversized grid check. Wear it buttoned as a shirt or open over a tee as a light layer.",
    fit: "Relaxed fit with room to layer. True to size.",
    details: ["Relaxed fit", "Brushed both sides", "Twin chest pockets", "Curved hem"],
    material: ["100% cotton flannel", "Heavyweight, brushed"],
    close: [
      { x: 0.5, y: 0.3 },
      { x: 0.7, y: 0.82 },
    ],
    features: [
      ["OVERSIZED GRID CHECK", "A wide yarn-dyed check, matched across the placket and pockets.", { x: 0.5, y: 0.5, scale: 2 }],
      ["BRUSHED FLANNEL", "Brushed on both faces for a soft, warm hand.", { x: 0.3, y: 0.45, scale: 2.2 }],
      ["BUTTON CUFFS", "Two-button cuffs that roll cleanly to the forearm.", { x: 0.72, y: 0.82, scale: 2.2 }],
    ],
  }),
  shirt({
    id: "trace-oxford-shirt",
    name: "TRACE OXFORD SHIRT",
    price: 2199,
    badge: "BESTSELLER",
    image: IMG.shirtOxford,
    position: "50% 35%",
    swatches: [
      { name: "Sky blue", color: "#8fb0c9" },
      { name: "White", color: "#ececec" },
    ],
    soldOut: ["S"],
    tagline: "The button-down, sharpened.",
    description: "A washed oxford cloth with a soft button-down collar and a clean regular cut. Smart enough tucked, easy enough untucked.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Button-down collar", "Chest pocket", "Back box pleat"],
    material: ["100% cotton oxford", "Mid-weight, garment washed"],
    close: [
      { x: 0.45, y: 0.3 },
      { x: 0.25, y: 0.75 },
    ],
    features: [
      ["BUTTON-DOWN COLLAR", "A soft roll collar that sits right with or without a top button.", { x: 0.45, y: 0.3, scale: 2.4 }],
      ["WASHED OXFORD CLOTH", "A basket weave with texture you can see and a broken-in feel.", { x: 0.45, y: 0.55, scale: 2.2 }],
      ["ROLL-READY SLEEVES", "Cut to roll neatly and stay put.", { x: 0.25, y: 0.75, scale: 2.2 }],
    ],
  }),
  shirt({
    id: "static-dot-shirt",
    name: "STATIC DOT SHIRT",
    price: 1999,
    badge: "NEW",
    image: IMG.shirtDot,
    position: "50% 60%",
    swatches: [{ name: "Navy", color: "#1f2b45" }],
    tagline: "Quiet from far. Loud up close.",
    description: "A crisp navy poplin covered in a fine micro-dot print. Reads as a solid from across the room and shows its pattern close up.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Point collar", "Micro-dot print", "Tonal buttons"],
    material: ["100% cotton poplin", "Lightweight"],
    close: [
      { x: 0.45, y: 0.55 },
      { x: 0.4, y: 0.8 },
    ],
    features: [
      ["MICRO-DOT PRINT", "A fine all-over dot, printed on a deep navy ground.", { x: 0.4, y: 0.78, scale: 2.4 }],
      ["POINT COLLAR", "A sharp, structured collar that holds its line.", { x: 0.45, y: 0.52, scale: 2.4 }],
      ["CRISP POPLIN", "A smooth, tight weave that stays cool and presses clean.", { x: 0.65, y: 0.8, scale: 2.2 }],
    ],
  }),
  shirt({
    id: "signal-print-shirt",
    name: "SIGNAL PRINT SHIRT",
    price: 2299,
    badge: "LAST FEW",
    image: IMG.shirtPrint,
    position: "50% 50%",
    swatches: [{ name: "Sky blue", color: "#6f8ea8" }],
    soldOut: ["XXL"],
    stockLeft: 6,
    tagline: "Pattern, turned up.",
    description: "A soft twill with a scattered all-over print and a relaxed, slightly cropped sleeve. The loudest shirt in the range.",
    fit: "Relaxed fit. True to size.",
    details: ["Relaxed fit", "All-over print", "Three-quarter sleeve", "Straight hem"],
    material: ["100% cotton twill", "Mid-weight"],
    close: [
      { x: 0.48, y: 0.32 },
      { x: 0.5, y: 0.6 },
    ],
    features: [
      ["ALL-OVER PRINT", "A scattered motif printed edge to edge, matched at the placket.", { x: 0.5, y: 0.58, scale: 2.2 }],
      ["SOFT COLLAR", "An unlined collar that sits open and relaxed.", { x: 0.48, y: 0.32, scale: 2.4 }],
      ["CROPPED SLEEVE", "A three-quarter sleeve with a clean turned cuff.", { x: 0.15, y: 0.6, scale: 2.2 }],
    ],
  }),
  shirt({
    id: "clean-line-shirt",
    name: "CLEAN LINE SHIRT",
    price: 1899,
    badge: "NEW",
    image: IMG.shirtClean,
    position: "50% 55%",
    swatches: [
      { name: "Sky blue", color: "#b9d0e3" },
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "The one you wear on repeat.",
    description: "A smooth light twill with a neat collar and no extra details. The everyday shirt in the range.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Classic collar", "Clean front, no pocket", "Curved hem"],
    material: ["100% cotton twill", "Mid-weight, soft finish"],
    close: [
      { x: 0.6, y: 0.42 },
      { x: 0.35, y: 0.48 },
    ],
    features: [
      ["CLASSIC COLLAR", "A medium-spread collar that works open or closed.", { x: 0.6, y: 0.42, scale: 2.4 }],
      ["SMOOTH TWILL", "A fine diagonal weave with a soft drape.", { x: 0.6, y: 0.65, scale: 2.2 }],
      ["SINGLE-BUTTON CUFF", "A slim cuff that sits clean at the wrist.", { x: 0.35, y: 0.48, scale: 2.4 }],
    ],
  }),
  shirt({
    id: "off-duty-shirt",
    name: "OFF DUTY SHIRT",
    price: 1699,
    badge: "BESTSELLER",
    image: IMG.catShirt,
    position: "50% 45%",
    swatches: [
      { name: "Sky blue", color: "#9db4cc" },
      { name: "Off-white", color: "#d9d9d9" },
    ],
    tagline: "Short sleeves, zero plans.",
    description: "A short-sleeve oxford with a boxy body and a button-down collar. Made for warm days and no schedule.",
    fit: "Boxy fit. True to size, size down for a closer fit.",
    details: ["Boxy fit", "Short sleeve", "Button-down collar", "Chest pocket"],
    material: ["100% cotton oxford", "Mid-weight"],
    close: [
      { x: 0.5, y: 0.42 },
      { x: 0.6, y: 0.62 },
    ],
    features: [
      ["BUTTON-DOWN COLLAR", "A soft collar that stays in place on its own.", { x: 0.5, y: 0.42, scale: 2.4 }],
      ["CHEST POCKET", "A single patch pocket, cleanly stitched.", { x: 0.62, y: 0.6, scale: 2.4 }],
      ["BOXY SHORT SLEEVE", "A wide sleeve that ends just above the elbow.", { x: 0.25, y: 0.65, scale: 2.2 }],
    ],
  }),
  shirt({
    id: "soft-focus-shirt",
    name: "SOFT FOCUS SHIRT",
    price: 1999,
    badge: "NEW",
    image: IMG.shirtLilac,
    position: "50% 45%",
    swatches: [
      { name: "Lilac", color: "#c9bfe0" },
      { name: "White", color: "#ececec" },
    ],
    tagline: "Colour, on low volume.",
    description: "A lightweight poplin in a washed lilac with a relaxed cut. An easy way to wear colour.",
    fit: "Relaxed fit. True to size.",
    details: ["Relaxed fit", "Classic collar", "Chest pocket", "Curved hem"],
    material: ["100% cotton poplin", "Lightweight, garment dyed"],
    close: [
      { x: 0.5, y: 0.4 },
      { x: 0.5, y: 0.68 },
    ],
    features: [
      ["WASHED LILAC", "Garment dyed for a soft, slightly faded colour.", { x: 0.5, y: 0.6, scale: 2 }],
      ["CLASSIC COLLAR", "A soft collar that sits open without collapsing.", { x: 0.5, y: 0.4, scale: 2.4 }],
      ["LIGHT POPLIN", "A cool, smooth weave made for warm weather.", { x: 0.35, y: 0.7, scale: 2.2 }],
    ],
  }),
];

/* ------------------------------------------------------------------ */
/* Hoodies, tees and bottoms ranges. Placeholder products: names, copy, */
/* specs and prices are invented, photos are stock.                     */
/* ------------------------------------------------------------------ */

type ItemInput = ShirtInput & { category: DropCategory; sizes: string[]; sizeChart: SizeChartKind; lookbook: string; care?: string[] };

const item = (s: ItemInput): ProductDetail => ({
  ...shirt(s),
  category: s.category,
  sizes: s.sizes,
  sizeChart: s.sizeChart,
  care: s.care ?? care,
  gallery: views(s.image, s.position ?? "50% 50%", s.close, s.lookbook, "50% 50%"),
});

const TOP = ["S", "M", "L", "XL", "XXL"];
const WAIST = ["28", "30", "32", "34", "36"];
const fleeceCare = ["Machine wash cold, inside out", "Do not bleach", "Tumble dry low", "Do not iron the print"];
const denimCare = ["Wash rarely, cold and inside out", "Do not bleach", "Hang dry", "Expect the indigo to fade with wear"];

export const hoodieProducts: ProductDetail[] = [
  item({
    id: "mono-pullover-hoodie",
    name: "MONO PULLOVER HOODIE",
    price: 2499,
    badge: "NEW",
    image: IMG.hoodieMocha,
    position: "50% 45%",
    category: "HOODIES",
    sizes: TOP,
    sizeChart: "tops",
    lookbook: IMG.hoodieConcrete,
    care: fleeceCare,
    swatches: [
      { name: "Mocha", color: "#7a5136" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "One colour, head to toe.",
    description: "A tonal pullover in a deep mocha brushed fleece, with flat drawcords and a clean kangaroo pocket. Built to be worn as a full monochrome look.",
    fit: "Relaxed fit with a dropped shoulder. True to size.",
    details: ["Relaxed fit", "Flat drawcords", "Kangaroo pocket", "Ribbed cuffs and hem"],
    material: ["80% cotton, 20% polyester", "Heavyweight brushed fleece"],
    close: [{ x: 0.5, y: 0.4 }, { x: 0.5, y: 0.7 }],
    features: [
      ["TONAL DRAWCORDS", "Flat cords dyed to match, so nothing breaks the colour.", { x: 0.5, y: 0.42, scale: 2.4 }],
      ["BRUSHED FLEECE", "Dense and soft on the inside, warm without the bulk.", { x: 0.4, y: 0.55, scale: 2.2 }],
      ["KANGAROO POCKET", "Deep and reinforced at the corners.", { x: 0.5, y: 0.72, scale: 2.2 }],
    ],
  }),
  item({
    id: "concrete-hoodie",
    name: "CONCRETE HOODIE",
    price: 2399,
    badge: "BESTSELLER",
    image: IMG.hoodieConcrete,
    position: "50% 40%",
    category: "HOODIES",
    sizes: TOP,
    sizeChart: "tops",
    soldOut: ["S"],
    lookbook: IMG.hoodieBack,
    care: fleeceCare,
    swatches: [
      { name: "Heather grey", color: "#9a9a9a" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "The grey hoodie, done properly.",
    description: "A loopback cotton hoodie in heather grey with a structured double hood. The one that goes with everything.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Double-layer hood", "Kangaroo pocket", "Ribbed side panels"],
    material: ["100% cotton loopback terry", "Mid-heavyweight"],
    close: [{ x: 0.5, y: 0.25 }, { x: 0.5, y: 0.6 }],
    features: [
      ["DOUBLE-LAYER HOOD", "Two layers of cotton so the hood holds its shape up or down.", { x: 0.5, y: 0.22, scale: 2.2 }],
      ["LOOPBACK TERRY", "Small loops on the inside that breathe better than fleece.", { x: 0.45, y: 0.55, scale: 2.2 }],
      ["RIBBED SIDE PANELS", "Stretch panels at the sides for movement.", { x: 0.25, y: 0.7, scale: 2.2 }],
    ],
  }),
  item({
    id: "flare-hoodie",
    name: "FLARE HOODIE",
    price: 2599,
    badge: "LAST FEW",
    stockLeft: 4,
    image: IMG.hoodieFlare,
    position: "50% 45%",
    category: "HOODIES",
    sizes: TOP,
    sizeChart: "tops",
    soldOut: ["XXL"],
    lookbook: IMG.hoodieMocha,
    care: fleeceCare,
    swatches: [
      { name: "Orange", color: "#e0662a" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Seen from across the street.",
    description: "A signal-orange heavyweight pullover with an oversized hood and a boxy body. The loudest piece in the range.",
    fit: "Boxy fit. Take your usual size for the oversized look.",
    details: ["Boxy fit", "Oversized hood", "Kangaroo pocket", "Dropped shoulder"],
    material: ["80% cotton, 20% polyester", "Heavyweight brushed fleece"],
    close: [{ x: 0.55, y: 0.35 }, { x: 0.55, y: 0.65 }],
    features: [
      ["SIGNAL ORANGE", "Garment dyed for a deep, even colour that stays bright.", { x: 0.55, y: 0.6, scale: 2 }],
      ["OVERSIZED HOOD", "Cut extra deep, with room for a cap underneath.", { x: 0.55, y: 0.32, scale: 2.2 }],
      ["BOXY BODY", "A wide, short body that hangs straight.", { x: 0.5, y: 0.8, scale: 2 }],
    ],
  }),
  item({
    id: "outline-back-hoodie",
    name: "OUTLINE BACK HOODIE",
    price: 2699,
    badge: "NEW",
    image: IMG.hoodieBack,
    position: "50% 40%",
    category: "HOODIES",
    sizes: TOP,
    sizeChart: "tops",
    lookbook: IMG.hoodieConcrete,
    care: fleeceCare,
    swatches: [
      { name: "Grey", color: "#9b9b9b" },
      { name: "Off-white", color: "#d9d9d9" },
    ],
    tagline: "The best view is from behind.",
    description: "A heavyweight grey pullover with a large tonal outline print across the back and a clean, unbranded front.",
    fit: "Relaxed fit. True to size.",
    details: ["Relaxed fit", "Tonal back print", "Clean front", "Kangaroo pocket"],
    material: ["100% cotton loopback terry", "Heavyweight"],
    close: [{ x: 0.5, y: 0.25 }, { x: 0.5, y: 0.6 }],
    features: [
      ["TONAL BACK PRINT", "A large outline graphic, printed grey on grey so it only shows up close.", { x: 0.5, y: 0.6, scale: 2 }],
      ["CLEAN HOOD", "No drawcords, so the hood sits flat on the back.", { x: 0.5, y: 0.25, scale: 2.2 }],
      ["HEAVY LOOPBACK", "A dense terry that holds the shape of the print.", { x: 0.35, y: 0.75, scale: 2.2 }],
    ],
  }),
  item({
    id: "blush-hoodie",
    name: "BLUSH HOODIE",
    price: 2299,
    badge: "NEW",
    image: IMG.hoodieBlush,
    position: "50% 40%",
    category: "HOODIES",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    lookbook: IMG.hoodieFlare,
    care: fleeceCare,
    swatches: [
      { name: "Blush", color: "#e8b4bc" },
      { name: "Off-white", color: "#d9d9d9" },
    ],
    tagline: "Soft colour, soft feel.",
    description: "A washed blush pullover in a light loopback terry. Easy to layer and made for warmer days.",
    fit: "Relaxed fit. True to size.",
    details: ["Relaxed fit", "Washed colour", "Kangaroo pocket", "Ribbed cuffs"],
    material: ["100% cotton loopback terry", "Mid-weight, garment dyed"],
    close: [{ x: 0.55, y: 0.25 }, { x: 0.5, y: 0.75 }],
    features: [
      ["WASHED BLUSH", "Garment dyed and washed for a soft, faded pink.", { x: 0.5, y: 0.6, scale: 2 }],
      ["MID-WEIGHT TERRY", "Light enough for layering, warm enough on its own.", { x: 0.55, y: 0.25, scale: 2.2 }],
      ["RIBBED CUFFS", "Firm cuffs that push up and stay there.", { x: 0.35, y: 0.8, scale: 2.2 }],
    ],
  }),
  item({
    id: "core-crew-sweat",
    name: "CORE CREW SWEAT",
    price: 1999,
    badge: "BESTSELLER",
    image: IMG.crewBlack,
    position: "50% 40%",
    category: "HOODIES",
    sizes: TOP,
    sizeChart: "tops",
    lookbook: IMG.hoodieConcrete,
    care: fleeceCare,
    swatches: [
      { name: "Black", color: "#0a0a0a" },
      { name: "Heather grey", color: "#9a9a9a" },
    ],
    tagline: "No hood. No fuss.",
    description: "A classic crewneck sweatshirt in black brushed fleece with a small chest patch. The everyday layer.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Crew neck", "Small chest patch", "Ribbed cuffs and hem"],
    material: ["80% cotton, 20% polyester", "Mid-weight brushed fleece"],
    close: [{ x: 0.5, y: 0.45 }, { x: 0.5, y: 0.85 }],
    features: [
      ["CHEST PATCH", "A small woven patch, stitched flat.", { x: 0.5, y: 0.45, scale: 2.4 }],
      ["RIB CREW NECK", "A firm rib that keeps its shape after washing.", { x: 0.5, y: 0.3, scale: 2.4 }],
      ["RIBBED HEM", "A deep hem rib that sits at the hip.", { x: 0.5, y: 0.85, scale: 2.2 }],
    ],
  }),
];

export const teeProducts: ProductDetail[] = [
  item({
    id: "seal-tee",
    name: "SEAL TEE",
    price: 1299,
    badge: "NEW",
    image: IMG.teeSeal,
    position: "50% 50%",
    category: "T-SHIRTS",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    lookbook: IMG.teeHeavy,
    swatches: [{ name: "Black", color: "#0a0a0a" }],
    tagline: "A small mark with a big presence.",
    description: "A heavyweight black tee with a round seal graphic on the chest. Boxy, structured and made to last.",
    fit: "Boxy fit. Size down for a closer fit.",
    details: ["Boxy fit", "Chest graphic", "Ribbed crew neck", "Dropped shoulder"],
    material: ["100% combed cotton", "Heavyweight jersey"],
    close: [{ x: 0.55, y: 0.42 }, { x: 0.25, y: 0.35 }],
    features: [
      ["SEAL GRAPHIC", "A small round print, placed high on the chest.", { x: 0.55, y: 0.4, scale: 2.4 }],
      ["HEAVY JERSEY", "A dense knit that drapes instead of clinging.", { x: 0.5, y: 0.6, scale: 2.2 }],
      ["DROPPED SHOULDER", "The seam sits low for a relaxed line.", { x: 0.25, y: 0.35, scale: 2.2 }],
    ],
  }),
  item({
    id: "blank-canvas-tee",
    name: "BLANK CANVAS TEE",
    price: 999,
    badge: "BESTSELLER",
    image: IMG.teeCanvas,
    position: "50% 40%",
    category: "T-SHIRTS",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    lookbook: IMG.teeHeavy,
    swatches: [
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
      { name: "Grey", color: "#9b9b9b" },
    ],
    tagline: "The plain tee everything else sits on.",
    description: "A clean white tee in a mid-weight jersey with a neat collar that stays flat. Buy it in every colour.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "No print", "Ribbed crew neck", "Side seams"],
    material: ["100% combed cotton", "Mid-weight jersey"],
    close: [{ x: 0.5, y: 0.5 }, { x: 0.3, y: 0.45 }],
    features: [
      ["CLEAN CREW NECK", "A narrow rib that lies flat and keeps its shape.", { x: 0.5, y: 0.38, scale: 2.4 }],
      ["MID-WEIGHT JERSEY", "Not too thin, not too heavy. Made for every day.", { x: 0.5, y: 0.6, scale: 2.2 }],
      ["SET-IN SLEEVE", "A sharper shoulder line than our boxy tees.", { x: 0.3, y: 0.45, scale: 2.2 }],
    ],
  }),
  item({
    id: "cold-open-tee",
    name: "COLD OPEN TEE",
    price: 1199,
    badge: "NEW",
    image: IMG.teeColdOpen,
    position: "50% 50%",
    category: "T-SHIRTS",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    lookbook: IMG.teeCanvas,
    swatches: [
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Thin, light, and made for heat.",
    description: "A lightweight slub jersey tee with a slightly irregular texture and a relaxed body. Cool on the hottest days.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "Slub texture", "Ribbed crew neck", "Straight hem"],
    material: ["100% cotton slub jersey", "Lightweight"],
    close: [{ x: 0.5, y: 0.55 }, { x: 0.5, y: 0.45 }],
    features: [
      ["SLUB TEXTURE", "Uneven yarn gives the fabric a subtle, lived-in texture.", { x: 0.5, y: 0.6, scale: 2.6 }],
      ["LIGHTWEIGHT", "Thin enough to breathe, dense enough not to be see-through.", { x: 0.5, y: 0.5, scale: 2.4 }],
      ["RELAXED COLLAR", "A soft collar that sits open.", { x: 0.5, y: 0.42, scale: 2.8 }],
    ],
  }),
  item({
    id: "summit-graphic-tee",
    name: "SUMMIT GRAPHIC TEE",
    price: 1499,
    badge: "NEW",
    image: IMG.teeSummit,
    position: "50% 45%",
    category: "T-SHIRTS",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    lookbook: IMG.teeStudio,
    swatches: [{ name: "White", color: "#ececec" }],
    tagline: "Made for the long way round.",
    description: "A white boxy tee with a large hand-drawn chest graphic. Printed soft so it moves with the fabric.",
    fit: "Boxy fit. Size down for a closer fit.",
    details: ["Boxy fit", "Large chest graphic", "Ribbed crew neck", "Dropped shoulder"],
    material: ["100% combed cotton", "Mid-weight jersey"],
    close: [{ x: 0.5, y: 0.5 }, { x: 0.5, y: 0.38 }],
    features: [
      ["SOFT-HAND PRINT", "A water-based print you cannot feel on the fabric.", { x: 0.5, y: 0.5, scale: 2.4 }],
      ["BOXY CUT", "A wide body and short sleeves that hit mid-arm.", { x: 0.3, y: 0.5, scale: 2 }],
      ["RIB COLLAR", "A firm rib that stands up to washing.", { x: 0.5, y: 0.38, scale: 2.6 }],
    ],
  }),
  item({
    id: "studio-graphic-tee",
    name: "STUDIO GRAPHIC TEE",
    price: 1399,
    badge: "LAST FEW",
    stockLeft: 7,
    image: IMG.teeStudio,
    position: "50% 40%",
    category: "T-SHIRTS",
    sizes: ["XS", ...TOP],
    sizeChart: "tops",
    soldOut: ["XS"],
    lookbook: IMG.teeSummit,
    swatches: [{ name: "White", color: "#ececec" }],
    tagline: "Wear the gallery.",
    description: "An oversized white tee with a black-and-white photographic print. Cut long and loose.",
    fit: "Oversized fit. Size down for a regular fit.",
    details: ["Oversized fit", "Photo print", "Ribbed crew neck", "Longline hem"],
    material: ["100% combed cotton", "Mid-weight jersey"],
    close: [{ x: 0.45, y: 0.5 }, { x: 0.3, y: 0.4 }],
    features: [
      ["PHOTO PRINT", "A detailed black-and-white print with fine tones.", { x: 0.45, y: 0.5, scale: 2.4 }],
      ["OVERSIZED FIT", "Extra length and width for a slouchy shape.", { x: 0.5, y: 0.7, scale: 2 }],
      ["SHORT SLEEVE", "Wide sleeves that sit at the elbow.", { x: 0.3, y: 0.4, scale: 2.2 }],
    ],
  }),
  item({
    id: "everyday-heavy-tee",
    name: "EVERYDAY HEAVY TEE",
    price: 1199,
    badge: "BESTSELLER",
    image: IMG.teeHeavy,
    position: "50% 40%",
    category: "T-SHIRTS",
    sizes: TOP,
    sizeChart: "tops",
    lookbook: IMG.teeCanvas,
    swatches: [
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
      { name: "Olive", color: "#59604a" },
    ],
    tagline: "Thick enough to wear on its own.",
    description: "A plain heavyweight tee with a dense, structured knit. Holds its shape and never goes see-through.",
    fit: "Regular fit. True to size.",
    details: ["Regular fit", "No print", "Thick rib collar", "Side seams"],
    material: ["100% combed cotton", "Heavyweight jersey"],
    close: [{ x: 0.5, y: 0.6 }, { x: 0.5, y: 0.45 }],
    features: [
      ["HEAVYWEIGHT JERSEY", "A dense knit that keeps its structure all day.", { x: 0.5, y: 0.65, scale: 2.2 }],
      ["THICK RIB COLLAR", "A wider collar that never ripples.", { x: 0.5, y: 0.45, scale: 2.6 }],
      ["CLEAN SLEEVE", "A straight sleeve with a double-stitched hem.", { x: 0.25, y: 0.6, scale: 2.2 }],
    ],
  }),
];

export const bottomProducts: ProductDetail[] = [
  item({
    id: "field-chino",
    name: "FIELD CHINO",
    price: 2199,
    badge: "NEW",
    image: IMG.bottomChino,
    position: "50% 50%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    lookbook: IMG.bottomRelaxed,
    swatches: [
      { name: "Khaki", color: "#b49a6c" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "The trouser that goes everywhere.",
    description: "A tapered chino in a washed cotton twill with a slight stretch. Smart enough with a shirt, easy with a tee.",
    fit: "Tapered fit. Take your usual waist size.",
    details: ["Tapered leg", "Button fly", "Slant pockets", "Rolled hem"],
    material: ["98% cotton, 2% elastane", "Washed twill"],
    close: [{ x: 0.45, y: 0.3 }, { x: 0.5, y: 0.85 }],
    features: [
      ["WASHED TWILL", "Soft from the first wear, with a subtle diagonal weave.", { x: 0.45, y: 0.4, scale: 2.2 }],
      ["TAPERED LEG", "Narrows below the knee for a clean line over trainers.", { x: 0.5, y: 0.7, scale: 2 }],
      ["ROLLED HEM", "Cut to cuff once and stay put.", { x: 0.5, y: 0.9, scale: 2.4 }],
    ],
  }),
  item({
    id: "raw-straight-jean",
    name: "RAW STRAIGHT JEAN",
    price: 2799,
    badge: "BESTSELLER",
    image: IMG.bottomRaw,
    position: "50% 40%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    soldOut: ["28"],
    lookbook: IMG.bottomRelaxed,
    care: denimCare,
    swatches: [{ name: "Indigo", color: "#2f3f63" }],
    tagline: "Starts dark. Ends yours.",
    description: "A straight-leg jean in deep indigo denim that fades to match how you wear it.",
    fit: "Straight fit. Take your usual waist size.",
    details: ["Straight leg", "Button fly", "Five pockets", "Copper rivets"],
    material: ["100% cotton denim", "Heavyweight"],
    close: [{ x: 0.5, y: 0.18 }, { x: 0.5, y: 0.6 }],
    features: [
      ["DEEP INDIGO", "A dark, unwashed indigo that fades with every wear.", { x: 0.5, y: 0.5, scale: 2 }],
      ["BUTTON FLY", "Four metal buttons with a branded top shank.", { x: 0.5, y: 0.15, scale: 2.4 }],
      ["STRAIGHT LEG", "Same width from knee to hem.", { x: 0.5, y: 0.75, scale: 2 }],
    ],
  }),
  item({
    id: "blush-jogger",
    name: "BLUSH JOGGER",
    price: 1899,
    badge: "NEW",
    image: IMG.bottomJogger,
    position: "50% 50%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    lookbook: IMG.hoodieBlush,
    care: fleeceCare,
    swatches: [
      { name: "Blush", color: "#e8b4bc" },
      { name: "Heather grey", color: "#9a9a9a" },
    ],
    tagline: "The other half of the blush hoodie.",
    description: "A relaxed fleece jogger with an elastic waist and ribbed cuffs. Wear it as a set or on its own.",
    fit: "Relaxed fit. Take your usual waist size.",
    details: ["Relaxed leg", "Elastic waist with drawcord", "Side pockets", "Ribbed cuffs"],
    material: ["80% cotton, 20% polyester", "Brushed fleece"],
    close: [{ x: 0.5, y: 0.2 }, { x: 0.5, y: 0.88 }],
    features: [
      ["ELASTIC WAIST", "A wide elastic band with an inner drawcord.", { x: 0.5, y: 0.18, scale: 2.4 }],
      ["BRUSHED FLEECE", "Soft on the inside, matching the hoodie.", { x: 0.45, y: 0.5, scale: 2.2 }],
      ["RIBBED CUFFS", "Gathered at the ankle so they stack neatly.", { x: 0.5, y: 0.88, scale: 2.4 }],
    ],
  }),
  item({
    id: "block-relaxed-jean",
    name: "BLOCK RELAXED JEAN",
    price: 2599,
    badge: "NEW",
    image: IMG.bottomRelaxed,
    position: "50% 50%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    lookbook: IMG.bottomRaw,
    care: denimCare,
    swatches: [{ name: "Light wash", color: "#9db7d5" }],
    tagline: "Light wash, loose cut.",
    description: "A relaxed jean in a light vintage wash with a roomy thigh and a straight leg. Broken in from day one.",
    fit: "Relaxed fit. Take your usual waist size, or size down for a closer fit.",
    details: ["Relaxed leg", "Zip fly", "Five pockets", "Vintage wash"],
    material: ["100% cotton denim", "Mid-weight, washed"],
    close: [{ x: 0.45, y: 0.5 }, { x: 0.6, y: 0.85 }],
    features: [
      ["VINTAGE WASH", "Stone washed for a soft hand and natural fading.", { x: 0.45, y: 0.5, scale: 2 }],
      ["ROOMY THIGH", "Extra room through the seat and thigh.", { x: 0.4, y: 0.4, scale: 2 }],
      ["STRAIGHT HEM", "A clean hem that sits over a chunky shoe.", { x: 0.6, y: 0.85, scale: 2.2 }],
    ],
  }),
  item({
    id: "fray-denim-short",
    name: "FRAY DENIM SHORT",
    price: 1599,
    badge: "LAST FEW",
    stockLeft: 6,
    image: IMG.bottomShort,
    position: "50% 50%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    soldOut: ["36"],
    lookbook: IMG.bottomRelaxed,
    care: denimCare,
    swatches: [{ name: "Light wash", color: "#9db7d5" }],
    tagline: "Cut off for summer.",
    description: "A light-wash denim short with a raw frayed hem and subtle distressing. Made for heat.",
    fit: "Relaxed fit. Take your usual waist size.",
    details: ["Relaxed fit", "Raw frayed hem", "Five pockets", "Light distressing"],
    material: ["100% cotton denim", "Lightweight, washed"],
    close: [{ x: 0.5, y: 0.2 }, { x: 0.5, y: 0.85 }],
    features: [
      ["RAW HEM", "Cut and left to fray a little more with every wash.", { x: 0.5, y: 0.85, scale: 2.2 }],
      ["LIGHT DISTRESSING", "Small, hand-finished abrasions on the front.", { x: 0.65, y: 0.55, scale: 2.2 }],
      ["CLASSIC WAISTBAND", "A five-pocket waistband with a metal button.", { x: 0.5, y: 0.2, scale: 2.2 }],
    ],
  }),
  item({
    id: "print-track-pant",
    name: "PRINT TRACK PANT",
    price: 1999,
    badge: "NEW",
    image: IMG.bottomPrint,
    position: "50% 50%",
    category: "BOTTOMS",
    sizes: WAIST,
    sizeChart: "bottoms",
    lookbook: IMG.bottomJogger,
    swatches: [{ name: "Mustard", color: "#d6a62b" }],
    tagline: "Loud from the waist down.",
    description: "A lightweight track pant in a bold all-over print with an elastic waist and tapered leg.",
    fit: "Tapered fit. Take your usual waist size.",
    details: ["Tapered leg", "Elastic waist", "Side pockets", "Zip ankle"],
    material: ["100% polyester ripstop", "Lightweight"],
    close: [{ x: 0.4, y: 0.45 }, { x: 0.6, y: 0.8 }],
    features: [
      ["ALL-OVER PRINT", "A bold motif printed edge to edge.", { x: 0.4, y: 0.45, scale: 2 }],
      ["RIPSTOP SHELL", "A light, tear-resistant weave with a grid you can see.", { x: 0.45, y: 0.6, scale: 2.4 }],
      ["TAPERED LEG", "Narrows to the ankle for a clean line.", { x: 0.6, y: 0.8, scale: 2 }],
    ],
  }),
];

/* ------------------------------------------------------------------ */
/* Extras: caps and accessories. Placeholder products, stock photos.    */
/* ------------------------------------------------------------------ */

const ONE = ["ONE SIZE"];
const capCare = ["Spot clean only", "Do not machine wash", "Air dry"];
const leatherCare = ["Wipe with a dry cloth", "Keep away from water", "Condition occasionally"];
const bagCare = ["Wipe clean with a damp cloth", "Do not machine wash", "Air dry"];

type ExtraInput = Omit<ItemInput, "category" | "sizes" | "sizeChart" | "close" | "lookbook"> & { chart?: SizeChartKind; lookbook?: string };

/** Extras are photographed centred, so one pair of close-ups works for all of them. */
const extra = (s: ExtraInput): ProductDetail =>
  item({
    ...s,
    category: "ACCESSORIES",
    sizes: ONE,
    sizeChart: s.chart ?? "one",
    close: [
      { x: 0.5, y: 0.45 },
      { x: 0.4, y: 0.65 },
    ],
    lookbook: s.lookbook ?? IMG.campaign,
  });

export const capProducts: ProductDetail[] = [
  extra({
    id: "whiteout-cap",
    name: "WHITEOUT CAP",
    price: 799,
    badge: "NEW",
    image: IMG.capWhite,
    position: "50% 50%",
    chart: "cap",
    care: capCare,
    lookbook: IMG.catAccessory,
    swatches: [
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "All white. No logo. No noise.",
    description: "A soft unstructured cap in clean white twill with tonal stitching and an adjustable strap.",
    fit: "One size, adjustable strap.",
    details: ["Soft crown", "Curved brim", "Fabric strap with metal clasp", "Tonal eyelets"],
    material: ["100% cotton twill"],
    features: [
      ["TONAL FINISH", "Stitching, eyelets and button all in white.", { x: 0.5, y: 0.45, scale: 2.2 }],
      ["SOFT CROWN", "Unstructured, so it shapes to your head.", { x: 0.45, y: 0.4, scale: 2 }],
      ["CURVED BRIM", "Pre-curved with six rows of stitching.", { x: 0.45, y: 0.7, scale: 2.2 }],
    ],
  }),
  extra({
    id: "washed-dad-cap",
    name: "WASHED DAD CAP",
    price: 899,
    badge: "BESTSELLER",
    image: IMG.capWashed,
    position: "50% 50%",
    chart: "cap",
    care: capCare,
    lookbook: IMG.catAccessory,
    swatches: [
      { name: "Charcoal", color: "#4a4a4a" },
      { name: "Khaki", color: "#b49a6c" },
    ],
    tagline: "Broken in before you get it.",
    description: "A heavily washed canvas cap with a faded, lived-in look and a low, relaxed crown.",
    fit: "One size, adjustable strap.",
    details: ["Soft low crown", "Curved brim", "Fabric strap with brass buckle", "Garment washed"],
    material: ["100% cotton canvas", "Pigment dyed and washed"],
    features: [
      ["PIGMENT WASH", "Dyed and washed so every cap fades a little differently.", { x: 0.5, y: 0.45, scale: 2.2 }],
      ["LOW PROFILE", "A shallow crown that sits close to the head.", { x: 0.4, y: 0.4, scale: 2 }],
      ["BRASS BUCKLE", "An adjustable strap with a brass slide.", { x: 0.75, y: 0.55, scale: 2.2 }],
    ],
  }),
  extra({
    id: "palm-cap",
    name: "PALM CAP",
    price: 999,
    badge: "NEW",
    image: IMG.capPalm,
    position: "50% 40%",
    chart: "cap",
    care: capCare,
    lookbook: IMG.capWashed,
    swatches: [
      { name: "Grey", color: "#9b9b9b" },
      { name: "Navy", color: "#1f2b45" },
    ],
    tagline: "Summer, embroidered.",
    description: "A structured snapback with a small embroidered palm on the back and a flat brim.",
    fit: "One size, snap closure.",
    details: ["Structured crown", "Flat brim", "Snap closure", "Back embroidery"],
    material: ["100% cotton twill"],
    features: [
      ["BACK EMBROIDERY", "A small palm stitched above the closure.", { x: 0.5, y: 0.42, scale: 2.6 }],
      ["STRUCTURED CROWN", "A firm front that keeps its shape.", { x: 0.5, y: 0.35, scale: 2.2 }],
      ["SNAP CLOSURE", "A seven-position plastic snap.", { x: 0.5, y: 0.5, scale: 2.6 }],
    ],
  }),
  extra({
    id: "patch-cap",
    name: "PATCH CAP",
    price: 1099,
    badge: "NEW",
    image: IMG.capPatch,
    position: "50% 50%",
    chart: "cap",
    care: capCare,
    lookbook: IMG.capWashed,
    swatches: [
      { name: "Brick", color: "#8a3b2c" },
      { name: "Olive", color: "#59604a" },
    ],
    tagline: "A badge of honour.",
    description: "A washed canvas cap in brick red with a woven front patch and contrast stitching.",
    fit: "One size, adjustable strap.",
    details: ["Soft crown", "Curved brim", "Woven front patch", "Fabric strap"],
    material: ["100% cotton canvas", "Garment washed"],
    features: [
      ["WOVEN PATCH", "A stitched-on patch with a raised border.", { x: 0.5, y: 0.45, scale: 2.4 }],
      ["WASHED CANVAS", "A soft, faded hand from the first wear.", { x: 0.3, y: 0.5, scale: 2.2 }],
      ["CONTRAST STITCH", "Brim stitching in a lighter thread.", { x: 0.3, y: 0.62, scale: 2.4 }],
    ],
  }),
  extra({
    id: "scoop-cap",
    name: "SCOOP CAP",
    price: 999,
    badge: "LAST FEW",
    stockLeft: 5,
    image: IMG.capScoop,
    position: "50% 45%",
    chart: "cap",
    care: capCare,
    lookbook: IMG.capPatch,
    swatches: [{ name: "Khaki", color: "#d9b98c" }],
    tagline: "One small, loud detail.",
    description: "A sand-coloured structured cap with a tiny embroidered motif on the front.",
    fit: "One size, snap closure.",
    details: ["Structured crown", "Curved brim", "Front embroidery", "Snap closure"],
    material: ["100% cotton twill"],
    features: [
      ["FRONT EMBROIDERY", "A small, dense motif stitched dead centre.", { x: 0.5, y: 0.45, scale: 2.8 }],
      ["SAND TWILL", "A warm neutral that works with everything.", { x: 0.35, y: 0.4, scale: 2.2 }],
      ["CURVED BRIM", "Pre-curved and stiffened.", { x: 0.5, y: 0.75, scale: 2.2 }],
    ],
  }),
];

export const accessoryProducts: ProductDetail[] = [
  extra({
    id: "transit-backpack",
    name: "TRANSIT BACKPACK",
    price: 3499,
    badge: "NEW",
    image: IMG.accBackpack,
    care: bagCare,
    lookbook: IMG.accDaypack,
    swatches: [
      { name: "Navy", color: "#1f2b45" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Carry the whole day.",
    description: "A clean 20-litre backpack in water-resistant nylon with a padded laptop sleeve and a hidden back pocket.",
    fit: "20 litres. Fits a 15-inch laptop.",
    details: ["20L capacity", "Padded laptop sleeve", "Hidden back pocket", "Padded straps"],
    material: ["Water-resistant nylon", "Recycled polyester lining"],
    features: [
      ["CLEAN FRONT", "One zip pocket and nothing else.", { x: 0.5, y: 0.5, scale: 2 }],
      ["TOP HANDLE", "A reinforced grab handle.", { x: 0.5, y: 0.25, scale: 2.4 }],
      ["WATER-RESISTANT SHELL", "A tight nylon weave that shrugs off rain.", { x: 0.45, y: 0.65, scale: 2.2 }],
    ],
  }),
  extra({
    id: "rust-daypack",
    name: "RUST DAYPACK",
    price: 2999,
    badge: "BESTSELLER",
    image: IMG.accDaypack,
    care: bagCare,
    lookbook: IMG.accBackpack,
    swatches: [
      { name: "Brick", color: "#8a3b2c" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Small bag, big colour.",
    description: "A compact daypack in washed rust canvas with a front pocket and leather zip pulls.",
    fit: "14 litres. Fits a 13-inch laptop.",
    details: ["14L capacity", "Front zip pocket", "Leather zip pulls", "Padded back"],
    material: ["Washed cotton canvas", "Leather trims"],
    features: [
      ["WASHED CANVAS", "A soft, faded canvas with depth of colour.", { x: 0.5, y: 0.5, scale: 2 }],
      ["FRONT POCKET", "For the things you reach for most.", { x: 0.5, y: 0.7, scale: 2.2 }],
      ["LEATHER PULLS", "Small leather tabs on every zip.", { x: 0.5, y: 0.35, scale: 2.6 }],
    ],
  }),
  extra({
    id: "carry-tote",
    name: "CARRY TOTE",
    price: 899,
    badge: "NEW",
    image: IMG.accTote,
    care: bagCare,
    lookbook: IMG.accDaypack,
    swatches: [
      { name: "Khaki", color: "#b49a6c" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "The bag for everything else.",
    description: "A heavy canvas tote with long handles and an inner pocket. Folds flat, carries a lot.",
    fit: "38 x 42 cm with 28 cm handles.",
    details: ["Heavy canvas", "Long shoulder handles", "Inner pocket", "Reinforced base"],
    material: ["100% cotton canvas"],
    features: [
      ["HEAVY CANVAS", "Thick enough to stand up on its own.", { x: 0.5, y: 0.6, scale: 2 }],
      ["LONG HANDLES", "Cut to sit comfortably on the shoulder.", { x: 0.5, y: 0.25, scale: 2.2 }],
      ["REINFORCED BASE", "Double-stitched where the weight sits.", { x: 0.5, y: 0.85, scale: 2.2 }],
    ],
  }),
  extra({
    id: "loud-socks",
    name: "LOUD SOCKS",
    price: 399,
    badge: "BESTSELLER",
    image: IMG.accSocksLoud,
    care: ["Machine wash cold", "Do not bleach", "Tumble dry low"],
    lookbook: IMG.accSocksPattern,
    swatches: [
      { name: "White", color: "#ececec" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Say it from the ankles.",
    description: "A cushioned crew sock with an all-over print. The easiest way to add some noise.",
    fit: "One size, fits UK 6 to 11.",
    details: ["Crew length", "Cushioned sole", "Ribbed cuff", "All-over print"],
    material: ["78% cotton, 20% polyamide, 2% elastane"],
    features: [
      ["ALL-OVER PRINT", "Knitted in, so it never cracks or fades.", { x: 0.5, y: 0.6, scale: 2.2 }],
      ["RIBBED CUFF", "Stays up without digging in.", { x: 0.45, y: 0.3, scale: 2.4 }],
      ["CUSHIONED SOLE", "Extra padding where you land.", { x: 0.6, y: 0.8, scale: 2.2 }],
    ],
  }),
  extra({
    id: "pattern-crew-socks",
    name: "PATTERN CREW SOCKS",
    price: 449,
    badge: "NEW",
    image: IMG.accSocksPattern,
    care: ["Machine wash cold", "Do not bleach", "Tumble dry low"],
    lookbook: IMG.accSocksLoud,
    swatches: [
      { name: "Brick", color: "#8a3b2c" },
      { name: "Navy", color: "#1f2b45" },
    ],
    tagline: "A jumper for your feet.",
    description: "A warm jacquard-knit crew sock with a banded pattern from cuff to toe.",
    fit: "One size, fits UK 6 to 11.",
    details: ["Crew length", "Jacquard knit", "Ribbed cuff", "Reinforced heel and toe"],
    material: ["70% cotton, 28% polyamide, 2% elastane"],
    features: [
      ["JACQUARD KNIT", "The pattern is knitted, not printed.", { x: 0.5, y: 0.5, scale: 2.2 }],
      ["REINFORCED TOE", "Extra yarn where socks wear out first.", { x: 0.6, y: 0.8, scale: 2.4 }],
      ["RIBBED CUFF", "A soft rib that holds its place.", { x: 0.4, y: 0.25, scale: 2.4 }],
    ],
  }),
  extra({
    id: "wire-shades",
    name: "WIRE SHADES",
    price: 1499,
    badge: "NEW",
    image: IMG.accShades,
    care: ["Clean with the cloth provided", "Store in the case"],
    lookbook: IMG.accWallet,
    swatches: [{ name: "Khaki", color: "#c9a96a" }],
    tagline: "Round, light and barely there.",
    description: "A round wire-frame sunglass with green lenses and adjustable nose pads. Comes with a case and cloth.",
    fit: "One size. Medium width.",
    details: ["Round metal frame", "Green tinted lenses", "UV400 protection", "Adjustable nose pads"],
    material: ["Stainless steel frame", "Polycarbonate lenses"],
    features: [
      ["WIRE FRAME", "A thin steel frame that weighs almost nothing.", { x: 0.5, y: 0.5, scale: 2 }],
      ["GREEN LENSES", "A classic tint with full UV protection.", { x: 0.3, y: 0.5, scale: 2.6 }],
      ["SLIM TEMPLES", "Thin arms with soft tips.", { x: 0.8, y: 0.5, scale: 2.4 }],
    ],
  }),
  extra({
    id: "fold-wallet",
    name: "FOLD WALLET",
    price: 1299,
    badge: "LAST FEW",
    stockLeft: 6,
    image: IMG.accWallet,
    care: leatherCare,
    lookbook: IMG.accBelt,
    swatches: [
      { name: "Mocha", color: "#7a5136" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "Slim now. Better later.",
    description: "A slim bifold in full-grain leather with four card slots and a note sleeve. Ages with use.",
    fit: "11 x 9 cm folded.",
    details: ["Bifold", "Four card slots", "Note sleeve", "Hand-finished edges"],
    material: ["Full-grain leather"],
    features: [
      ["FULL-GRAIN LEATHER", "Develops a deeper colour the more you use it.", { x: 0.5, y: 0.5, scale: 2.2 }],
      ["HAND-FINISHED EDGES", "Burnished and sealed by hand.", { x: 0.6, y: 0.65, scale: 2.6 }],
      ["SLIM PROFILE", "Stays flat in a front pocket.", { x: 0.45, y: 0.4, scale: 2.2 }],
    ],
  }),
  extra({
    id: "hide-belt",
    name: "HIDE BELT",
    price: 1199,
    badge: "NEW",
    image: IMG.accBelt,
    position: "50% 60%",
    care: leatherCare,
    lookbook: IMG.accWallet,
    swatches: [
      { name: "Mocha", color: "#7a5136" },
      { name: "Black", color: "#0a0a0a" },
    ],
    tagline: "One belt, a lot of years.",
    description: "A thick leather belt with a solid metal buckle. Cut wide enough for denim.",
    fit: "One size, cut to length. Fits waists 28 to 38.",
    details: ["35 mm wide", "Solid metal buckle", "Five holes", "Cut to length"],
    material: ["Vegetable-tanned leather", "Zinc alloy buckle"],
    features: [
      ["THICK LEATHER", "A single heavy strap with no lining to peel.", { x: 0.4, y: 0.6, scale: 2.2 }],
      ["SOLID BUCKLE", "A simple, heavy buckle with a matte finish.", { x: 0.7, y: 0.65, scale: 2.4 }],
      ["STITCHED LOOP", "A leather keeper, stitched not glued.", { x: 0.55, y: 0.6, scale: 2.6 }],
    ],
  }),
];

export const catalog: ProductDetail[] = [
  ...dropProducts.map((p) => ({ ...p, ...extras[p.id] })),
  ...shirtProducts,
  ...hoodieProducts,
  ...teeProducts,
  ...bottomProducts,
  ...capProducts,
  ...accessoryProducts,
];

export const getProduct = (slug: string) => catalog.find((p) => p.id === slug);

/** Same category first, then same drop, then everything else. */
export function getRelated(product: ProductDetail, count = 4): ProductDetail[] {
  const score = (p: ProductDetail) => (p.category === product.category ? 2 : 0) + (p.drop === product.drop ? 1 : 0);
  return catalog
    .filter((p) => p.id !== product.id)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

export type SizeChart = { columns: string[]; rows: string[][]; note: string };

/** Sample garment measurements in inches. Replace with the real spec sheet. */
export const sizeCharts: Record<SizeChartKind, SizeChart> = {
  tops: {
    columns: ["SIZE", "CHEST", "LENGTH", "SHOULDER"],
    rows: [
      ["XS", "40", "26", "18"],
      ["S", "42", "27", "19"],
      ["M", "44", "28", "20"],
      ["L", "46", "29", "21"],
      ["XL", "48", "30", "22"],
      ["XXL", "50", "31", "23"],
    ],
    note: "Garment measurements in inches. These are oversized cuts, so size down for a closer fit.",
  },
  bottoms: {
    columns: ["WAIST", "HIP", "RISE", "INSEAM"],
    rows: [
      ["28", "40", "11.5", "30"],
      ["30", "42", "12", "30.5"],
      ["32", "44", "12", "31"],
      ["34", "46", "12.5", "31"],
      ["36", "48", "12.5", "31.5"],
    ],
    note: "Garment measurements in inches. Relaxed straight leg, so take your usual waist size.",
  },
  one: {
    columns: ["SIZE", "FITS"],
    rows: [["ONE SIZE", "Made to fit everyone"]],
    note: "This piece comes in a single size. Exact dimensions are in the description.",
  },
  cap: {
    columns: ["SIZE", "HEAD", "STRAP RANGE"],
    rows: [["ONE SIZE", "21.5 – 24.5", "Adjustable"]],
    note: "Head circumference in inches. The metal strap adjusts to fit most.",
  },
};
