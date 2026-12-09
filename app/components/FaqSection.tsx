"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
      "We craft brand systems, UX/UI design, Next.js & creative web builds, interactive 3D/WebGL experiences, AI-powered interfaces, and conversion-focused launch flagships.",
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

interface FaqSectionProps {
  title?: string;
  items?: FaqItem[];
}

export default function FaqSection({
  title = "FAQs",
  items = DEFAULT_FAQS,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full bg-white px-4 py-20 text-slate-950 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        {/* Left: FAQs Heading */}
        <div>
          <h2 className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-slate-950">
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
        </div>

        {/* Right: Numbered Dashed Accordion List */}
        <div className="flex flex-col">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.num}
                className="border-b border-dashed border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors sm:py-6"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span className="shrink-0 text-xs font-medium tracking-wider text-slate-900 sm:text-sm">
                      {item.num}
                    </span>
                    <span className="text-[15px] leading-snug font-medium tracking-[-0.015em] text-slate-950 transition-colors group-hover:text-[#FF4400] sm:text-[17px]">
                      {item.question}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2F3F5] text-sm font-medium text-slate-700 transition-all duration-300 group-hover:bg-slate-950 group-hover:text-white ${
                      isOpen ? "rotate-45 bg-slate-950 text-white" : ""
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 text-sm leading-relaxed text-slate-500 sm:pl-10 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
