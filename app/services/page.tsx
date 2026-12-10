"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";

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

interface CoreService {
  num: string;
  title: string;
  capabilities: string[];
}

const CORE_SERVICES: CoreService[] = [
  {
    num: "01",
    title: "Branding",
    capabilities: [
      "Brand Strategy,",
      "Visual Identity,",
      "Logo Systems,",
      "Art Direction",
    ],
  },
  {
    num: "02",
    title: "UX Design",
    capabilities: [
      "Prototyping,",
      "Accessibility,",
      "Interface Design,",
      "Design Systems",
    ],
  },
  {
    num: "03",
    title: "Digital Builds",
    capabilities: [
      "Website Development,",
      "Mobile Apps,",
      "CMS Setup,",
      "Security",
    ],
  },
  {
    num: "04",
    title: "Motion & 3D",
    capabilities: [
      "Scroll Choreography,",
      "Interactive WebGL,",
      "3D Product Stages,",
      "Micro-Interactions",
    ],
  },
  {
    num: "05",
    title: "AI & Systems",
    capabilities: [
      "AI Workflows,",
      "Smart Interfaces,",
      "Custom Tooling,",
      "Automation",
    ],
  },
  {
    num: "06",
    title: "Growth & Launch",
    capabilities: [
      "Launch Campaigns,",
      "Conversion Audits,",
      "Performance Tuning,",
      "Ongoing Support",
    ],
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
  const whiteSheetRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);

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
    const onScroll = () => {
      if (!whiteSheetRef.current) return;
      const rect = whiteSheetRef.current.getBoundingClientRect();
      setIsLightBg(rect.top <= 88);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      {/* Static Sticky Hero Banner */}
      <section className="sticky top-0 z-0 flex h-[52vh] min-h-[360px] w-full items-center justify-center overflow-hidden bg-slate-950 sm:h-[58vh] lg:h-[62vh]">
        <Image
          src="/pexels-marek-piwnicki-3907296-13327776.jpg"
          alt="DesignnCode Studio Services Hero"
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-center select-none"
        />
        <div className="hero-noise pointer-events-none absolute inset-0 z-[1]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-slate-950/20"
        />

        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <p className="font-caveat mb-1 text-2xl font-medium tracking-tight text-white/95 sm:text-3xl">
            Our
          </p>
          <h1 className="text-[clamp(3.25rem,8.5vw,5.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[#D8E66B] uppercase select-none">
            <BlurText
              as="span"
              text="SERVICES"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={60}
              stepDuration={0.35}
              blur={10}
              distance={40}
              className="justify-center"
            />
          </h1>
        </div>
      </section>

      {/* Rounded White Sheet & 4-Card Service Highlights */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 -mt-8 rounded-t-[28px] bg-white px-4 pt-12 pb-20 shadow-[0_-20px_50px_rgba(15,23,42,0.12)] sm:-mt-10 sm:rounded-t-[36px] sm:px-6 sm:pt-16 sm:pb-24 lg:px-10 lg:pb-28"
      >
        <div className="mx-auto w-full max-w-[1320px]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICE_HIGHLIGHTS.map((item) => (
              <Link
                key={item.id}
                href="/contact"
                className="group flex min-h-[340px] flex-col justify-between rounded-[32px] bg-[#E5E9EE] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-[#DCE2E8] sm:min-h-[390px] sm:p-8"
              >
                <div className="flex items-center gap-2 text-xs font-medium tracking-[-0.01em] text-slate-900">
                  <span aria-hidden="true">—</span>
                  <span>{item.eyebrow}</span>
                </div>

                <div className="mt-16">
                  <h2 className="text-[clamp(1.75rem,2.3vw,2.2rem)] leading-[1.08] font-medium tracking-[-0.03em] text-slate-950">
                    <span className="block">{item.titleTop}</span>
                    <span className="block">{item.titleBottom}</span>
                  </h2>

                  <p className="mt-3.5 text-[13px] leading-[1.5] text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {/* Left-Aligned Heading + 3x2 Services Grid */}
          <div className="mt-20 sm:mt-24 lg:mt-28">
            <div className="max-w-xl text-left">
              <h2 className="text-[clamp(2rem,4vw,3.15rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="What we craft."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={80}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                />
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Six core disciplines engineered to take your brand from first
                spark to unforgettable digital flagship.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16">
              {CORE_SERVICES.map((service) => (
                <Link
                  key={service.num}
                  href="/contact"
                  className="group flex min-h-[260px] flex-col justify-between border-l border-slate-200 pl-6 transition-colors duration-300 hover:border-slate-950 sm:min-h-[310px] sm:pl-8"
                >
                  <div>
                    <span className="block text-xs font-medium tracking-wider text-slate-900">
                      {service.num}
                    </span>
                    <h3 className="mt-10 text-[clamp(1.75rem,2.5vw,2.3rem)] leading-[1.08] font-medium tracking-[-0.03em] text-slate-950 transition-colors duration-200 group-hover:text-[#DC4A20]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-12 text-[13px] leading-[1.6] text-slate-500 sm:text-sm">
                    {service.capabilities.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Centered Heading + 4:3 Projects Carousel */}
          <div className="mt-24 sm:mt-28 lg:mt-32">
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
