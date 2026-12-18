"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { motion, useDragControls, useReducedMotion } from "framer-motion";
import { useMediaQuery } from "@/lib/useMediaQuery";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Accessible modal built on the native <dialog> (focus trap, Esc, inert background for free),
 * with an animated scrim and panel. The dialog stays open until the exit animation finishes.
 *
 * side:
 *  - "right":    full-height drawer from the right
 *  - "full":     full-screen fade
 *  - "adaptive": bottom sheet on mobile (drag the handle down to dismiss), right drawer on desktop
 */
export function Sheet({
  open,
  onClose,
  label,
  side = "right",
  panelClassName = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  side?: "right" | "full" | "adaptive";
  panelClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const controls = useDragControls();
  const bottom = side === "adaptive" && !desktop;

  useLayoutEffect(() => {
    const d = ref.current;
    if (open && d && !d.open) d.showModal();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  const variants =
    side === "full"
      ? { out: { opacity: 0, scale: 0.985 }, in: { opacity: 1, scale: 1 } }
      : bottom
        ? { out: { y: "100%" }, in: { y: "0%" } }
        : { out: { x: "100%" }, in: { x: "0%" } };

  const position =
    side === "full"
      ? "absolute inset-0"
      : side === "right"
        ? "absolute right-0 top-0 h-full w-full"
        : "absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col lg:inset-x-auto lg:right-0 lg:top-0 lg:h-full lg:max-h-none lg:w-full";

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-ink backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.3 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-[2px]"
      />
      <motion.div
        key={bottom ? "bottom" : "side"}
        initial={false}
        variants={variants}
        animate={open ? "in" : "out"}
        transition={{ duration: reduce ? 0 : 0.5, ease }}
        onAnimationComplete={(def) => {
          if (def === "out") ref.current?.close();
        }}
        className={`${position} ${panelClassName}`}
      >
        {bottom ? (
          <motion.div
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 600) onClose();
            }}
            className="flex min-h-0 flex-1 flex-col bg-white"
          >
            <div
              onPointerDown={(e) => controls.start(e)}
              aria-hidden
              className="grid h-7 shrink-0 cursor-grab touch-none place-items-center"
            >
              <span className="h-1 w-10 rounded-full bg-black/25" />
            </div>
            {children}
          </motion.div>
        ) : (
          children
        )}
      </motion.div>
    </dialog>
  );
}
