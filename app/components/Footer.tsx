"use client";

import Link from "next/link";
import BlurText from "./BlurText";

const HELPFUL_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "#insights" },
  { label: "Blog", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Youtube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Tiktok", href: "https://tiktok.com" },
];

export default function Footer() {
  return (
    <footer className="relative z-20 mt-[15px] w-full overflow-hidden bg-[#111214] text-white">
      {/* Subtle Dotted Swirl Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px), radial-gradient(circle at 52% 44%, rgba(255,255,255,0.08) 0%, transparent 62%)",
          backgroundSize: "10px 10px, 100% 100%",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-14 pb-8 sm:px-8 sm:pt-16 lg:px-12 lg:pt-18 lg:pb-10">
        {/* Main Split Row */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-start">
          {/* Left: Giant Stacked Brand Wordmark */}
          <h2 className="text-[clamp(3.75rem,12.5vw,10.75rem)] leading-[0.87] font-semibold tracking-[-0.045em] text-white uppercase select-none">
            <BlurText
              as="span"
              text="DESIGNN"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={55}
              stepDuration={0.35}
              blur={10}
              distance={40}
            />
            <BlurText
              as="span"
              text="CODE"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="view"
              delay={65}
              stepDuration={0.35}
              blur={10}
              distance={40}
            />
            <span className="flex items-start">
              <BlurText
                as="span"
                text="STUDIO"
                effect="blur"
                animateBy="letters"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={75}
                stepDuration={0.35}
                blur={10}
                distance={40}
              />
              <sup className="mt-[0.14em] ml-1.5 text-[0.38em] leading-none font-semibold tracking-tight">
                TM
              </sup>
            </span>
          </h2>

          {/* Right: Cream Info Card with Blue Looping Scribble */}
          <div className="relative w-full max-w-[380px] shrink-0 overflow-hidden rounded-2xl bg-[#EFECE4] p-7 text-[#141619] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-9 lg:mt-3 lg:w-[360px]">
            {/* Top-Right Blue Looping Spiral SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 170"
              fill="none"
              className="pointer-events-none -top-2 -right-2 absolute h-40 w-44 text-[#263BBF]"
            >
              <path
                d="M36 -10 C 32 52, 84 96, 126 68 C 156 48, 136 -6, 98 12 C 66 28, 92 104, 152 96 C 186 92, 188 46, 156 44 C 126 42, 132 118, 188 136"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10">
              <div>
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
                  HELPFUL SECTIONS
                </p>
                <ul className="space-y-1.5">
                  {HELPFUL_LINKS.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[15px] font-medium text-slate-900 transition-colors hover:text-[#263BBF]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <p className="mb-3 text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
                  SOCIAL MEDIA
                </p>
                <ul className="space-y-1.5">
                  {SOCIAL_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] font-medium text-slate-900 transition-colors hover:text-[#263BBF]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col gap-3 pt-4 text-xs text-white/45 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>© 2026 DesignnCode Studio. Crafted with obsession &amp; soul.</p>
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white/80"
            >
              Privacy Policy
            </Link>
          </div>
          <a
            href="#top"
            className="w-fit transition-colors hover:text-white/80"
          >
            Back to the sky ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
