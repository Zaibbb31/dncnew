"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import { SERVICES_DATA } from "../lib/services";

interface ServiceHighlight {
  id: string;
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
  description: string;
}

const SERVICE_HIGHLIGHTS: ServiceHighlight[] = [
  {
    id: "specialties",
    eyebrow: "Full spectrum",
    titleTop: "20+",
    titleBottom: "Specialties",
    description:
      "From strategy and identity to motion, content, and launch support.",
  },
  {
    id: "delivery",
    eyebrow: "Fast track",
    titleTop: "2",
    titleBottom: "Week Delivery",
    description:
      "Focused engagements designed to create clarity and momentum without a sprawling timeline.",
  },
  {
    id: "ways-to-work",
    eyebrow: "Your call",
    titleTop: "3",
    titleBottom: "Ways to work",
    description:
      "Choose a focused sprint, full project, or ongoing creative support.",
  },
  {
    id: "custom",
    eyebrow: "One system",
    titleTop: "100%",
    titleBottom: "Custom",
    description:
      "Every engagement is shaped around the brand, audience, and problem at hand.",
  },
];

interface CarouselProject {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageClassName?: string;
}

const CAROUSEL_PROJECTS: CarouselProject[] = [
  {
    id: "p1",
    title: "Periton Film",
    tag: "Cinematic Web",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p2",
    title: "Kove Studios",
    tag: "3D Motion",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p3",
    title: "Atelier Nord",
    tag: "Digital Flagship",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
  },
  {
    id: "p4",
    title: "Volta Tech",
    tag: "Design System",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
  },
  {
    id: "p5",
    title: "Lumina Labs",
    tag: "AI Interface",
    image: "/herobg.jpg",
    imageClassName: "object-bottom contrast-105",
  },
];

export default function ServicesPage() {
  const heroRef = useRef<HTMLElement>(null);
  const whiteSheetRef = useRef<HTMLElement>(null);
  const servicesScrollRef = useRef<HTMLElement>(null);
  const serviceTitleRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const serviceFloatImgRefs = useRef<Array<HTMLDivElement | null>>([]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [cogSpin, setCogSpin] = useState(0);
  const [codeFlip, setCodeFlip] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(rawMouseY, { stiffness: 110, damping: 20 });

  const cogX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const cogY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const codeX = useTransform(smoothX, [-1, 1], [24, -24]);
  const codeY = useTransform(smoothY, [-1, 1], [18, -18]);
  const copyX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const copyY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const pillLeftX = useTransform(smoothX, [-1, 1], [16, -16]);
  const pillLeftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const pillRightX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const pillRightY = useTransform(smoothY, [-1, 1], [12, -12]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const scrollCarousel = (direction: "prev" | "next") => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.65));
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    let raf = 0;
    let lastActive = 0;

    const update = () => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setIsLightBg(rect.bottom <= 88);
      }

      if (servicesScrollRef.current) {
        const vh = window.innerHeight || 800;
        const vw = window.innerWidth || 1280;
        const rect = servicesScrollRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

        const total = SERVICES_DATA.length;
        const segSize = 1 / total;
        const nextActive = Math.min(total - 1, Math.floor(progress * total));
        if (nextActive !== lastActive) {
          lastActive = nextActive;
          setActiveServiceIdx(nextActive);
        }

        for (let i = 0; i < total; i++) {
          const titleEl = serviceTitleRefs.current[i];
          const imgEl = serviceFloatImgRefs.current[i];
          const center = (i + 0.5) * segSize;
          const dist = Math.abs(progress - center) / (segSize * 0.5);
          const focus = Math.min(
            1,
            Math.max(0, 1 - Math.max(0, dist - 0.15) / 0.85),
          );

          if (titleEl) {
            titleEl.style.opacity = String(0.2 + focus * 0.8);
          }

          if (imgEl) {
            const localT = (progress - i * segSize) / segSize;
            const visibleT = i === 0 && progress === 0 ? 0.06 : localT;
            if (visibleT <= 0 || visibleT >= 1) {
              imgEl.style.opacity = "0";
            } else {
              const fade =
                Math.min(1, visibleT / 0.1) *
                Math.min(1, (1 - visibleT) / 0.1);
              const yVh = 58 - visibleT * 116;
              const xVw = vw >= 768 ? (i % 2 === 0 ? -20 : 20) : 0;
              const rot = (i % 2 === 0 ? -4 : 4) * (1 - visibleT * 0.45);
              imgEl.style.opacity = String(fade);
              imgEl.style.transform = `translate3d(${xVw}vw, ${yVh}vh, 0) rotate(${rot}deg)`;
            }
          }
        }
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      {/* Interactive Creative Services Hero Section */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative z-20 mb-[15px] flex min-h-[88vh] w-full flex-col items-center justify-center overflow-x-clip bg-[#171C33] px-5 pt-28 pb-20 text-white sm:min-h-[92vh] sm:px-8 lg:px-14"
      >
        {/* Subtle Animated Concentric Rings & Architectural Crosshair */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360, scale: [0.97, 1.03, 0.97] }}
            transition={{
              rotate: { duration: 46, repeat: Infinity, ease: "linear" },
              scale: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="h-[460px] w-[460px] rounded-full border border-dashed border-white/[0.07] sm:h-[680px] sm:w-[680px]"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1.02, 0.96, 1.02] }}
            transition={{
              rotate: { duration: 64, repeat: Infinity, ease: "linear" },
              scale: { duration: 11, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute h-[640px] w-[640px] rounded-full border border-white/[0.045] sm:h-[960px] sm:w-[960px]"
          />
          <div className="absolute h-px w-[78%] max-w-4xl bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
          <div className="absolute h-[70%] w-px bg-gradient-to-b from-transparent via-white/[0.06] to-transparent" />
        </div>

        {/* Top-Left Floating Discipline Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: pillLeftX, y: pillLeftY }}
          className="pointer-events-none absolute top-[19%] left-[6%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-2.5, 0.5, -2.5] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/85 uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            <span>Shopify · Custom · UI/UX</span>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Floating Sprint Pill */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: pillRightX, y: pillRightY }}
          className="pointer-events-none absolute right-[7%] bottom-[16%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 7, 0], rotate: [2, -1, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/85 uppercase backdrop-blur-sm"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]"
            />
            <span>2-Week Sprints · 100% Custom</span>
          </motion.div>
        </motion.div>

        {/* Top-Right Interactive Orange Gear/Cog Badge */}
        <motion.button
          type="button"
          aria-label="Spin studio gear"
          onClick={() => setCogSpin((s) => s + 1)}
          style={{ x: cogX, y: cogY }}
          whileHover={{ scale: 1.18 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-[19%] right-[6%] z-10 cursor-pointer text-[#F59E0B] sm:top-[21%] sm:right-[8%]"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            animate={{ rotate: 360 + cogSpin * 240 }}
            transition={{
              rotate: {
                duration: cogSpin > 0 ? 1.1 : 26,
                repeat: cogSpin > 0 ? 0 : Infinity,
                ease: cogSpin > 0 ? [0.22, 1, 0.36, 1] : "linear",
              },
            }}
            className="h-18 w-18 sm:h-28 sm:w-28"
          >
            {[0, 30, 60, 90, 120, 150].map((angle) => (
              <rect
                key={angle}
                x="53"
                y="8"
                width="14"
                height="104"
                rx="7"
                fill="currentColor"
                transform={`rotate(${angle} 60 60)`}
              />
            ))}
            <circle cx="60" cy="60" r="24" fill="#171C33" />
            <circle cx="60" cy="60" r="10" fill="#6EE7B7" />
          </motion.svg>
        </motion.button>

        {/* Bottom-Left Interactive Code & Craft Window Badge */}
        <motion.button
          type="button"
          aria-label="Toggle studio code badge"
          onClick={() => setCodeFlip((f) => !f)}
          style={{ x: codeX, y: codeY }}
          whileHover={{ scale: 1.15, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="absolute bottom-[13%] left-[5%] z-10 cursor-pointer sm:bottom-[14%] sm:left-[7%]"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: codeFlip ? [6, -12, -8] : [-8, -3, -8],
            }}
            transition={{
              y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="flex h-20 w-24 flex-col justify-between rounded-2xl bg-[#C4B5FD] p-3 text-[#141619] shadow-lg sm:h-24 sm:w-28"
          >
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#141619]" />
              <span className="h-2 w-2 rounded-full bg-[#141619]/40" />
              <span className="h-2 w-2 rounded-full bg-[#141619]/40" />
            </div>
            <span className="font-mono text-base font-bold tracking-tight sm:text-lg">
              {codeFlip ? "{ ship }" : "<craft/>"}
            </span>
          </motion.div>
        </motion.button>

        {/* Centered Editorial Copy with Subtle Depth Parallax */}
        <motion.div
          style={{ x: copyX, y: copyY }}
          className="relative z-10 mx-auto flex max-w-[1120px] flex-col items-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-white uppercase sm:text-xs">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 180, 360], scale: [1, 1.18, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="h-3.5 w-3.5 text-[#6EE7B7]"
              fill="currentColor"
            >
              <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" />
            </motion.svg>
            <span>SERVICES</span>
          </div>

          <h1 className="text-[clamp(2.8rem,7.4vw,6rem)] leading-[0.93] font-semibold tracking-[-0.045em] text-white uppercase select-none">
            <BlurText
              as="span"
              text="WE CRAFT DIGITAL"
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={55}
              stepDuration={0.35}
              blur={8}
              distance={30}
              className="justify-center"
            />
            <BlurText
              as="span"
              text="SYSTEMS BUILT TO"
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={75}
              stepDuration={0.35}
              blur={8}
              distance={30}
              className="justify-center"
            />
            <span className="flex flex-wrap items-center justify-center gap-x-[0.24em]">
              <BlurText
                as="span"
                text="CONVERT &"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={95}
                stepDuration={0.35}
                blur={8}
                distance={30}
                className="justify-center"
              />
              <motion.span
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="group relative inline-block cursor-pointer"
              >
                <BlurText
                  as="span"
                  text="SCALE."
                  effect="blur"
                  animateBy="letters"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={110}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="justify-center text-[#6EE7B7] transition-colors duration-300 group-hover:text-[#F59E0B]"
                />
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] origin-left rounded-full bg-[#6EE7B7]/85 transition-colors duration-300 group-hover:bg-[#F59E0B]"
                />
              </motion.span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            From high-converting Shopify stores to custom-coded flagships, UI/UX
            systems, and bold brand identities—built under one roof.
          </p>

          <motion.button
            type="button"
            onClick={() =>
              whiteSheetRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <span>Explore what we build</span>
            <span aria-hidden="true">↓</span>
          </motion.button>
        </motion.div>

        {/* Organic Melted / Dripping Liquid Bottom Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-full right-0 left-0 -mt-px h-[120px] w-full text-[#171C33] sm:h-[165px] lg:h-[205px]"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
          />
        </svg>
      </section>

      {/* 4-Card Service Highlights */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[140px] pb-10 sm:px-6 sm:pt-[190px] sm:pb-12 lg:px-10 lg:pt-[230px]"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 320, damping: 22 },
                }}
                whileTap={{ scale: 0.985 }}
              >
                <Link
                  href="/contact"
                  className="group flex min-h-[340px] flex-col justify-between rounded-[32px] bg-[#E5E9EE] p-7 transition-colors duration-300 hover:bg-[#DCE2E8] sm:min-h-[390px] sm:p-8"
                >
                  <div className="flex items-center gap-2 text-xs font-medium tracking-[-0.01em] text-slate-900">
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-300 group-hover:scale-x-125"
                    >
                      —
                    </span>
                    <span>{item.eyebrow}</span>
                  </div>

                  <div className="mt-16">
                    <h2 className="text-[clamp(1.75rem,2.3vw,2.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-slate-950 transition-transform duration-300 group-hover:translate-x-1">
                      <span className="block">{item.titleTop}</span>
                      <span className="block">{item.titleBottom}</span>
                    </h2>

                    <p className="mt-3.5 text-[13px] leading-[1.5] text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Scroll-Scrubbed Services Spotlight (Opacity + Rising Image per Service) */}
      <section
        ref={servicesScrollRef}
        className="relative mt-[15px] mb-[15px] h-[380vh] w-full bg-white"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-between overflow-hidden bg-white px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
          {/* Top Eyebrow */}
          <p className="relative z-10 text-[11px] font-medium tracking-[0.14em] text-slate-600 uppercase">
            (SERVICES WE OFFER)
          </p>

          {/* Center Stacked Giant Service Titles */}
          <div className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center gap-1 text-center sm:gap-2">
            {SERVICES_DATA.map((service, idx) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                ref={(el) => {
                  serviceTitleRefs.current[idx] = el;
                }}
                style={{ opacity: idx === 0 ? 1 : 0.2 }}
                className="text-[clamp(1.85rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-slate-950 uppercase"
              >
                {service.title}
              </Link>
            ))}
          </div>

          {/* Rising Service Content Cards (Bottom -> Top on Scroll) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
            {SERVICES_DATA.map((service, idx) => {
              const cardThemes = [
                {
                  card: "bg-[#143728] text-white border-white/10",
                  accent: "text-[#D8E66B]",
                  dot: "bg-[#D8E66B]",
                  pill: "border-white/15 bg-white/[0.08] text-white/85",
                  divider: "border-white/10",
                  body: "text-white/80",
                },
                {
                  card: "bg-[#263BBF] text-white border-white/10",
                  accent: "text-[#6EE7B7]",
                  dot: "bg-[#6EE7B7]",
                  pill: "border-white/15 bg-white/[0.08] text-white/85",
                  divider: "border-white/10",
                  body: "text-white/85",
                },
                {
                  card: "bg-[#DC4A20] text-white border-white/10",
                  accent: "text-[#FEF08A]",
                  dot: "bg-[#FEF08A]",
                  pill: "border-white/20 bg-white/[0.12] text-white",
                  divider: "border-white/15",
                  body: "text-white/90",
                },
                {
                  card: "bg-[#26171C] text-white border-white/10",
                  accent: "text-[#EE9EC3]",
                  dot: "bg-[#EE9EC3]",
                  pill: "border-white/15 bg-white/[0.08] text-white/85",
                  divider: "border-white/10",
                  body: "text-white/80",
                },
                {
                  card: "bg-[#E5E9EE] text-slate-950 border-slate-950/10",
                  accent: "text-[#143728]",
                  dot: "bg-[#143728]",
                  pill: "border-slate-950/15 bg-white/70 text-slate-800",
                  divider: "border-slate-950/10",
                  body: "text-slate-700",
                },
              ];
              const theme = cardThemes[idx % cardThemes.length];

              return (
                <div
                  key={`float-${service.slug}`}
                  ref={(el) => {
                    serviceFloatImgRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className={`absolute w-[265px] rounded-2xl border p-5 shadow-[0_24px_60px_rgba(15,23,42,0.18)] will-change-[transform,opacity] sm:w-[310px] sm:p-6 lg:w-[345px] ${theme.card}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-semibold tracking-[0.12em] ${theme.accent}`}
                    >
                      {service.num}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[10px] font-medium tracking-[0.08em] uppercase ${theme.pill}`}
                    >
                      {service.timeline}
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-semibold tracking-tight sm:text-xl">
                    {service.title}
                  </h3>

                  <ul
                    className={`mt-3 space-y-1.5 border-t pt-3 ${theme.divider}`}
                  >
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2 text-xs leading-snug ${theme.body}`}
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${theme.dot}`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Bottom Centered Uppercase Description */}
          <p className="relative z-10 max-w-xl text-center text-[11px] leading-relaxed font-medium tracking-[0.04em] text-slate-700 uppercase sm:text-xs">
            {SERVICES_DATA[activeServiceIdx]?.tagline}
          </p>
        </div>
      </section>

      <section className="relative z-10 mt-[15px] mb-[15px] bg-white px-4 pt-6 pb-10 sm:px-6 sm:pb-12 lg:px-10">
        <div className="mx-auto w-full max-w-[1320px]">

          {/* Centered Heading + 4:3 Projects Carousel */}
          <div className="mt-[15px] mb-[15px] pt-8 sm:pt-10">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="Selected work."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={80}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="justify-center"
                />
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                A glimpse into the brand flagships, interactive builds, and
                digital experiences we&apos;ve shipped.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel("prev")}
                aria-label="Previous projects"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
              >
                <HugeiconsIcon icon={ArrowLeft02Icon} size={18} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel("next")}
                aria-label="Next projects"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
              >
                <HugeiconsIcon icon={ArrowRight02Icon} size={18} strokeWidth={2} />
              </button>
            </div>

            <div
              ref={carouselRef}
              className="mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CAROUSEL_PROJECTS.map((project) => (
                <Link
                  key={project.id}
                  href="/work"
                  className="group w-[82%] shrink-0 snap-start sm:w-[48%] lg:w-[36%]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 82vw, (max-width: 1024px) 48vw, 36vw"
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${project.imageClassName ?? "object-center"}`}
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between px-1">
                    <h3 className="text-base font-medium tracking-tight text-slate-950 transition-colors group-hover:text-[#DC4A20] sm:text-lg">
                      {project.title}
                    </h3>
                    <span className="rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-slate-600 uppercase">
                      {project.tag}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
