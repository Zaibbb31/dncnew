"use client";

import type { ReactNode } from "react";
import gsap from "gsap";
import { motion } from "motion/react";
import HeroShell, {
  HeroCard,
  HeroFan,
  HeroFloat,
  heroLineClass,
  heroWordClass,
  type PageHeroProps,
} from "./HeroShell";

/* Each floating card is a tiny live demo of one service. */

function CodeArt() {
  return (
    <div className="sh-code flex h-full flex-col bg-[#0D1020] p-2.5 text-left font-mono text-[9px] leading-[1.5] font-medium xl:p-3 xl:text-[11px] xl:leading-[1.6]">
      <div className="mb-1.5 flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FB7185]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#FCD34D]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#6EE7B7]" />
      </div>
      {[
        ["<Craft", "text-[#C4B5FD]"],
        ["speed={fast}", "ml-2.5 text-[#6EE7B7]"],
        ["templates={0}", "ml-2.5 text-[#F59E0B]"],
        ["/>", "text-[#C4B5FD]"],
      ].map(([text, color]) => (
        <span
          key={text}
          className={`sh-code-line block w-fit overflow-hidden whitespace-nowrap ${color}`}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

function StoreArt() {
  return (
    <div className="sh-store flex h-full items-center gap-2 bg-[#D1FAE5] p-2.5 xl:gap-3 xl:p-3.5">
      <div className="relative flex h-full flex-1 items-center justify-center rounded-lg bg-white">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#143728"
          strokeWidth="1.6"
          strokeLinejoin="round"
          className="sh-bag h-7 w-7 xl:h-9 xl:w-9"
        >
          <path d="M5 8h14l1 12.5H4L5 8Z" fill="#6EE7B7" />
          <path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3" strokeLinecap="round" />
        </svg>
        <span className="sh-badge absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F59E0B] text-[8px] font-bold text-white">
          1
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <span className="h-1.5 w-full rounded-full bg-[#143728]/70" />
        <span className="h-1.5 w-2/3 rounded-full bg-[#143728]/30" />
        <span className="sh-buy mt-1 block h-[18px] overflow-hidden rounded-full bg-[#143728] text-center text-[8px] font-semibold whitespace-nowrap text-white">
          <span className="sh-buy-track block">
            <span className="block leading-[18px]">Add to cart</span>
            <span className="block leading-[18px] text-[#6EE7B7]">Added ✓</span>
          </span>
        </span>
      </div>
    </div>
  );
}

function DesignArt() {
  return (
    <div className="sh-design relative h-full bg-[#C4B5FD]">
      <span className="absolute top-[12%] left-[8%] h-[12%] w-[84%] rounded bg-white/85" />
      <span className="absolute top-[34%] left-[8%] h-[52%] w-[46%] rounded bg-white/55" />
      <span className="absolute top-[34%] left-[60%] h-[22%] w-[32%] rounded bg-[#171C33]/75" />
      <span className="absolute top-[64%] left-[60%] h-[22%] w-[32%] rounded bg-[#F59E0B]" />
      <span className="sh-select absolute top-[10%] left-[6%] h-[16%] w-[88%] rounded border-[1.5px] border-[#4F46E5]" />
      <svg
        viewBox="0 0 24 24"
        className="sh-cursor absolute top-[22%] left-[86%] h-4 w-4"
        fill="#171C33"
        stroke="white"
        strokeWidth="1.5"
      >
        <path d="M4 3l15 8-6.5 1.8L9 19 4 3Z" />
      </svg>
    </div>
  );
}

const BRAND_COLORS = ["#DC4A20", "#263BBF", "#143728", "#F59E0B"];

function BrandArt() {
  return (
    <div className="sh-brand flex h-full items-center justify-between bg-[#FDECC8] px-3 xl:px-4">
      <span className="sh-aa text-[40px] leading-none font-bold tracking-[-0.06em] text-[#DC4A20] xl:text-[58px]">
        Aa
      </span>
      <span className="grid grid-cols-2 gap-1.5">
        {BRAND_COLORS.map((color) => (
          <span
            key={color}
            className="sh-swatch h-5 w-5 rounded-full xl:h-7 xl:w-7"
            style={{ backgroundColor: color }}
          />
        ))}
      </span>
    </div>
  );
}

const DEMOS: { href: string; label: string; node: ReactNode }[] = [
  { href: "/services/custom-code-website", label: "Custom Code", node: <CodeArt /> },
  { href: "/services/shopify-store", label: "Shopify Store", node: <StoreArt /> },
  { href: "/services/ui-ux", label: "UI/UX", node: <DesignArt /> },
  { href: "/services/branding", label: "Branding", node: <BrandArt /> },
];

function animateServices(hero: HTMLElement) {
  const each = (selector: string, run: (q: gsap.utils.SelectorFunc) => void) =>
    hero
      .querySelectorAll<HTMLElement>(selector)
      .forEach((el) => run(gsap.utils.selector(el)));

  // Code types itself out
  each(".sh-code", (q) => {
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 1.6 });
    q(".sh-code-line").forEach((line: Element) => {
      tl.from(line, { width: 0, duration: 0.7, ease: "steps(12)" });
    });
  });

  // Add to cart -> Added
  each(".sh-store", (q) => {
    gsap.set(q(".sh-badge"), { scale: 0 });
    gsap
      .timeline({ repeat: -1, repeatDelay: 1.4, delay: 2 })
      .to(q(".sh-buy"), { scale: 0.88, duration: 0.14 }, 1)
      .to(q(".sh-buy"), { scale: 1, duration: 0.35, ease: "back.out(3)" })
      .to(q(".sh-buy-track"), { yPercent: -50, duration: 0.4, ease: "power3.inOut" }, "<")
      .to(q(".sh-badge"), { scale: 1, duration: 0.5, ease: "back.out(3)" }, "<0.1")
      .to(q(".sh-bag"), { rotate: -14, duration: 0.1 }, "<")
      .to(q(".sh-bag"), { rotate: 0, duration: 1, ease: "elastic.out(1.4, 0.3)" })
      .to(q(".sh-badge"), { scale: 0, duration: 0.25 }, "+=0.8")
      .to(q(".sh-buy-track"), { yPercent: 0, duration: 0.4, ease: "power3.inOut" }, "<");
  });

  // Cursor selecting layout blocks
  each(".sh-design", (q) => {
    const tl = gsap.timeline({
      repeat: -1,
      delay: 1.8,
      defaults: { duration: 0.65, ease: "power3.inOut" },
    });
    [
      { top: "31%", left: "6%", width: "50%", height: "58%", cx: "48%", cy: "76%" },
      { top: "31%", left: "58%", width: "36%", height: "28%", cx: "86%", cy: "48%" },
      { top: "61%", left: "58%", width: "36%", height: "28%", cx: "84%", cy: "76%" },
      { top: "10%", left: "6%", width: "88%", height: "16%", cx: "86%", cy: "22%" },
    ].forEach(({ cx, cy, ...box }) => {
      tl.to(q(".sh-cursor"), { left: cx, top: cy }, "+=0.7").to(
        q(".sh-select"),
        box,
        "<0.12",
      );
    });
  });

  // Palette tries itself on the type
  each(".sh-brand", (q) => {
    const tl = gsap.timeline({ repeat: -1, delay: 1.8 });
    q(".sh-swatch").forEach((swatch: Element, i: number) => {
      tl.to(swatch, { scale: 1.3, duration: 0.3, ease: "back.out(3)" }, "+=0.6")
        .to(q(".sh-aa"), { color: BRAND_COLORS[i], duration: 0.3 }, "<")
        .to(q(".sh-aa"), { scale: 1.08, duration: 0.15, yoyo: true, repeat: 1 }, "<")
        .to(swatch, { scale: 1, duration: 0.3 });
    });
  });

  // Colour wave through "Scale."
  gsap.to(hero.querySelectorAll(".sh-scale > *"), {
    color: "#F59E0B",
    duration: 0.4,
    stagger: { each: 0.09, repeat: -1, yoyo: true, repeatDelay: 2.2 },
    delay: 3,
  });

  // The gear turns faster as you scroll
  gsap.to(hero.querySelectorAll(".sh-gear"), {
    rotate: 360,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.4 },
  });
}

export default function ServicesHero(props: PageHeroProps) {
  return (
    <HeroShell
      {...props}
      bg="#171C33"
      accent="#6EE7B7"
      glow="rgba(96,125,255,0.26)"
      eyebrow="Services"
      title="We craft digital systems built to convert and scale."
      description="Shopify stores, custom-coded flagships, UI/UX systems, and bold brand identities—built under one roof."
      cta="Explore what we build"
      deal="drop"
      animate={animateServices}
      floating={DEMOS.map((demo, idx) => (
        <HeroFloat key={demo.href} slot={idx as 0 | 1 | 2 | 3}>
          <HeroCard href={demo.href} label={demo.label}>
            <div aria-hidden="true" className="h-full">
              {demo.node}
            </div>
          </HeroCard>
        </HeroFloat>
      ))}
      mobilePreview={<HeroFan items={DEMOS} />}
      headline={
        <>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>We craft</span>
            <span className={heroWordClass}>digital</span>
          </span>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>systems</span>
            <span className={heroWordClass}>built to</span>
          </span>
          <span
            aria-hidden="true"
            className="flex items-center justify-center gap-x-[0.24em]"
          >
            <span className={heroLineClass}>
              <span className={heroWordClass}>convert &</span>
            </span>
            <span className="relative inline-block">
              <span className={heroLineClass}>
                <span className={`${heroWordClass} sh-scale text-[#6EE7B7]`}>
                  scale.
                </span>
              </span>
              <span className="hero-underline absolute right-0 -bottom-1.5 left-0 h-[3px] rounded-full bg-[#6EE7B7]/85" />
              <span className="hero-pop absolute top-[0.1em] -right-[1.1em] hidden h-[0.85em] w-[0.85em] sm:block">
                <span className="sh-gear block h-full w-full">
                  <motion.span
                    whileHover={{ scale: 1.35 }}
                    transition={{ type: "spring", stiffness: 320, damping: 12 }}
                    className="block h-full w-full"
                  >
                    <svg viewBox="0 0 120 120" className="hero-spin h-full w-full">
                      {[0, 45, 90, 135].map((angle) => (
                        <rect
                          key={angle}
                          x="49"
                          y="4"
                          width="22"
                          height="112"
                          rx="5"
                          fill="#F59E0B"
                          transform={`rotate(${angle} 60 60)`}
                        />
                      ))}
                      <circle cx="60" cy="60" r="41" fill="#F59E0B" />
                      <circle cx="60" cy="60" r="17" fill="#171C33" />
                    </svg>
                  </motion.span>
                </span>
              </span>
            </span>
          </span>
        </>
      }
    />
  );
}
