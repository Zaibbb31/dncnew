"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  ArrowRight02Icon,
  StarIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import TestimonialSection from "../components/TestimonialSection";
import Footer from "../components/Footer";

const SERVICE_OPTIONS = [
  "UI/UX Design",
  "Website Development",
  "Marketing",
  "Branding",
  "Social Media",
];

const FIELD_CLASS =
  "w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm placeholder:text-slate-500 focus:border-[#DC4A20] focus:outline-none";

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
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
<<<<<<< HEAD
  const [service, setService] = useState("");
=======
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
  const [submitted, setSubmitted] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const currentCase = TESTIMONIALS[activeTestimonial];

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <section className="mx-auto mt-[15px] mb-[15px] w-full max-w-[1280px] px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Inquiry Form */}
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
                      {service || "your project"}
                    </span>{" "}
                    and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
<<<<<<< HEAD
                      setService("");
                      setNotes("");
=======
                      setSubmitError("");
                      setName("");
                      setEmail("");
                      setPhone("");
                      setNotes("");
                      setStep(1);
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
                    }}
                    className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition hover:border-slate-950"
                  >
                    Start another inquiry
                  </button>
                </div>
              ) : (
                <div className="mt-8">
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
                      autoComplete="name"
                      aria-label="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Name"
                      className={FIELD_CLASS}
                    />
                    <input
                      type="tel"
                      required
                      autoComplete="tel"
                      aria-label="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone"
                      className={FIELD_CLASS}
                    />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      aria-label="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      className={FIELD_CLASS}
                    />
                    <textarea
                      rows={3}
                      aria-label="Tell us about your brand (optional)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your brand (optional)"
                      className={FIELD_CLASS}
                    />
                    <div className="relative">
                      <select
                        required
                        aria-label="What service are you looking at?"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className={`${FIELD_CLASS} cursor-pointer appearance-none pr-11 ${
                          service ? "text-slate-950" : "text-slate-500"
                        }`}
                      >
                        <option value="" disabled>
                          What service are you looking at?
                        </option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                            className="text-slate-950"
                          >
                            {option}
                          </option>
                        ))}
                      </select>
                      <HugeiconsIcon
                        icon={ArrowDown01Icon}
                        size={18}
                        strokeWidth={2}
                        className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>

<<<<<<< HEAD
                    <button
                      type="submit"
                      className="!mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#DC4A20] px-5 py-4 text-sm font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#E03B00]"
                    >
                      <span>Send inquiry</span>
                      <HugeiconsIcon
                        icon={ArrowRight02Icon}
                        size={16}
                        strokeWidth={2}
=======
                  {step === 2 && (
                    <form
                      className="space-y-3"
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (submitting) return;
                        setSubmitting(true);
                        setSubmitError("");
                        try {
                          const res = await fetch("/api/contact", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              name,
                              email,
                              countryCode,
                              phone,
                              notes,
                              topics: selectedTopics,
                              source: "contact-page",
                              website_hp: honeypot,
                            }),
                          });
                          const data = await res.json();
                          if (!res.ok) {
                            throw new Error(data.error || "Failed to send inquiry.");
                          }
                          setSubmitted(true);
                        } catch (err) {
                          setSubmitError(
                            err instanceof Error
                              ? err.message
                              : "Something went wrong. Please try again."
                          );
                        } finally {
                          setSubmitting(false);
                        }
                      }}
                    >
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        aria-hidden="true"
                        className="hidden"
                      />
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
                      <div className="flex gap-2">
                        <select
                          aria-label="Country dial code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="w-24 shrink-0 rounded-lg border border-slate-200 bg-[#F9F8F6] px-2.5 py-3.5 text-sm font-medium text-slate-800 focus:border-[#DC4A20] focus:outline-none"
                        >
                          <option value="+91">+91</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                          <option value="+971">+971</option>
                          <option value="+61">+61</option>
                          <option value="+65">+65</option>
                          <option value="+49">+49</option>
                        </select>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Phone number"
                          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us the story you want to build..."
                        className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:outline-none"
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
                      />
                    </button>
                  </form>

<<<<<<< HEAD
                  <a
                    href="https://wa.me/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-5 py-3.5 text-base font-semibold text-[#06301A] transition-colors hover:bg-[#20C45D]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="#FFFFFF"
                      className="h-6 w-6"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    <span>Message on WhatsApp</span>
                  </a>
=======
                      {submitError && (
                        <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                          {submitError}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-3">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          disabled={submitting}
                          className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-500 uppercase transition hover:text-slate-950 disabled:opacity-50"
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
                          disabled={submitting}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#DC4A20] px-5 py-2.5 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#E03B00] disabled:opacity-60"
                        >
                          <span>{submitting ? "Sending..." : "Send inquiry"}</span>
                          <HugeiconsIcon
                            icon={ArrowRight02Icon}
                            size={15}
                            strokeWidth={2}
                          />
                        </button>
                      </div>
                    </form>
                  )}
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Social Proof & Featured Client Card */}
          <div className="flex flex-col lg:col-span-5">
            {/* Top Google Rating Strip */}
            <a
              href="https://share.google/qgrLGgRaGvjzn0qs5"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 overflow-hidden rounded-lg border border-slate-200 bg-[#F9F8F6] px-5 py-4 transition-colors hover:border-slate-300 hover:bg-[#F3F1EC]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-slate-950">
                    5.0
                  </span>
                  <div className="flex items-center gap-0.5 text-[#F59E0B]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <HugeiconsIcon
                        key={star}
                        icon={StarIcon}
                        size={14}
                        className="fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 transition-colors group-hover:text-slate-800">
                  <span>Google Reviews</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={12}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </p>
              </div>

              <div className="relative h-7 w-24 shrink-0">
                <Image
                  src="/Google_2026_logo.svg.webp"
                  alt="Google"
                  fill
                  sizes="96px"
                  className="object-contain object-right"
                />
              </div>
            </a>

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

      <div className="relative z-20 mt-[15px] mb-[15px]">
        <TestimonialSection />
      </div>

      <div className="relative z-20">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
