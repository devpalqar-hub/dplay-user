"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export type AccordionItem = { id: string; title: string; body: ReactNode };

export function Accordion({ items, defaultOpen }: { items: AccordionItem[]; defaultOpen?: string }) {
  const [open, setOpen] = useState(defaultOpen ?? "");
  const reduce = useReducedMotion();
  const uid = useId();

  return (
    <ul className="border-t border-ink">
      {items.map((it) => {
        const on = open === it.id;
        const panel = `${uid}-${it.id}`;
        return (
          <li key={it.id} className="border-b border-ink">
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={panel}
                onClick={() => setOpen(on ? "" : it.id)}
                className="group flex w-full items-center justify-between py-4 text-left"
              >
                <span className="font-display text-[19px] uppercase tracking-wide transition-transform duration-300 group-hover:translate-x-1">
                  {it.title}
                </span>
                <Plus aria-hidden strokeWidth={1.6} className={`size-6 transition-transform duration-500 ${on ? "rotate-[135deg]" : ""}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={panel}
                  role="region"
                  aria-label={it.title}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 text-[14px] leading-relaxed text-black/80">{it.body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
