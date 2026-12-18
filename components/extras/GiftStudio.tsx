"use client";

import { useId, useState, type FormEvent, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowDown, Check, Mail, PenLine, RefreshCw, Send } from "lucide-react";
import { addToBag, openBag } from "@/lib/cart";
import { RollingNumber } from "@/components/ui/RollingNumber";
import { Reveal } from "@/components/ui/Reveal";
import { Orbit } from "./Orbit";
import { ExtrasShell } from "./ExtrasShell";
import { GiftCardBack, GiftCardFace, formatAmount, giftDesigns } from "./GiftCardFace";

const ease = [0.22, 1, 0.36, 1] as const;
const AMOUNTS = [500, 1000, 2000, 5000];
const MIN = 250;
const MAX = 10000;
const MESSAGE_MAX = 120;
const pad = (n: number) => String(n).padStart(2, "0");

const input =
  "min-h-12 w-full border border-ink bg-white px-4 font-mono text-[13px] outline-none placeholder:text-black/35 focus-visible:bg-black/5 aria-[invalid=true]:border-[#b3261e]";
const labelCls = "mb-2 block font-mono text-[12px] font-bold tracking-wider";

type Errors = Partial<Record<"amount" | "to" | "email" | "date", string>>;

/** Gift cards: the orbit hero picks a design, the studio below personalises it with a live, flippable preview. */
export function GiftStudio() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [design, setDesign] = useState(0);
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState("");
  const [to, setTo] = useState("");
  const [email, setEmail] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [when, setWhen] = useState<"now" | "later">("now");
  const [date, setDate] = useState("");
  const [flipped, setFlipped] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const d = giftDesigns[design];
  const n = giftDesigns.length;
  const value = custom ? Number(custom) : amount;

  // preview tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const tiltX = useSpring(rx, { stiffness: 160, damping: 18 });
  const tiltY = useSpring(ry, { stiffness: 160, damping: 18 });
  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };

  const clearError = (k: keyof Errors) => setErrors((e) => (e[k] ? { ...e, [k]: undefined } : e));

  const pickDesign = (i: number) => {
    setDesign(((i % n) + n) % n);
    setFlipped(false);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs: Errors = {};
    if (!Number.isFinite(value) || value < MIN || value > MAX) errs.amount = `Choose an amount between ${formatAmount(MIN)} and ${formatAmount(MAX)}.`;
    if (!to.trim()) errs.to = "Tell us who it is for.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Enter a valid email address.";
    if (when === "later") {
      const today = new Date().toISOString().slice(0, 10);
      if (!date || date < today) errs.date = "Pick today or a future date.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${uid}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    addToBag({ id: "gift-card", name: `GIFT CARD · ${d.id}`, price: value, image: `gift:${d.id}`, href: "/shop/gift-cards", size: "E-GIFT", color: `To ${to.trim()}` }, 1);
    setDone(true);
  };

  const reset = () => {
    setDone(false);
    setTo("");
    setEmail("");
    setMessage("");
    setFlipped(false);
  };

  return (
    <>
      <ExtrasShell
        title="GIFT CARDS"
        activeHref="/shop/gift-cards"
        intro="Not sure of their size? Give them the whole store. Pick a card, make it personal, send it by email."
        position={`${pad(design + 1)} / ${pad(n)}`}
        onPrev={() => pickDesign(design - 1)}
        onNext={() => pickDesign(design + 1)}
        orbit={
          <Orbit
            count={n}
            word="GIFT CARDS"
            aspect={1 / 1.586}
            sizeClass="[--w:200px] [--gap:24px] sm:[--w:250px] lg:[--w:320px] lg:[--gap:56px]"
            front={design}
            onFront={setDesign}
            onActivate={() => document.getElementById("gift-studio")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })}
            renderCard={(i) => <GiftCardFace design={giftDesigns[i]} amount={value >= MIN && value <= MAX ? value : undefined} />}
          />
        }
        caption={
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={d.id}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.15 } }}
              transition={{ duration: 0.35, ease }}
              aria-live="polite"
            >
              <p className="truncate px-4 font-mono text-[10px] font-bold tracking-wider text-white/60 lg:text-[11px]">E-GIFT CARD {"//"} DELIVERED BY EMAIL</p>
              <p className="mt-1 px-2 font-display text-[26px] italic uppercase leading-[1.05] -skew-x-6 sm:text-[30px] lg:text-[2.6vw]">THE {d.id} CARD</p>
              <p className="mt-1 px-4 text-[13px] text-white/75">
                From {formatAmount(MIN)} to {formatAmount(MAX)}. Any amount you like.
              </p>
              <a
                href="#gift-studio"
                className="mt-3 inline-flex min-h-11 items-center gap-2 bg-white px-4 font-mono text-[12px] font-bold uppercase tracking-wider text-ink transition-colors hover:bg-white/85 sm:px-5"
              >
                PERSONALISE THIS CARD <ArrowDown aria-hidden size={15} />
              </a>
            </motion.div>
          </AnimatePresence>
        }
      />

      {/* Studio */}
      <section id="gift-studio" aria-labelledby="studio-heading" className="scroll-mt-16 bg-[#f4f4f4] py-10 lg:py-[4vw]">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 lg:grid-cols-[1fr_minmax(0,520px)] lg:gap-[5vw] lg:px-10">
          {/* live preview */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="studio-heading" className="font-display text-[44px] uppercase leading-[0.95] lg:text-[3.6vw]">
              MAKE IT
              <br />
              PERSONAL
            </h2>
            <div
              onPointerMove={onTilt}
              onPointerLeave={() => {
                rx.set(0);
                ry.set(0);
              }}
              className="mx-auto mt-6 max-w-[560px] [perspective:1400px] lg:mx-0"
            >
              <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}>
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 70, damping: 14 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative"
                >
                  {/* no filter/opacity on these 3D elements: either would flatten them and show the front mirrored */}
                  <div className="rounded-[24px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)]" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }} aria-hidden={flipped}>
                    <GiftCardFace design={d} amount={value >= MIN && value <= MAX ? value : undefined} to={to} />
                  </div>
                  <div
                    className="absolute inset-0"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    aria-hidden={!flipped}
                  >
                    <GiftCardBack design={d} message={message} from={from} />
                  </div>
                </motion.div>
              </motion.div>
            </div>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
              className="mx-auto mt-6 flex min-h-11 items-center gap-2 font-mono text-[12px] font-bold tracking-wider underline underline-offset-4 hover:opacity-60 lg:mx-0"
            >
              <RefreshCw size={14} /> {flipped ? "SEE THE FRONT" : "SEE THE MESSAGE SIDE"}
            </button>
          </div>

          {/* form */}
          <AnimatePresence mode="wait" initial={false}>
            {done ? (
              <motion.div
                key="done"
                role="status"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-start gap-4 border border-ink bg-white p-6 lg:p-8"
              >
                <span className="grid size-14 place-items-center rounded-full bg-ink text-white">
                  <Check size={26} strokeWidth={2.5} />
                </span>
                <p className="font-display text-[34px] uppercase leading-none">IN YOUR BAG</p>
                <p className="text-[14px] text-black/75">
                  A {formatAmount(value)} {d.id.toLowerCase()} card for {to.trim()} is in your bag.
                </p>
                <div className="flex w-full flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={openBag} className="min-h-12 flex-1 bg-ink px-5 font-mono text-[12px] font-bold tracking-wider text-white active:bg-black/80">
                    VIEW BAG
                  </button>
                  <button type="button" onClick={reset} className="min-h-12 flex-1 border border-ink px-5 font-mono text-[12px] font-bold tracking-wider hover:bg-ink hover:text-white">
                    MAKE ANOTHER
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="flex flex-col gap-7">
                {/* design */}
                <fieldset>
                  <legend className={labelCls}>
                    1. DESIGN: <span className="font-normal">{d.id}</span>
                  </legend>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {giftDesigns.map((g, i) => (
                      <label key={g.id} className="relative cursor-pointer">
                        <input type="radio" name="design" checked={design === i} onChange={() => pickDesign(i)} className="peer sr-only" />
                        <span className="sr-only">{g.id}</span>
                        <span aria-hidden className="block transition-transform duration-300 hover:-translate-y-0.5 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ink">
                          <GiftCardFace design={g} />
                        </span>
                        {design === i && (
                          <motion.span
                            aria-hidden
                            layoutId="design-ring"
                            className="pointer-events-none absolute -inset-1 rounded-[10px] border-2 border-ink"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                          />
                        )}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* amount */}
                <fieldset>
                  <legend className={labelCls}>2. AMOUNT</legend>
                  <div className="flex flex-wrap gap-2">
                    {AMOUNTS.map((a) => {
                      const on = !custom && amount === a;
                      return (
                        <label key={a} className="relative cursor-pointer">
                          <input
                            type="radio"
                            name="amount"
                            checked={on}
                            onChange={() => {
                              setAmount(a);
                              setCustom("");
                              clearError("amount");
                              setFlipped(false);
                            }}
                            className="peer sr-only"
                          />
                          <span
                            className={`relative grid min-h-12 min-w-[76px] place-items-center overflow-hidden border px-4 font-mono text-[13px] font-bold transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                              on ? "border-ink text-white" : "border-black/30 hover:border-ink"
                            }`}
                          >
                            {on && <motion.span aria-hidden layoutId="amount-fill" className="absolute inset-0 bg-ink" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                            <span className="relative">{formatAmount(a)}</span>
                          </span>
                        </label>
                      );
                    })}
                    <label className="flex min-w-[150px] flex-1 items-center border border-black/30 bg-white focus-within:border-ink">
                      <span className="pl-4 font-mono text-[13px] font-bold">₹</span>
                      <span className="sr-only">Custom amount in rupees</span>
                      <input
                        id={`${uid}-amount`}
                        inputMode="numeric"
                        value={custom}
                        onChange={(e) => {
                          setCustom(e.target.value.replace(/\D/g, "").slice(0, 5));
                          clearError("amount");
                          setFlipped(false);
                        }}
                        placeholder="OTHER AMOUNT"
                        aria-invalid={!!errors.amount}
                        aria-describedby={errors.amount ? `${uid}-amount-err` : undefined}
                        className="min-h-12 w-full bg-transparent px-2 font-mono text-[13px] outline-none placeholder:text-black/35"
                      />
                    </label>
                  </div>
                  {errors.amount && (
                    <p id={`${uid}-amount-err`} role="alert" className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]">
                      {errors.amount}
                    </p>
                  )}
                </fieldset>

                {/* who */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${uid}-to`} className={labelCls}>
                      3. WHO IS IT FOR?
                    </label>
                    <input
                      id={`${uid}-to`}
                      value={to}
                      maxLength={24}
                      autoComplete="off"
                      onChange={(e) => {
                        setTo(e.target.value);
                        clearError("to");
                      }}
                      onFocus={() => setFlipped(false)}
                      placeholder="THEIR NAME"
                      aria-invalid={!!errors.to}
                      aria-describedby={errors.to ? `${uid}-to-err` : undefined}
                      className={input}
                    />
                    {errors.to && (
                      <p id={`${uid}-to-err`} role="alert" className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]">
                        {errors.to}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor={`${uid}-email`} className={labelCls}>
                      THEIR EMAIL
                    </label>
                    <input
                      id={`${uid}-email`}
                      type="email"
                      value={email}
                      autoComplete="off"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearError("email");
                      }}
                      placeholder="NAME@EMAIL.COM"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? `${uid}-email-err` : undefined}
                      className={input}
                    />
                    {errors.email && (
                      <p id={`${uid}-email-err`} role="alert" className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* message */}
                <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                  <div>
                    <label htmlFor={`${uid}-msg`} className={`${labelCls} flex justify-between`}>
                      <span>4. ADD A MESSAGE (OPTIONAL)</span>
                      <span className={`font-normal ${message.length >= MESSAGE_MAX ? "text-[#b3261e]" : "text-black/50"}`}>
                        {message.length}/{MESSAGE_MAX}
                      </span>
                    </label>
                    <textarea
                      id={`${uid}-msg`}
                      value={message}
                      maxLength={MESSAGE_MAX}
                      rows={3}
                      onChange={(e) => setMessage(e.target.value)}
                      onFocus={() => setFlipped(true)}
                      placeholder="Happy birthday. Go wild."
                      className={`${input} resize-none py-3 font-sans text-[14px]`}
                    />
                  </div>
                  <div>
                    <label htmlFor={`${uid}-from`} className={labelCls}>
                      FROM
                    </label>
                    <input
                      id={`${uid}-from`}
                      value={from}
                      maxLength={24}
                      autoComplete="given-name"
                      onChange={(e) => setFrom(e.target.value)}
                      onFocus={() => setFlipped(true)}
                      placeholder="YOUR NAME"
                      className={input}
                    />
                  </div>
                </div>

                {/* when */}
                <fieldset>
                  <legend className={labelCls}>5. WHEN SHOULD IT ARRIVE?</legend>
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        ["now", "RIGHT AWAY"],
                        ["later", "ON A DATE"],
                      ] as const
                    ).map(([id, text]) => (
                      <label key={id} className="relative cursor-pointer">
                        <input type="radio" name="when" checked={when === id} onChange={() => setWhen(id)} className="peer sr-only" />
                        <span
                          className={`grid min-h-12 place-items-center border px-4 font-mono text-[12px] font-bold tracking-wider transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink ${
                            when === id ? "border-ink bg-ink text-white" : "border-black/30 hover:border-ink"
                          }`}
                        >
                          {text}
                        </span>
                      </label>
                    ))}
                    {when === "later" && (
                      <motion.label initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex-1">
                        <span className="sr-only">Delivery date</span>
                        <input
                          id={`${uid}-date`}
                          type="date"
                          value={date}
                          onChange={(e) => {
                            setDate(e.target.value);
                            clearError("date");
                          }}
                          aria-invalid={!!errors.date}
                          aria-describedby={errors.date ? `${uid}-date-err` : undefined}
                          className={`${input} min-w-[160px]`}
                        />
                      </motion.label>
                    )}
                  </div>
                  {errors.date && when === "later" && (
                    <p id={`${uid}-date-err`} role="alert" className="mt-2 font-mono text-[12px] font-bold text-[#b3261e]">
                      {errors.date}
                    </p>
                  )}
                </fieldset>

                <button
                  type="submit"
                  className="group relative flex min-h-14 items-center justify-center gap-2 overflow-hidden border border-ink bg-ink font-mono text-[13px] font-bold uppercase tracking-wider text-white"
                >
                  <span aria-hidden className="absolute inset-0 origin-left scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  <span className="relative z-10 flex items-center gap-2 transition-colors duration-500 group-hover:text-ink">
                    ADD GIFT CARD ·{" "}
                    {value >= MIN && value <= MAX ? <RollingNumber value={value} className="text-[15px]" /> : "—"}
                  </span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-heading" className="border-t border-black/10 bg-white py-10 lg:py-[3.5vw]">
        <div className="mx-auto grid max-w-[1600px] gap-8 px-5 lg:grid-cols-[22.5%_1fr] lg:gap-0 lg:px-10">
          <Reveal>
            <h2 id="how-heading" className="font-display text-[44px] uppercase leading-[0.95] lg:text-[3.6vw]">
              HOW IT
              <br />
              WORKS
            </h2>
          </Reveal>
          <ol className="grid gap-6 sm:grid-cols-3 lg:gap-[2vw]">
            {[
              { Icon: PenLine, title: "PICK AND PERSONALISE", text: "Choose a design and an amount, then add their name and a message." },
              { Icon: Send, title: "WE EMAIL IT", text: "The card lands in their inbox right away, or on the date you choose." },
              { Icon: Mail, title: "THEY SHOP", text: "They use the code at checkout on anything in the store." },
            ].map(({ Icon, title, text }, i) => (
              <motion.li
                key={title}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease }}
                className="border-t border-ink pt-4"
              >
                <p className="flex items-center justify-between">
                  <span className="font-display text-[44px] italic leading-none -skew-x-6 text-transparent [-webkit-text-stroke:1.5px_#0a0a0a]">0{i + 1}</span>
                  <Icon aria-hidden size={26} strokeWidth={1.4} />
                </p>
                <h3 className="mt-3 font-display text-[22px] uppercase leading-none tracking-wide">{title}</h3>
                <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-black/75">{text}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
