"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import ServicesHero from "../components/ServicesHero";
import { type ServiceDetail, SERVICES_DATA } from "../lib/services";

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

function ServiceCard({ service, idx }: { service: ServiceDetail; idx: number }) {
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
      className={`rounded-2xl border p-5 shadow-[0_16px_40px_rgba(15,23,42,0.16)] ${theme.card}`}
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
}

export default function ServicesPage() {
  const whiteSheetRef = useRef<HTMLElement>(null);
  const lastPointerType = useRef("mouse");
  const spotlightRef = useRef<HTMLDivElement>(null);
  const serviceCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [activeServiceIdx, setActiveServiceIdx] = useState<number | null>(null);

  // Opens a service card and, on desktop, places it right beside the service name.
  const showService = (idx: number, link: HTMLElement) => {
    const area = spotlightRef.current;
    const card = serviceCardRefs.current[idx];
    if (area && card) {
      const areaRect = area.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const gap = 18;
      const edge = 14;
      const maxLeft = areaRect.width - card.offsetWidth - edge;
      const maxTop = areaRect.height - card.offsetHeight - edge;
      const left =
        idx % 2 === 0
          ? linkRect.left - areaRect.left - card.offsetWidth - gap
          : linkRect.right - areaRect.left + gap;
      const top =
        linkRect.top -
        areaRect.top +
        linkRect.height / 2 -
        card.offsetHeight / 2;
      card.style.left = `${Math.max(edge, Math.min(maxLeft, left))}px`;
      card.style.top = `${Math.max(edge, Math.min(maxTop, top))}px`;
    }
    setActiveServiceIdx(idx);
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

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      <ServicesHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          whiteSheetRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* 4-Card Service Highlights */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[80px] pb-10 sm:px-6 sm:pt-[95px] sm:pb-12 lg:px-10 lg:pt-[105px]"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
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

      {/* Services Spotlight: hover (or tap / focus) a service to pop up its card */}
      <section className="relative mt-[15px] mb-[15px] w-full bg-white">
        <div
          ref={spotlightRef}
          className="relative flex h-screen min-h-[760px] w-full md:min-h-[600px] flex-col items-center justify-between overflow-hidden bg-white px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12"
        >
          {/* Top Eyebrow */}
          <p className="relative z-10 text-[11px] font-medium tracking-[0.14em] text-slate-600 uppercase">
            (SERVICES WE OFFER)
          </p>

          {/* Center Stacked Giant Service Titles */}
          <div
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveServiceIdx(null);
            }}
            className="relative z-10 mt-8 mb-auto flex w-full max-w-5xl flex-col items-center justify-center text-center md:my-0"
          >
            {SERVICES_DATA.map((service, idx) => (
              <Fragment key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse")
                    showService(idx, e.currentTarget);
                }}
                onPointerDown={(e) => {
                  lastPointerType.current = e.pointerType;
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible"))
                    showService(idx, e.currentTarget);
                }}
                onBlur={() => setActiveServiceIdx(null)}
                onKeyDown={() => {
                  lastPointerType.current = "keyboard";
                }}
                onClick={(e) => {
                  // Touch has no hover: first tap opens the card, second follows the link.
                  if (
                    lastPointerType.current === "touch" &&
                    activeServiceIdx !== idx
                  ) {
                    e.preventDefault();
                    showService(idx, e.currentTarget);
                  }
                }}
                className={`py-0.5 text-[clamp(1.85rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.04em] text-slate-950 uppercase transition-opacity duration-300 sm:py-1 ${
                  activeServiceIdx === null || activeServiceIdx === idx
                    ? "opacity-100"
                    : "opacity-20"
                }`}
              >
                {service.title}
              </Link>
              {/* Mobile: card opens directly under its service name */}
              <motion.div
                aria-hidden={activeServiceIdx !== idx}
                initial={false}
                animate={
                  activeServiceIdx === idx
                    ? { height: "auto", opacity: 1 }
                    : { height: 0, opacity: 0 }
                }
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-full overflow-hidden md:hidden"
              >
                <div className="mx-auto w-[290px] max-w-full py-3 text-left">
                  <ServiceCard service={service} idx={idx} />
                </div>
              </motion.div>
              </Fragment>
            ))}
          </div>

          {/* Desktop: card pops up beside its service name (placed by showService) */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
            {SERVICES_DATA.map((service, idx) => (
              <div
                key={`card-${service.slug}`}
                ref={(el) => {
                  serviceCardRefs.current[idx] = el;
                }}
                className="absolute w-[265px] min-[1600px]:w-[320px]"
              >
                <motion.div
                  aria-hidden={activeServiceIdx !== idx}
                  initial={false}
                  animate={
                    activeServiceIdx === idx
                      ? { opacity: 1, x: 0, scale: 1, rotate: idx % 2 === 0 ? -2 : 2 }
                      : { opacity: 0, x: idx % 2 === 0 ? 40 : -40, scale: 0.85, rotate: 0 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 24,
                    opacity: { duration: 0.18 },
                  }}
                >
                  <ServiceCard service={service} idx={idx} />
                </motion.div>
              </div>
            ))}
          </div>

          {/* Bottom Centered Uppercase Description */}
          <p className="relative z-10 min-h-10 max-w-xl text-center text-[11px] leading-relaxed font-medium tracking-[0.04em] text-slate-700 uppercase sm:text-xs">
            {activeServiceIdx === null
              ? "Hover or tap a service to see what's included"
              : SERVICES_DATA[activeServiceIdx].tagline}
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
