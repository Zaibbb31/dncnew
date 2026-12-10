"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import InfiniteSpiral from "../components/InfiniteSpiral";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";

type StoryToken =
  | { kind: "word"; text: string; italic?: boolean; accent?: string }
  | { kind: "pill"; text: string }
  | { kind: "emoji"; symbol: string; label: string };

const STORY_TOKENS: StoryToken[] = [
  { kind: "word", text: "hi," },
  { kind: "word", text: "we're" },
  { kind: "emoji", symbol: "🧑🏽‍🎨", label: "Creative studio" },
  { kind: "word", text: "designncode," },
  { kind: "word", text: "a" },
  { kind: "word", text: "creative", italic: true },
  { kind: "word", text: "digital" },
  { kind: "word", text: "studio" },
  { kind: "emoji", symbol: "🏙️", label: "Studio" },
  { kind: "word", text: "building" },
  { kind: "word", text: "experiences" },
  { kind: "word", text: "with" },
  { kind: "word", text: "motion", italic: true },
  { kind: "emoji", symbol: "✨", label: "Sparkles" },
  { kind: "word", text: "&" },
  { kind: "word", text: "strategy." },
  { kind: "word", text: "we" },
  { kind: "word", text: "blend" },
  { kind: "pill", text: "design & code" },
  { kind: "emoji", symbol: "⌨️", label: "Keyboard" },
  { kind: "word", text: "," },
  { kind: "word", text: "craft" },
  { kind: "word", text: "at" },
  { kind: "word", text: "studio-scale", italic: true },
  { kind: "emoji", symbol: "🪪", label: "Badge" },
  { kind: "word", text: "," },
  { kind: "word", text: "and" },
  { kind: "word", text: "have" },
  { kind: "word", text: "launched" },
  { kind: "word", text: "100+ digital flagships", accent: "text-[#7C4DFF] font-semibold" },
  { kind: "word", text: "across" },
  { kind: "word", text: "the" },
  { kind: "word", text: "globe" },
  { kind: "emoji", symbol: "🎨", label: "Palette" },
  { kind: "word", text: "." },
  { kind: "word", text: "these" },
  { kind: "word", text: "days" },
  { kind: "word", text: "we" },
  { kind: "word", text: "obsess" },
  { kind: "word", text: "over" },
  { kind: "word", text: "storytelling," },
  { kind: "word", text: "brand" },
  { kind: "word", text: "films" },
  { kind: "emoji", symbol: "📸", label: "Camera" },
  { kind: "word", text: "," },
  { kind: "word", text: "help" },
  { kind: "word", text: "ambitious" },
  { kind: "word", text: "founders" },
  { kind: "word", text: "ship" },
  { kind: "word", text: "WebGL" },
  { kind: "word", text: "&" },
  { kind: "word", text: "AI-ready" },
  { kind: "word", text: "systems" },
  { kind: "emoji", symbol: "🎛️", label: "Controls" },
  { kind: "word", text: "," },
  { kind: "word", text: "and" },
  { kind: "word", text: "turn" },
  { kind: "word", text: "first-time" },
  { kind: "word", text: "visitors", italic: true },
  { kind: "word", text: "into" },
  { kind: "word", text: "lifelong" },
  { kind: "word", text: "believers." },
];

const CLIENT_SPIRAL_LOGOS = [
  { src: "/LOGO%20DESIGNNCODE/88F8482F-C350-44A7-940E-386058BB49C9-removebg-preview%201.png", alt: "Client logo 1" },
  { src: "/LOGO%20DESIGNNCODE/Anyadha-removebg-preview%201.png", alt: "Anyadha" },
  { src: "/LOGO%20DESIGNNCODE/Asset_1_2x_1-removebg-preview%201.png", alt: "Client logo 3" },
  { src: "/LOGO%20DESIGNNCODE/foire_logo_1_-01-removebg-preview%201.png", alt: "Foire" },
  { src: "/LOGO%20DESIGNNCODE/Group_7-removebg-preview%201.png", alt: "Group 7" },
  { src: "/LOGO%20DESIGNNCODE/image_url__2Ftrans-removebg-preview%201.png", alt: "Client logo 6" },
  { src: "/LOGO%20DESIGNNCODE/KM-gradient-logo-300x300-1__2_-removebg-preview%201.png", alt: "KM" },
  { src: "/LOGO%20DESIGNNCODE/logo-01_400x200-removebg-preview%201.png", alt: "Client logo 8" },
  { src: "/LOGO%20DESIGNNCODE/Logo_Lockup__1_-removebg-preview%201.png", alt: "Client logo 9" },
  { src: "/LOGO%20DESIGNNCODE/Logo_Primary_Logo%201.png", alt: "Client logo 10" },
  { src: "/LOGO%20DESIGNNCODE/mama_jama_logo_2__page-0001-removebg-preview%20(1)%201.png", alt: "Mama Jama" },
  { src: "/LOGO%20DESIGNNCODE/Red_w_transparent_bg_1-removebg-preview%201.png", alt: "Red" },
  { src: "/LOGO%20DESIGNNCODE/transparent-D0veniAb__1_-removebg-preview%201.png", alt: "Client logo 13" },
  { src: "/LOGO%20DESIGNNCODE/WhatsApp-Image-2022-08-04-at-1.16.15-AM-1-4-removebg-preview%201.png", alt: "Client logo 14" },
  { src: "/LOGO%20DESIGNNCODE/WhatsApp_Image_2025-09-30_at_10.44.53_c9d9cf5d-removebg-preview%201.png", alt: "Client logo 15" },
  { src: "/LOGO%20DESIGNNCODE/cropped-Black_and_White_Simple_Business_QR_Code_Square_Sticker__1_-removebg-preview-removebg-preview%201.png", alt: "Client logo 16" },
];

const CREW_MEMBERS = [
  {
    id: "alex",
    handle: "alex-rivera",
    role: "Creative Direction",
    image: "/herobg.jpg",
    imageClassName: "object-center",
    stepOffset: "md:mt-20 lg:mt-24",
  },
  {
    id: "nadia",
    handle: "nadia-kowalski",
    role: "Brand & Motion",
    image: "/hero.jpg",
    imageClassName: "object-center",
    stepOffset: "md:mt-10 lg:mt-12",
  },
  {
    id: "matteo",
    handle: "matteo-bianchi",
    role: "Design Engineering",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
    stepOffset: "md:mt-0",
  },
  {
    id: "marcus",
    handle: "marcus-eriksson",
    role: "WebGL & Systems",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
    stepOffset: "md:mt-10 lg:mt-12",
  },
  {
    id: "sora",
    handle: "sora-takahashi",
    role: "Product Strategy",
    image: "/herobg.jpg",
    imageClassName: "object-bottom",
    stepOffset: "md:mt-20 lg:mt-24",
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function AboutPage() {
  const heroRef = useRef<HTMLElement>(null);
  const storySectionRef = useRef<HTMLElement>(null);
  const crewSectionRef = useRef<HTMLElement>(null);
  const tokenRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [isLightBg, setIsLightBg] = useState(false);
  const [asteriskBoost, setAsteriskBoost] = useState(0);
  const [smileyWink, setSmileyWink] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(rawMouseY, { stiffness: 110, damping: 20 });

  const asteriskX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const asteriskY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const smileyX = useTransform(smoothX, [-1, 1], [24, -24]);
  const smileyY = useTransform(smoothY, [-1, 1], [18, -18]);
  const copyX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const copyY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const badgeLeftX = useTransform(smoothX, [-1, 1], [16, -16]);
  const badgeLeftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const badgeRightX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const badgeRightY = useTransform(smoothY, [-1, 1], [12, -12]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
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

  useEffect(() => {
    let raf = 0;
    let lastLight = false;

    const update = () => {
      const vh = window.innerHeight || 800;

      let light = false;
      if (heroRef.current) {
        light = heroRef.current.getBoundingClientRect().bottom <= 88;
      }
      if (crewSectionRef.current) {
        if (crewSectionRef.current.getBoundingClientRect().top <= 88) {
          light = true;
        }
      }
      if (light !== lastLight) {
        lastLight = light;
        setIsLightBg(light);
      }

      if (storySectionRef.current) {
        const rect = storySectionRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const progress = clamp(-rect.top / scrollable, 0, 1);

        const total = STORY_TOKENS.length;
        const revealWindow = 0.08;

        for (let i = 0; i < total; i++) {
          const el = tokenRefs.current[i];
          if (!el) continue;
          const start = (i / total) * (1 - revealWindow);
          const local = clamp((progress - start) / revealWindow, 0, 1);
          el.style.opacity = String(0.14 + local * 0.86);
        }
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      {/* Top Editorial Hero Section */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative z-20 mb-[15px] flex min-h-[88vh] w-full flex-col items-center justify-center overflow-x-clip bg-[#1B1F2A] px-5 pt-28 pb-20 text-white sm:min-h-[92vh] sm:px-8 lg:px-14"
      >
        {/* Subtle Animated Concentric Architectural Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360, scale: [0.97, 1.03, 0.97] }}
            transition={{
              rotate: { duration: 48, repeat: Infinity, ease: "linear" },
              scale: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="h-[460px] w-[460px] rounded-full border border-dashed border-white/[0.06] sm:h-[680px] sm:w-[680px]"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1.02, 0.96, 1.02] }}
            transition={{
              rotate: { duration: 64, repeat: Infinity, ease: "linear" },
              scale: { duration: 11, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute h-[640px] w-[640px] rounded-full border border-white/[0.04] sm:h-[960px] sm:w-[960px]"
          />
        </div>

        {/* Top-Left Floating Studio Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: badgeLeftX, y: badgeLeftY }}
          className="pointer-events-none absolute top-[20%] left-[6%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-3, 0, -3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/80 uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#DC4A20]" />
            <span>Motion First Studio</span>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Floating Live Flagships Pill */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: badgeRightX, y: badgeRightY }}
          className="pointer-events-none absolute right-[7%] bottom-[17%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 7, 0], rotate: [2, -1, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/80 uppercase backdrop-blur-sm"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-[#D8E66B]"
            />
            <span>100+ Flagships</span>
          </motion.div>
        </motion.div>
        {/* Top-Right Interactive Orange 8-Petal Asterisk */}
        <motion.button
          type="button"
          aria-label="Spin studio asterisk"
          onClick={() => setAsteriskBoost((b) => b + 1)}
          style={{ x: asteriskX, y: asteriskY }}
          whileHover={{ scale: 1.18 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-[20%] right-[6%] z-10 cursor-pointer text-[#DC4A20] sm:top-[22%] sm:right-[8%]"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            animate={{ rotate: 360 + asteriskBoost * 180 }}
            transition={{
              rotate: {
                duration: asteriskBoost > 0 ? 1.2 : 24,
                repeat: asteriskBoost > 0 ? 0 : Infinity,
                ease: asteriskBoost > 0 ? [0.22, 1, 0.36, 1] : "linear",
              },
            }}
            className="h-18 w-18 sm:h-28 sm:w-28"
          >
            {[0, 45, 90, 135].map((angle) => (
              <rect
                key={angle}
                x="51"
                y="10"
                width="18"
                height="100"
                rx="9"
                fill="currentColor"
                transform={`rotate(${angle} 60 60)`}
              />
            ))}
          </motion.svg>
        </motion.button>

        {/* Bottom-Left Interactive Scalloped Pink Smiley Badge */}
        <motion.button
          type="button"
          aria-label="Bounce studio smiley"
          onClick={() => setSmileyWink((w) => !w)}
          style={{ x: smileyX, y: smileyY }}
          whileHover={{ scale: 1.16, rotate: 6 }}
          whileTap={{ scale: 0.9 }}
          className="absolute bottom-[13%] left-[5%] z-10 cursor-pointer sm:bottom-[14%] sm:left-[7%]"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            animate={{
              y: [0, -10, 0],
              rotate: smileyWink ? [6, -14, -8] : [-12, -7, -12],
            }}
            transition={{
              y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="h-18 w-18 sm:h-28 sm:w-28"
          >
            <path
              d="M60 6 C68 6 72 14 79 16 C86 18 93 13 98 19 C103 25 99 33 102 40 C105 47 114 50 114 58 C114 66 105 69 102 76 C99 83 103 91 98 97 C93 103 86 98 79 100 C72 102 68 110 60 110 C52 110 48 102 41 100 C34 98 27 103 22 97 C17 91 21 83 18 76 C15 69 6 66 6 58 C6 50 15 47 18 40 C21 33 17 25 22 19 C27 13 34 18 41 16 C48 14 52 6 60 6 Z"
              fill="#EE9EC3"
            />
            <ellipse cx="47" cy="52" rx="4.5" ry="7.5" fill="#141619" />
            {smileyWink ? (
              <path
                d="M67 52 Q73 47 79 52"
                fill="none"
                stroke="#141619"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            ) : (
              <ellipse cx="73" cy="52" rx="4.5" ry="7.5" fill="#141619" />
            )}
            <path
              d="M42 66 Q60 83 78 66"
              fill="none"
              stroke="#141619"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
          </motion.svg>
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
              className="h-3.5 w-3.5 text-[#D8E66B]"
              fill="currentColor"
            >
              <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" />
            </motion.svg>
            <span>ABOUT</span>
          </div>

          <h1 className="text-[clamp(2.8rem,7.4vw,6rem)] leading-[0.93] font-semibold tracking-[-0.045em] text-white uppercase select-none">
            <BlurText
              as="span"
              text="WE'RE A STUDIO WHO"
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
              text="BELIEVES GREAT DESIGN"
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
                text="SHOULD FEEL"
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
                  text="OBVIOUS."
                  effect="blur"
                  animateBy="letters"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={110}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="justify-center text-[#D8E66B] transition-colors duration-300 group-hover:text-[#EE9EC3]"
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
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] origin-left rounded-full bg-[#D8E66B]/85 transition-colors duration-300 group-hover:bg-[#EE9EC3]"
                />
              </motion.span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Not because it&apos;s simple, but because every pixel, motion, and
            decision has a reason.
          </p>

          <motion.button
            type="button"
            onClick={() =>
              storySectionRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <span>Scroll to read our story</span>
            <span aria-hidden="true">↓</span>
          </motion.button>
        </motion.div>

        {/* Organic Melted / Dripping Liquid Bottom Edge (matching Homepage Hero) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-full right-0 left-0 -mt-px h-[120px] w-full text-[#1B1F2A] sm:h-[165px] lg:h-[205px]"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
          />
        </svg>
      </section>

      {/* Sticky Scroll-Scrubbed Narrative Section (Pins until last word reaches 100% opacity) */}
      <section
        ref={storySectionRef}
        className="relative mt-[15px] mb-[15px] h-[280vh] w-full bg-[#FFFFFF] text-slate-950"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center px-5 sm:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1040px]">
            <p className="text-[clamp(1.45rem,3.3vw,2.65rem)] leading-[1.42] font-normal tracking-[-0.02em] text-slate-950">
              {STORY_TOKENS.map((token, idx) => {
                const isCommaOrPeriod =
                  token.kind === "word" &&
                  (token.text === "," || token.text === ".");

                if (token.kind === "emoji") {
                  return (
                    <span
                      key={`tok-${idx}`}
                      ref={(el) => {
                        tokenRefs.current[idx] = el;
                      }}
                      role="img"
                      aria-label={token.label}
                      style={{ opacity: 0.14 }}
                      className="mx-1.5 inline-flex h-[1.15em] w-[1.15em] items-center justify-center rounded-xl bg-white/90 align-middle text-[0.92em] shadow-[0_6px_18px_rgba(15,23,42,0.08)] ring-1 ring-slate-950/8 transition-opacity duration-75"
                    >
                      {token.symbol}
                    </span>
                  );
                }

                if (token.kind === "pill") {
                  return (
                    <span
                      key={`tok-${idx}`}
                      ref={(el) => {
                        tokenRefs.current[idx] = el;
                      }}
                      style={{ opacity: 0.14 }}
                      className="mx-1.5 inline-flex items-center rounded-full border border-slate-300 bg-white px-4 py-0.5 align-middle font-mono text-[0.7em] font-medium tracking-tight text-slate-800 shadow-[0_4px_14px_rgba(15,23,42,0.05)] transition-opacity duration-75"
                    >
                      {token.text}
                    </span>
                  );
                }

                return (
                  <span
                    key={`tok-${idx}`}
                    ref={(el) => {
                      tokenRefs.current[idx] = el;
                    }}
                    style={{ opacity: 0.14 }}
                    className={`${isCommaOrPeriod ? "" : "mr-[0.26em]"} inline-block transition-opacity duration-75 ${
                      token.italic ? "italic" : ""
                    } ${token.accent ?? ""}`}
                  >
                    {token.text}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Meet The Crew Section (White bg, 5 stepped symmetrical cards in a row) */}
      <section
        ref={crewSectionRef}
        className="relative z-20 mt-[15px] mb-[15px] w-full bg-white px-4 py-10 text-slate-950 sm:px-6 sm:py-12 lg:px-10"
      >
        <div className="mx-auto w-full max-w-[1360px]">
          <div className="mx-auto max-w-md text-center">
            <h2 className="text-[clamp(2rem,4.5vw,3.35rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-slate-950 uppercase">
              <BlurText
                as="span"
                text="MEET THE CREW"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={100}
                stepDuration={0.35}
                blur={8}
                distance={30}
                className="justify-center"
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              A tight-knit team of creatives, thinkers, and makers crafting
              digital flagships that move people.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 items-start gap-5 sm:grid-cols-2 md:grid-cols-5 lg:gap-6">
            {CREW_MEMBERS.map((member) => (
              <article
                key={member.id}
                className={`group overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F3EF] transition-transform duration-300 hover:-translate-y-1 ${member.stepOffset}`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={member.image}
                    alt={member.handle}
                    fill
                    sizes="(max-width: 768px) 100vw, 20vw"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${member.imageClassName}`}
                  />
                </div>
                <div className="bg-white px-4 py-3.5">
                  <p className="truncate text-sm font-medium tracking-tight text-slate-950">
                    {member.handle}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                    {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Infinite Spiral Client Logos Section below Meet The Crew */}
      <section className="relative z-20 mt-[15px] mb-[15px] w-full bg-white px-4 py-10 text-slate-950 sm:px-6 sm:py-12 lg:px-10">
        <div className="mx-auto w-full max-w-[1360px]">
          <div className="mx-auto max-w-lg text-center">
            <h2 className="text-[clamp(1.85rem,4vw,3rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-slate-950 uppercase">
              <BlurText
                as="span"
                text="BRANDS WE'VE BUILT WITH"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={90}
                stepDuration={0.35}
                blur={8}
                distance={30}
                className="justify-center"
              />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              From fast-moving startups to established icons—here are a few
              teams we&apos;ve partnered with.
            </p>
          </div>

          <div
            style={{ height: "600px", position: "relative", overflow: "hidden" }}
            className="mt-6 w-full"
          >
            <InfiniteSpiral
              items={CLIENT_SPIRAL_LOGOS}
              animationMode="auto"
              speed={0.55}
              radius={170}
              cardWidth={100}
              cardHeight={100}
              verticalSpacing={60}
              perspective={1000}
              cardRadius={10}
              centerScale={1.2}
              edgeBlur={6}
              cardsPerTurn={7}
              pauseOnHover
              direction="up"
              rotation={0}
              cardTilt={0}
              edgeFade={0.3}
              imageFit="contain"
              grayscale={0}
            />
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
