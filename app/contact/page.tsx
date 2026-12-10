"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Clock01Icon,
  StarIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";

const INQUIRY_TOPICS = [
  "New website",
  "Relaunch",
  "Better Google ranking",
  "Found by AI",
  "Something else",
];

const TESTIMONIALS = [
  {
    id: "periton",
    brand: "PERITON FILM",
    author: "Robin & Laura",
    role: "Periton Film",
    quote:
      "“DesignnCode doesn't just think in terms of designs or individual functions. They understand the feeling a brand should convey and then find creative and technical solutions to make exactly that feeling digitally tangible.”",
    image: "/hero.jpg",
  },
  {
    id: "kove",
    brand: "KOVE STUDIOS",
    author: "Elena Vance",
    role: "Kove Studios",
    quote:
      "“From the very first prototype, our team knew this wasn't another template studio. Every scroll interaction feels intentional—and our launch conversion doubled overnight.”",
    image: "/herobg.jpg",
  },
  {
    id: "atelier",
    brand: "ATELIER NORD",
    author: "Jonas Lindqvist",
    role: "Atelier Nord",
    quote:
      "“They translated years of physical craftsmanship into a living digital flagship. Clients now bring up our website on the first call before we even pitch.”",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
  },
];

export default function ContactPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "New website",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const stepTimerRef = useRef<number>(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(stepTimerRef.current);
    };
  }, []);

  const selectTopic = (topic: string) => {
    setSelectedTopics([topic]);
    window.clearTimeout(stepTimerRef.current);
    stepTimerRef.current = window.setTimeout(() => {
      setStep(2);
    }, 220);
  };

  const currentCase = TESTIMONIALS[activeTestimonial];

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <section className="mx-auto w-full max-w-[1280px] px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 lg:px-10 lg:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Interactive 2-Step Inquiry Flow */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h1 className="text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-slate-950">
                <BlurText
                  as="span"
                  text="Now Inquire:"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={60}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                />
                <BlurText
                  as="span"
                  text="What are we building together?"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={120}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="text-[#263BBF]"
                />
              </h1>

              {submitted ? (
                <div className="mt-8 rounded-xl border border-[#DC4A20]/30 bg-[#DC4A20]/[0.06] p-7">
                  <div className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#DC4A20] text-white">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={18}
                      strokeWidth={2.4}
                    />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-slate-950">
                    Your inquiry is in our inbox.
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thanks{name ? `, ${name}` : ""}! We&apos;ll review your
                    notes for{" "}
                    <span className="font-medium text-slate-950">
                      {selectedTopics.join(", ") || "your project"}
                    </span>{" "}
                    and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setStep(1);
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition hover:border-slate-950"
                  >
                    Start another inquiry
                  </button>
                </div>
              ) : (
                <div className="mt-8">
                  {step === 1 && (
                    <div className="space-y-3">
                      {INQUIRY_TOPICS.map((topic) => {
                        const checked = selectedTopics.includes(topic);
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => selectTopic(topic)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-colors sm:px-5 sm:py-4 sm:text-[15px] ${
                              checked
                                ? "border-[#DC4A20] bg-[#DC4A20]/[0.06] text-slate-950"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-950"
                            }`}
                          >
                            <span>{topic}</span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-[4px] border transition-colors ${
                                checked
                                  ? "border-[#DC4A20] bg-[#DC4A20] text-white"
                                  : "border-slate-300 bg-transparent text-transparent"
                              }`}
                            >
                              <HugeiconsIcon
                                icon={Tick02Icon}
                                size={13}
                                strokeWidth={2.5}
                              />
                            </span>
                          </button>
                        );
                      })}

                      <div className="pt-3">
                        <a
                          href="https://wa.me/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-slate-950 transition hover:text-[#263BBF]"
                        >
                          <span>Message via WhatsApp</span>
                          <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
                        </a>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <form
                      className="space-y-3"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSubmitted(true);
                      }}
                    >
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work email"
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone number"
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                      />
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us the story you want to build..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                      />

                      <div className="flex items-center justify-between pt-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-500 uppercase transition hover:text-slate-950"
                        >
                          <HugeiconsIcon
                            icon={ArrowLeft02Icon}
                            size={14}
                            strokeWidth={2}
                          />
                          <span>Back</span>
                        </button>
                        <button
                          type="submit"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DC4A20] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#E03B00]"
                        >
                          <span>Send inquiry</span>
                          <HugeiconsIcon
                            icon={ArrowRight02Icon}
                            size={15}
                            strokeWidth={2}
                          />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {/* 2-Segment Step Progress Bar */}
              <div className="mt-8 grid grid-cols-2 gap-2.5">
                {[1, 2].map((idx) => (
                  <div
                    key={idx}
                    className={`h-[3px] w-full rounded-full transition-colors duration-300 ${
                      submitted || step >= idx ? "bg-[#DC4A20]" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Trust Stats */}
            <div className="mt-8">
              <div className="grid w-fit grid-cols-2 overflow-hidden rounded-lg border border-slate-200 bg-[#F9F8F6]">
                <div className="border-r border-slate-200 px-5 py-3.5">
                  <div className="flex items-center gap-2 text-base font-semibold text-slate-950">
                    <span>24 h</span>
                    <HugeiconsIcon
                      icon={Clock01Icon}
                      size={14}
                      className="text-slate-500"
                    />
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Response time
                  </p>
                </div>

                <div className="px-5 py-3.5">
                  <div className="flex items-center gap-2 text-base font-semibold text-slate-950">
                    <span>100%</span>
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#263BBF] text-white">
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={11}
                        strokeWidth={2.5}
                      />
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Non-binding
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Social Proof & Featured Client Card */}
          <div className="flex flex-col lg:col-span-5">
            {/* Top Google Rating Strip */}
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#F9F8F6] px-5 py-4">
              <div className="flex items-center gap-1.5 text-lg font-semibold text-slate-950">
                <span>5.0</span>
                <HugeiconsIcon
                  icon={StarIcon}
                  size={15}
                  className="text-[#DC4A20]"
                />
              </div>
              <p className="mt-0.5 text-xs text-slate-500">at Google</p>
            </div>

            {/* Testimonial + Preview Frame */}
            <div className="mt-4 flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#F9F8F6]">
              <div className="p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full border border-slate-200">
                    <Image
                      src={currentCase.image}
                      alt={currentCase.author}
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-950">
                      {currentCase.author}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {currentCase.role}
                    </p>
                  </div>
                </div>

                <blockquote className="mt-5 text-[15px] leading-relaxed text-slate-700 sm:text-base">
                  {currentCase.quote}
                </blockquote>

                {/* Framed Showcase Image */}
                <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-lg border-4 border-[#141619] bg-[#141619] shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
                  <Image
                    src={currentCase.image}
                    alt={currentCase.brand}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Client Switcher Tabs */}
              <div className="grid grid-cols-3 border-t border-slate-200 bg-white">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeTestimonial;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTestimonial(idx)}
                      className={`relative cursor-pointer border-r border-slate-200 px-3 py-4 text-center text-[11px] font-semibold tracking-[0.08em] uppercase transition last:border-r-0 ${
                        isActive
                          ? "bg-[#DC4A20]/[0.05] text-slate-950"
                          : "text-slate-400 hover:text-slate-700"
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2.5px] bg-[#DC4A20]"
                        />
                      )}
                      {item.brand}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
