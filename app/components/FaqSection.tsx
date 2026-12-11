"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationControls,
  useInView,
  useReducedMotion,
} from "motion/react";
import BlurText from "./BlurText";

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

const DEFAULT_FAQS: FaqItem[] = [
  {
    num: "01",
    question: "What is your design process like?",
    answer:
      "We start with a focused discovery sprint to align on positioning, audience, and goals, then move into rapid visual direction, interactive prototyping, and motion-first engineering with weekly check-ins.",
  },
  {
    num: "02",
    question: "What services does your agency offer?",
    answer:
      "We specialize in Shopify Stores, WordPress Websites, Custom Code Websites (Next.js, motion & 3D), UI/UX Design, and complete Branding systems.",
  },
  {
    num: "03",
    question: "Can you work within our budget?",
    answer:
      "Yes. Whether you need a focused 2-week sprint, a full flagship build, or ongoing creative engineering support, we scope deliverables transparently around your timeline and budget.",
  },
  {
    num: "04",
    question: "Will I own the rights to the designs you create?",
    answer:
      "100%. Once the project is completed and settled, you own full intellectual property, source files, and production code for everything we build together.",
  },
  {
    num: "05",
    question: "How much input can I have in the design process?",
    answer:
      "As much as you'd like. We treat every engagement as a close partnership—sharing live staging links, interactive previews, and open feedback loops at every milestone.",
  },
];

// Card colours, repeated if there are more questions than colours.
const THEMES = [
  { card: "bg-[#263BBF] text-white", icon: "bg-[#FFD23F] text-[#141619]" },
  { card: "bg-[#F2A7C8] text-[#141619]", icon: "bg-[#263BBF] text-white" },
  { card: "bg-[#D8E66B] text-[#143728]", icon: "bg-[#143728] text-[#D8E66B]" },
  { card: "bg-[#CF3F18] text-white", icon: "bg-[#F2A7C8] text-[#141619]" },
  { card: "bg-[#143728] text-white", icon: "bg-[#D8E66B] text-[#143728]" },
];
const EASE = [0.22, 1, 0.36, 1] as const;

/** The studio bear, peeking over the card stack. Eyes follow the pointer; it ducks when a card moves. */
function PeekingBear({ duckKey, show }: { duckKey: number; show: boolean }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) controls.set({ y: "0%" });
    else if (show)
      controls.start({
        y: "0%",
        transition: { type: "spring", stiffness: 200, damping: 13, delay: 0.85 },
      });
  }, [show, reduceMotion, controls]);

  useEffect(() => {
    if (duckKey === 0 || reduceMotion) return;
    controls.start({
      y: ["0%", "95%", "95%", "-8%", "0%"],
      transition: { duration: 1.1, times: [0, 0.18, 0.5, 0.78, 1], ease: "easeInOut" },
    });
  }, [duckKey, reduceMotion, controls]);

  useEffect(() => {
    const look = (e: PointerEvent) => {
      svgRef.current?.querySelectorAll<SVGGElement>("[data-eye]").forEach((eye) => {
        const r = eye.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const reach = Math.min(15, d * 0.12);
        eye
          .querySelector<SVGCircleElement>("[data-pupil]")
          ?.style.setProperty(
            "transform",
            `translate(${(dx / d) * reach}px, ${(dy / d) * reach}px)`,
          );
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-6 h-[112px] w-[130px] overflow-hidden sm:right-12 sm:h-[134px] sm:w-[164px]"
    >
      <motion.svg
        ref={svgRef}
        viewBox="0 0 220 220"
        initial={{ y: "100%" }}
        animate={controls}
        className="w-full"
      >
        <g fill="#3BA9E5">
          <circle cx="48" cy="38" r="25" />
          <circle cx="172" cy="38" r="25" />
          <circle cx="110" cy="122" r="102" />
        </g>
        {[70, 150].map((cx) => (
          <g key={cx} data-eye>
            <motion.g
              style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
              animate={reduceMotion ? undefined : { scaleY: [1, 1, 0.06, 1] }}
              transition={{ duration: 3.6, times: [0, 0.94, 0.97, 1], repeat: Infinity }}
            >
              <circle cx={cx} cy="84" r="32" fill="#FFFFFF" />
              <circle
                data-pupil
                cx={cx}
                cy="84"
                r="13"
                fill="#141619"
                className="transition-transform duration-150 ease-out"
              />
            </motion.g>
          </g>
        ))}
        <path
          d="M72 148q38 24 76 0"
          fill="none"
          stroke="#17639C"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}

interface FaqSectionProps {
  title?: string;
  items?: FaqItem[];
}

export default function FaqSection({
  title = "FAQs",
  items = DEFAULT_FAQS,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [duckKey, setDuckKey] = useState(0);
  const baseId = useId();
  const stackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stackRef, { once: true, amount: 0.15 });
  const reduceMotion = useReducedMotion();

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    setDuckKey((k) => k + 1);
  };

  return (
    <section className="mt-[15px] mb-[15px] w-full overflow-x-clip bg-white px-4 py-12 text-slate-950 sm:px-6 sm:py-16 lg:px-10">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-x-14 gap-y-2 lg:grid-cols-[0.8fr_1.5fr]">
        {/* Heading + contact prompt (stays in view while the stack scrolls) */}
        <div className="lg:sticky lg:top-28 lg:self-start lg:pt-[96px]">
          <h2 className="text-[clamp(4.5rem,10vw,9rem)] leading-[0.85] font-semibold tracking-[-0.06em] text-slate-950">
            <BlurText
              as="span"
              text={title}
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={60}
              stepDuration={0.32}
              blur={8}
              distance={26}
            />
          </h2>
          <p className="mt-6 max-w-[300px] text-base leading-relaxed text-slate-600">
            Still curious about something? Ask us, we reply within 24 hours.
          </p>
          <Link
            href="/contact"
            className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#141619] px-6 py-3.5 text-sm font-semibold text-white"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-bottom scale-y-0 bg-[#CF3F18] transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100"
            />
            <span className="relative">Ask a question</span>
            <span
              aria-hidden="true"
              className="relative transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>

        {/* Overlapping stack of colour cards */}
        <div ref={stackRef} className="relative pt-[84px] sm:pt-[96px]">
          <PeekingBear duckKey={duckKey} show={inView} />

          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const isLast = idx === items.length - 1;
            const theme = THEMES[idx % THEMES.length];
            return (
              <motion.div
                key={item.num}
                initial={false}
                animate={
                  inView || reduceMotion
                    ? { y: 0, rotate: 0 }
                    : { y: 160 + idx * 60, rotate: idx % 2 ? 4 : -4 }
                }
                transition={{
                  type: "spring",
                  stiffness: 110,
                  damping: 16,
                  delay: inView ? idx * 0.08 : 0,
                }}
                style={{ zIndex: idx + 1 }}
                className={`relative ${idx > 0 ? "-mt-10" : ""}`}
              >
                <motion.div
                  initial="rest"
                  animate={isOpen ? "open" : "rest"}
                  whileHover={isOpen ? undefined : "hover"}
                  variants={{ rest: { y: 0 }, hover: { y: -10 }, open: { y: 0 } }}
                  transition={{ type: "spring", stiffness: 380, damping: 24 }}
                  className={`rounded-t-[28px] ${isLast ? "rounded-b-[28px]" : "pb-10"} ${theme.card}`}
                >
                  <h3>
                    <button
                      type="button"
                      id={`${baseId}-q-${idx}`}
                      aria-expanded={isOpen}
                      aria-controls={`${baseId}-a-${idx}`}
                      onClick={() => toggle(idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-5 rounded-t-[28px] px-5 py-5 text-left text-[clamp(1.15rem,2vw,1.7rem)] leading-[1.15] font-semibold tracking-[-0.03em] outline-none focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-4 sm:px-8 sm:py-6"
                    >
                      <motion.span
                        variants={{
                          rest: { x: 0 },
                          hover: { x: 10 },
                          open: { x: 0 },
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 24 }}
                      >
                        {item.question}
                      </motion.span>
                      <motion.span
                        aria-hidden="true"
                        variants={{
                          rest: { rotate: 0, scale: 1 },
                          hover: { rotate: 90, scale: 1.12 },
                          open: { rotate: 135, scale: 1 },
                        }}
                        transition={{ type: "spring", stiffness: 260, damping: 15 }}
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-12 sm:w-12 ${theme.icon}`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                          className="h-5 w-5"
                        >
                          <path d="M12 4v16M4 12h16" />
                        </svg>
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${baseId}-a-${idx}`}
                        role="region"
                        aria-labelledby={`${baseId}-q-${idx}`}
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <motion.p
                          initial="hidden"
                          animate="shown"
                          transition={{ delayChildren: 0.12, staggerChildren: 0.012 }}
                          className="max-w-[620px] px-5 pt-1 pb-9 text-base leading-relaxed sm:px-8 sm:pb-11 sm:text-lg"
                        >
                          {item.answer.split(" ").map((word, w) => (
                            <span key={w}>
                              <motion.span
                                variants={{
                                  hidden: { y: 18, opacity: 0 },
                                  shown: { y: 0, opacity: 1 },
                                }}
                                transition={{ duration: 0.4, ease: EASE }}
                                className="inline-block"
                              >
                                {word}
                              </motion.span>{" "}
                            </span>
                          ))}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
