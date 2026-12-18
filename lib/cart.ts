import { useSyncExternalStore } from "react";

/**
 * Tiny persistent bag store (no provider needed). Backed by localStorage, synced across tabs.
 * Items snapshot the product's name/price/image so the bag never needs the catalog.
 */
export type CartItem = {
  key: string;
  id: string;
  name: string;
  price: number;
  image: string;
  position?: string;
  href: string;
  size: string;
  color: string;
  qty: number;
};

type State = { items: CartItem[]; open: boolean; bumps: number };

export const MAX_QTY = 10;
const STORAGE_KEY = "dplay-bag-v1";
const SERVER_STATE: State = { items: [], open: false, bumps: 0 };

let state: State = SERVER_STATE;
let loaded = false;
const listeners = new Set<() => void>();

const isItem = (x: unknown): x is CartItem => {
  if (!x || typeof x !== "object") return false;
  const i = x as Record<string, unknown>;
  return typeof i.key === "string" && typeof i.id === "string" && typeof i.price === "number" && typeof i.qty === "number";
};

function readStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isItem) : [];
  } catch {
    return [];
  }
}

function writeStorage(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* private mode / quota: the bag still works for this session */
  }
}

function commit(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  state = { ...state, items: readStorage() };
}

function onStorage(e: StorageEvent) {
  if (e.key === STORAGE_KEY) commit({ items: readStorage() });
}

function subscribe(listener: () => void) {
  ensureLoaded();
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function setItems(items: CartItem[]) {
  writeStorage(items);
  commit({ items });
}

export function addToBag(item: Omit<CartItem, "key" | "qty">, qty = 1) {
  ensureLoaded();
  const key = `${item.id}|${item.size}|${item.color}`;
  const exists = state.items.some((i) => i.key === key);
  const items = exists
    ? state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, MAX_QTY) } : i))
    : [...state.items, { ...item, key, qty: Math.min(qty, MAX_QTY) }];
  writeStorage(items);
  commit({ items, bumps: state.bumps + 1 });
}

export function setQty(key: string, qty: number) {
  if (qty < 1) return removeFromBag(key);
  setItems(state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, MAX_QTY) } : i)));
}

export function removeFromBag(key: string) {
  setItems(state.items.filter((i) => i.key !== key));
}

export const openBag = () => commit({ open: true });
export const closeBag = () => commit({ open: false });

export const bagCount = (items: CartItem[]) => items.reduce((n, i) => n + i.qty, 0);
export const bagTotal = (items: CartItem[]) => items.reduce((n, i) => n + i.qty * i.price, 0);

export const useBag = () =>
  useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER_STATE,
  );

export const useBagCount = () =>
  useSyncExternalStore(
    subscribe,
    () => bagCount(state.items),
    () => 0,
  );
