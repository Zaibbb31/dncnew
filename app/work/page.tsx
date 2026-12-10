"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import Footer from "../components/Footer";

interface OrbitProject {
  id: string;
  title: string;
  tag: string;
  image: string;
  imageClassName?: string;
}

interface GridProject {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageClassName?: string;
  orbitOffset: number;
  orbitRadius: number;
  fromScale: number;
  fromRotate: number;
}

const UPPER_RING_PROJECTS: OrbitProject[] = [
  {
    id: "u1",
    title: "PERITON FILM",
    tag: "CINEMATIC WEB",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "u2",
    title: "KOVE STUDIOS",
    tag: "3D MOTION",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "u3",
    title: "ATELIER NORD",
    tag: "DIGITAL FLAGSHIP",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
  },
  {
    id: "u4",
    title: "VOLTA TECH",
    tag: "DESIGN SYSTEM",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
  },
  {
    id: "u5",
    title: "KAUTETZKY",
    tag: "B2B GROWTH",
    image: "/herobg.jpg",
    imageClassName: "object-bottom",
  },
  {
    id: "u6",
    title: "SOLARIS LAB",
    tag: "INTERACTIVE",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-bottom",
  },
  {
    id: "u7",
    title: "MONO STUDIO",
    tag: "BRANDING",
    image: "/hero.jpg",
    imageClassName: "object-bottom brightness-95",
  },
];

const LOWER_RING_PROJECTS: OrbitProject[] = [
  {
    id: "l1",
    title: "LUMEN AI",
    tag: "PRODUCT LAUNCH",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "l2",
    title: "VELOCE",
    tag: "MOTION SYSTEM",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
  },
  {
    id: "l3",
    title: "AURA AUDIO",
    tag: "WEBGL STAGE",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "l4",
    title: "NORTHSTAR",
    tag: "REBRAND",
    image: "/herobg.jpg",
    imageClassName: "object-top",
  },
  {
    id: "l5",
    title: "KINETIC",
    tag: "EXPERIENCE",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-top",
  },
  {
    id: "l6",
    title: "VERVE",
    tag: "COMMERCE",
    image: "/hero.jpg",
    imageClassName: "object-top",
  },
  {
    id: "l7",
    title: "OBSIDIAN",
    tag: "EDITORIAL",
    image: "/herobg.jpg",
    imageClassName: "object-bottom",
  },
];

const WORK_GRID_PROJECTS: GridProject[] = [
  {
    id: "periton-film",
    title: "Periton Film",
    description:
      "A golden 3D peryton opens the page, and the strategy meeting can be booked with a click in the calendar.",
    tags: ["WEB DESIGN", "DEVELOPMENT", "SEO & GEO"],
    image: "/hero.jpg",
    imageClassName: "object-center",
    orbitOffset: 190,
    orbitRadius: 270,
    fromScale: 0.25,
    fromRotate: -18,
  },
  {
    id: "kove-studios",
    title: "Kove Studios",
    description:
      "The team updates launch drops and motion reels themselves in seconds; interactive booking lives right on the first screen.",
    tags: ["BRANDING", "MOTION", "NEXT.JS"],
    image: "/herobg.jpg",
    imageClassName: "object-center",
    orbitOffset: 310,
    orbitRadius: 290,
    fromScale: 0.28,
    fromRotate: 20,
  },
  {
    id: "atelier-nord",
    title: "Atelier Nord",
    description:
      "Tactile editorial storytelling paired with seamless product discovery that turned first-time visitors into loyal collectors.",
    tags: ["WEB DESIGN", "DESIGN SYSTEM", "COMMERCE"],
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
    orbitOffset: 145,
    orbitRadius: 280,
    fromScale: 0.26,
    fromRotate: -16,
  },
  {
    id: "volta-clean-tech",
    title: "Volta Clean Tech",
    description:
      "Helped close their Series A with a crystal-clear digital flagship built to explain complex energy systems in human terms.",
    tags: ["STRATEGY", "WEB DESIGN", "DEVELOPMENT"],
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
    orbitOffset: 45,
    orbitRadius: 275,
    fromScale: 0.24,
    fromRotate: 18,
  },
  {
    id: "kautetzky-forwarding",
    title: "Kautetzky Forwarding",
    description:
      "Rebuilt their global freight presence from scratch—generating 3.4× qualified B2B inquiries inside 90 days.",
    tags: ["WEB DESIGN", "SEO & GEO", "CONVERSION"],
    image: "/herobg.jpg",
    imageClassName: "object-bottom",
    orbitOffset: 235,
    orbitRadius: 285,
    fromScale: 0.26,
    fromRotate: -20,
  },
  {
    id: "solaris-lab",
    title: "Solaris Lab",
    description:
      "Real-time WebGL shaders and purposeful micro-interactions engineered to make deep-tech research feel effortless.",
    tags: ["CREATIVE DEV", "WEBGL", "UI/UX"],
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-bottom",
    orbitOffset: 25,
    orbitRadius: 295,
    fromScale: 0.25,
    fromRotate: 22,
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smootherstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export default function WorkPage() {
  const heroWrapRef = useRef<HTMLElement>(null);
  const heroScrollRef = useRef(0);
  const ringsLayerRef = useRef<HTMLDivElement>(null);
  const titleLayerRef = useRef<HTMLDivElement>(null);
  const upperRingRef = useRef<HTMLDivElement>(null);
  const lowerRingRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const cardInnerRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Continuous 3D orbital rotation + direct DOM scroll-driven spiral burst (zero React re-renders)
  useEffect(() => {
    let angle = 0;
    let last = performance.now();
    let spinRaf = 0;
    let scrollRaf = 0;
    let vw = window.innerWidth || 1280;
    let vh = window.innerHeight || 800;

    const applyScrollTransforms = () => {
      if (heroWrapRef.current) {
        const rect = heroWrapRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - vh);
        const p = clamp(-rect.top / scrollable, 0, 1);
        heroScrollRef.current = p;

        const titleFade = 1 - smootherstep(clamp(p / 0.45, 0, 1));
        const ringsFade = 1 - smootherstep(clamp((p - 0.25) / 0.6, 0, 1));

        if (ringsLayerRef.current) {
          ringsLayerRef.current.style.opacity = String(ringsFade);
          ringsLayerRef.current.style.pointerEvents =
            ringsFade > 0.15 ? "auto" : "none";
        }
        if (titleLayerRef.current) {
          titleLayerRef.current.style.opacity = String(titleFade);
          titleLayerRef.current.style.transform = `scale(${1 - (1 - titleFade) * 0.08})`;
        }
      }

      const startY = vh * 1.32;
      const endY = vh * 0.48;
      const span = Math.max(1, startY - endY);

      for (let idx = 0; idx < WORK_GRID_PROJECTS.length; idx++) {
        const el = cardRefs.current[idx];
        const inner = cardInnerRefs.current[idx];
        if (!el || !inner) continue;

        const rect = el.getBoundingClientRect();
        const raw = clamp((startY - rect.top) / span, 0, 1);
        const p = smootherstep(raw);

        if (p >= 0.999) {
          inner.style.transform = "translate3d(0px, 0px, 0) scale(1) rotate(0deg)";
          inner.style.opacity = "1";
          continue;
        }

        const project = WORK_GRID_PROJECTS[idx];
        const orbitRad =
          ((project.orbitOffset + (1 - p) * 320) * Math.PI) / 180;
        const orbitScale = project.orbitRadius / 280;
        const rx = (1 - p) * vw * 0.48 * orbitScale;
        const ry = (1 - p) * vh * 0.46 * orbitScale;
        const tx = Math.cos(orbitRad) * rx;
        const ty = Math.sin(orbitRad) * ry;
        const sc = 1 + project.fromScale * (1 - p);
        const rot = project.fromRotate * (1 - p);

        inner.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc}) rotate(${rot}deg)`;
        inner.style.opacity = String(p);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (heroScrollRef.current < 0.96) {
        angle = (angle + dt * 14) % 360;
        const s = smootherstep(heroScrollRef.current);
        const spinBoost = s * 260;
        const ringScale = 1 + s * 0.48;

        if (upperRingRef.current) {
          upperRingRef.current.style.transform = `translate3d(0, ${-120 - s * 70}px, 0) rotateY(${angle + spinBoost}deg) scale(${ringScale})`;
        }
        if (lowerRingRef.current) {
          lowerRingRef.current.style.transform = `translate3d(0, ${90 + s * 70}px, 0) rotateY(${-angle * 0.85 + 24 - spinBoost}deg) scale(${ringScale})`;
        }
      }

      spinRaf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        applyScrollTransforms();
      });
    };

    const onResize = () => {
      vw = window.innerWidth || 1280;
      vh = window.innerHeight || 800;
      applyScrollTransforms();
    };

    applyScrollTransforms();
    spinRaf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(spinRaf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      {/* 3D Revolving Projects Hero Section (spins & fans out into grid on scroll) */}
      <section ref={heroWrapRef} className="relative mb-[15px] h-[155vh] w-full bg-white">
        <div
          ref={ringsLayerRef}
          className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-white pt-20 will-change-opacity"
        >
          {/* 3D Perspective Stage */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ perspective: "1350px" }}
          >
            <div
              className="relative flex h-full w-full items-center justify-center"
              style={{
                transformStyle: "preserve-3d",
                transform: "rotateX(-6deg)",
              }}
            >
              {/* Upper 3D Orbiting Ring */}
              <div
                ref={upperRingRef}
                className="absolute flex items-center justify-center will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "translate3d(0, -120px, 0) rotateY(0deg)",
                }}
              >
                {UPPER_RING_PROJECTS.map((item, idx) => {
                  const deg = (idx * 360) / UPPER_RING_PROJECTS.length;
                  return (
                    <div
                      key={item.id}
                      className="absolute h-[96px] w-[150px] overflow-hidden rounded-xl border-[4px] border-[#141619] bg-[#141619] shadow-[0_20px_45px_rgba(15,23,42,0.14)] sm:h-[112px] sm:w-[176px] lg:h-[126px] lg:w-[200px]"
                      style={{
                        transform: `rotateY(${deg}deg) translateZ(clamp(250px, 34vw, 490px))`,
                        backfaceVisibility: "visible",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="220px"
                        className={`object-cover ${item.imageClassName ?? "object-center"}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-end p-2.5">
                        <span className="text-[8px] font-semibold tracking-[0.12em] text-white/70 uppercase">
                          {item.tag}
                        </span>
                        <p className="text-[11px] font-semibold tracking-tight text-white uppercase sm:text-xs">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Lower 3D Orbiting Ring */}
              <div
                ref={lowerRingRef}
                className="absolute flex items-center justify-center will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "translate3d(0, 90px, 0) rotateY(24deg)",
                }}
              >
                {LOWER_RING_PROJECTS.map((item, idx) => {
                  const deg = (idx * 360) / LOWER_RING_PROJECTS.length;
                  return (
                    <div
                      key={item.id}
                      className="absolute h-[96px] w-[150px] overflow-hidden rounded-xl border-[4px] border-[#141619] bg-[#141619] shadow-[0_20px_45px_rgba(15,23,42,0.14)] sm:h-[112px] sm:w-[176px] lg:h-[126px] lg:w-[200px]"
                      style={{
                        transform: `rotateY(${deg}deg) translateZ(clamp(250px, 34vw, 490px))`,
                        backfaceVisibility: "visible",
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="220px"
                        className={`object-cover ${item.imageClassName ?? "object-center"}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent"
                      />
                      <div className="relative z-10 flex h-full flex-col justify-end p-2.5">
                        <span className="text-[8px] font-semibold tracking-[0.12em] text-white/70 uppercase">
                          {item.tag}
                        </span>
                        <p className="text-[11px] font-semibold tracking-tight text-white uppercase sm:text-xs">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Centered Bold Headline */}
          <div
            ref={titleLayerRef}
            className="relative z-20 mx-auto max-w-4xl px-4 text-center will-change-[transform,opacity]"
          >
            <h1 className="text-[clamp(2.35rem,6.4vw,5.4rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-slate-950 uppercase drop-shadow-[0_4px_24px_rgba(255,255,255,0.9)]">
              <BlurText
                as="span"
                text="OVER 100 PROJECTS"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={90}
                stepDuration={0.35}
                blur={10}
                distance={40}
                className="justify-center"
              />
              <BlurText
                as="span"
                text="BLOWN AWAY."
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={160}
                stepDuration={0.35}
                blur={10}
                distance={40}
                className="justify-center"
              />
            </h1>
          </div>
        </div>
      </section>

      {/* Revolving Spiral 2-Column Staggered Projects Grid */}
      <section className="relative z-20 -mt-[36vh] mb-[15px] overflow-x-clip bg-transparent px-4 pt-10 pb-12 sm:px-6 sm:pb-14 lg:px-10">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
            {WORK_GRID_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={idx % 2 === 1 ? "md:mt-20 lg:mt-24" : ""}
              >
                <div
                  ref={(el) => {
                    cardInnerRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0 }}
                  className="group will-change-[transform,opacity]"
                >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-[6px] border-[#141619] bg-[#141619] shadow-[0_24px_60px_rgba(15,23,42,0.12)] sm:border-[8px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${project.imageClassName ?? "object-center"}`}
                      />
                    </div>

                    <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
                      {project.title}
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center border border-slate-300 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-slate-700 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
