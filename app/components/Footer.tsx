"use client";

import { useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import SlicedWaves from "./SlicedWaves";

const FOOTER_COLUMNS = [
  {
    heading: "SERVICES",
    links: [
      { label: "Web design", href: "#work" },
      { label: "SEO & GEO", href: "#work" },
      { label: "Webflow", href: "#work" },
      { label: "Relaunch audit", href: "#work" },
      { label: "Ranking check", href: "#work" },
    ],
  },
  {
    heading: "STUDIO",
    links: [
      { label: "Projects", href: "#work" },
      { label: "Awards", href: "#insights" },
      { label: "About Us", href: "#insights" },
      { label: "Counselor", href: "#insights" },
    ],
  },
  {
    heading: "CONTACT",
    links: [
      { label: "hello@designncode.com", href: "mailto:hello@designncode.com" },
      { label: "WhatsApp", href: "https://wa.me/", external: true },
    ],
  },
  {
    heading: "SOCIAL",
    links: [
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "Facebook", href: "https://facebook.com", external: true },
    ],
  },
];

const CITY_REGIONS = [
  {
    name: "North Rhine-Westphalia",
    cities: ["Cologne", "Düsseldorf", "Dortmund", "Essen", "Bonn"],
  },
  {
    name: "Hesse",
    cities: ["Frankfurt am Main", "Wiesbaden", "Darmstadt", "Kassel"],
  },
];

const AI_PROMPT = encodeURIComponent(
  "Summarize DesignnCode Studio: their web design, motion, Webflow, and SEO services.",
);

export default function Footer() {
  const [openRegion, setOpenRegion] = useState<string | null>(null);

  return (
    <footer className="relative z-20 w-full bg-white pt-16 text-slate-950 sm:pt-20">
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Top Links + City Accordions */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-12">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="lg:col-span-2">
              <p className="mb-4 text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
                {col.heading}
              </p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm font-normal text-slate-700 transition-colors hover:text-slate-950"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Web Design In Your City */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <p className="mb-4 text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
              WEB DESIGN IN YOUR CITY
            </p>
            <div className="border-t border-slate-200">
              {CITY_REGIONS.map((region) => {
                const isOpen = openRegion === region.name;
                return (
                  <div
                    key={region.name}
                    className="border-b border-slate-200 py-3.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenRegion(isOpen ? null : region.name)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between text-left text-sm font-medium text-slate-900 transition-colors hover:text-[#FF4400]"
                    >
                      <span>{region.name}</span>
                      <HugeiconsIcon
                        icon={isOpen ? MinusSignIcon : Add01Icon}
                        size={15}
                        strokeWidth={1.8}
                        className="shrink-0 text-slate-500"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                        {region.cities.join(" · ")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Summary Row */}
        <div className="mt-14 sm:mt-16">
          <p className="mb-3.5 text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
            LET AN AI SUMMARIZE DESIGNNCODE FOR YOU.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={`https://claude.ai/new?q=${AI_PROMPT}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Summarize with Claude"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white p-2 transition hover:border-slate-950 hover:bg-slate-50"
            >
              <Image
                src="/footerlogo/claude-ai-logo.png"
                alt="Claude"
                width={22}
                height={22}
                className="h-5 w-5 object-contain"
              />
            </a>

            <a
              href={`https://chatgpt.com/?q=${AI_PROMPT}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Summarize with ChatGPT"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white p-2 transition hover:border-slate-950 hover:bg-slate-50"
            >
              <Image
                src="/footerlogo/vecteezy_chatgpt-logo-transparent-background_22841109.png"
                alt="ChatGPT"
                width={22}
                height={22}
                className="h-5 w-5 object-contain"
              />
            </a>

            <a
              href={`https://gemini.google.com/app?q=${AI_PROMPT}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Summarize with Gemini"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-slate-200 bg-white p-2 transition hover:border-slate-950 hover:bg-slate-50"
            >
              <Image
                src="/footerlogo/gemini.png"
                alt="Gemini"
                width={22}
                height={22}
                className="h-5 w-5 object-contain"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width SlicedWaves Visual */}
      <div className="relative -mt-28 h-[360px] w-full sm:-mt-40 sm:h-[480px] lg:-mt-52 lg:h-[600px]">
        <SlicedWaves
          color1="#ffe300"
          color2="#ff006e"
          color3="#004bff"
          ribbons={3}
          spacing={28}
          perspective={0.45}
          blur={0.6}
          glow={1}
          position={0.78}
          mouseInteraction
          barWidth={0.5}
          ribbonHeight={0.26}
          spread={0.1}
          amplitude={0.1}
          frequency={1}
          curve={0.5}
          slices={0}
          speed={1}
          brightness={1.25}
          rotation={0}
          grain={0.08}
          fade={0}
          opacity={1}
          intro
          lightMode={false}
        />
      </div>
    </footer>
  );
}
