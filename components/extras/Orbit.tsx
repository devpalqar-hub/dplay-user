"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion";

const DRAG_DEG_PER_PX = 0.35;
/** after a visitor touches the ring, leave it alone this long */
const IDLE_MS = 5000;
/** unattended, bring the next card to the front this often */
const AUTO_MS = 3400;

function OrbitCard({
  i,
  count,
  rot,
  aspect,
  onClick,
  children,
}: {
  i: number;
  count: number;
  rot: MotionValue<number>;
  aspect: number;
  onClick: () => void;
  children: ReactNode;
}) {
  const step = 360 / count;
  // 1 when the card faces the viewer, 0 side-on. Cards fall into shadow as they turn away.
  const shade = useTransform(rot, (r) => 0.72 * (1 - Math.max(0, Math.cos(((r + i * step) * Math.PI) / 180))));
  const face: CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

  return (
    <div
      onClick={onClick}
      className="absolute left-1/2 top-1/2 cursor-pointer"
      style={{
        width: "var(--w)",
        height: `calc(var(--w) * ${aspect})`,
        transformStyle: "preserve-3d",
        // radius of a regular polygon with `count` sides of width --w, plus breathing room
        transform: `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(calc(var(--w) / 2 / tan(${180 / count}deg) + var(--gap)))`,
      }}
    >
      <div className="absolute inset-0 overflow-hidden shadow-[0_24px_40px_-18px_rgba(0,0,0,0.9)]" style={face}>
        {children}
        <motion.span aria-hidden style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
      </div>
      {/* the back of the card, seen as it travels round the far side */}
      <div
        aria-hidden
        className="absolute inset-0 grid place-items-center border border-white/10 bg-[#161616] font-display text-[calc(var(--w)*0.16)] italic text-white/15"
        style={{ ...face, transform: "rotateY(180deg)" }}
      >
        DPLAY
      </div>
    </div>
  );
}

/**
 * A ring of cards orbiting a giant word in 3D. The word sits on the ring's axis, so cards pass
 * in front of it and then behind it. Drag or swipe to spin (with inertia), or let it drift.
 * `front` is controlled: change it to rotate that card to the front.
 */
export function Orbit({
  count,
  word,
  aspect,
  sizeClass,
  front,
  onFront,
  onActivate,
  renderCard,
}: {
  count: number;
  word: string;
  /** card height / width */
  aspect: number;
  /** sets --w (card width) and --gap per breakpoint, e.g. "[--w:150px] [--gap:22px] lg:[--w:230px] lg:[--gap:44px]" */
  sizeClass: string;
  front: number;
  onFront: (i: number) => void;
  /** the front card was clicked */
  onActivate?: (i: number) => void;
  renderCard: (i: number) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { amount: 0.3 });
  const step = 360 / count;
  const rot = useMotionValue(0);
  const s = useRef({ down: false, moved: false, x0: 0, r0: 0, hover: false, busy: false, resumeAt: 0, front: 0 });
  const run = useRef<AnimationPlaybackControls | null>(null);

  const settle = useCallback(
    (target: number, idle = IDLE_MS) => {
      run.current?.stop();
      s.current.resumeAt = performance.now() + idle;
      if (reduce) return rot.set(target);
      s.current.busy = true;
      run.current = animate(rot, target, {
        type: "spring",
        stiffness: 70,
        damping: 16,
        onComplete: () => {
          s.current.busy = false;
        },
      });
    },
    [reduce, rot],
  );

  const goTo = useCallback(
    (i: number, idle?: number) => {
      const r = rot.get();
      const base = -i * step;
      settle(base + Math.round((r - base) / 360) * 360, idle); // shortest way round
    },
    [rot, settle, step],
  );

  useMotionValueEvent(rot, "change", (r) => {
    const i = ((Math.round(-r / step) % count) + count) % count;
    if (i !== s.current.front) {
      s.current.front = i;
      onFront(i);
    }
  });

  // rotate when the parent picks a card (arrows, form controls)
  useEffect(() => {
    if (front !== s.current.front) goTo(front);
  }, [front, goTo]);

  // give the first card a moment before the ring starts moving
  useEffect(() => {
    s.current.resumeAt = performance.now() + AUTO_MS;
  }, []);

  // unattended, step round one card at a time so every card gets a clear moment at the front
  useAnimationFrame(() => {
    const st = s.current;
    if (reduce || !inView || st.down || st.hover || st.busy || performance.now() < st.resumeAt) return;
    goTo(st.front + 1, AUTO_MS);
  });

  const onDown = (e: PointerEvent) => {
    run.current?.stop();
    Object.assign(s.current, { down: true, moved: false, busy: false, x0: e.clientX, r0: rot.get() });
  };
  const onMove = (e: PointerEvent) => {
    const st = s.current;
    if (!st.down) return;
    const dx = e.clientX - st.x0;
    if (Math.abs(dx) > 6) st.moved = true;
    if (st.moved) rot.set(st.r0 + dx * DRAG_DEG_PER_PX);
  };
  const onEnd = () => {
    const st = s.current;
    if (!st.down) return;
    st.down = false;
    st.resumeAt = performance.now() + IDLE_MS;
    if (st.moved) settle(Math.round((rot.get() + rot.getVelocity() * 0.22) / step) * step); // throw, then snap to a card
  };

  return (
    <div
      ref={ref}
      aria-hidden
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onEnd}
      onPointerCancel={onEnd}
      onPointerLeave={() => {
        s.current.hover = false;
        onEnd();
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") s.current.hover = true;
      }}
      className={`@container relative touch-pan-y select-none [perspective:1100px] lg:cursor-grab lg:active:cursor-grabbing ${sizeClass}`}
    >
      <div
        className="relative mx-auto"
        // the front card is nearer the camera, so it renders ~1.3x: leave room for it
        style={{ height: `calc(var(--w) * ${aspect} * 1.34 + 64px)`, transformStyle: "preserve-3d", transform: "rotateX(-7deg)" }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden whitespace-nowrap font-display italic uppercase leading-none text-white"
          // sized against the orbit's own width (not the viewport), so it can never outgrow its box
          style={{ fontSize: `min(${Math.round(840 / word.length)}cqw, 440px)`, transform: "translateZ(0px) skewX(-6deg)" }}
        >
          {word}
        </span>
        <motion.div className="absolute inset-0" style={{ rotateY: rot, transformStyle: "preserve-3d" }}>
          {Array.from({ length: count }, (_, i) => (
            <OrbitCard
              key={i}
              i={i}
              count={count}
              rot={rot}
              aspect={aspect}
              onClick={() => {
                if (s.current.moved) return;
                if (i === s.current.front) onActivate?.(i);
                else goTo(i);
              }}
            >
              {renderCard(i)}
            </OrbitCard>
          ))}
        </motion.div>
      </div>
      {/* floor shadow */}
      <span className="pointer-events-none absolute inset-x-[12%] bottom-3 h-8 rounded-[50%] bg-black/70 blur-xl" />
    </div>
  );
}
