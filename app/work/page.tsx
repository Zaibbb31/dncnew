"use client";

<<<<<<< HEAD
import { useRef, useState } from "react";
=======
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WorkHero from "../components/WorkHero";
import { PROJECTS_DATA } from "../lib/projects";
import {
  fetchPublishedProjects,
  type FullProjectDetail,
} from "../lib/projects-service";

<<<<<<< HEAD
const WORK_GRID_PROJECTS = PROJECTS_DATA;

export default function WorkPage() {
  const gridRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
=======
const WorkMascot = dynamic(() => import("../components/WorkMascot"), {
  ssr: false,
});

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function smootherstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export default function WorkPage() {
  const [projects, setProjects] = useState<FullProjectDetail[]>(PROJECTS_DATA);
  const heroWrapRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    fetchPublishedProjects().then((live) => {
      if (active && live.length > 0) setProjects(live);
    });
    return () => {
      active = false;
    };
  }, []);

  const upperRingProjects = projects.slice(0, 4);
  const lowerRingProjects =
    projects.length > 4 ? projects.slice(4, 8) : projects.slice(0, 4);
  const heroScrollRef = useRef(0);
  const ringsLayerRef = useRef<HTMLDivElement>(null);
  const titleLayerRef = useRef<HTMLDivElement>(null);
  const upperRingRef = useRef<HTMLDivElement>(null);
  const lowerRingRef = useRef<HTMLDivElement>(null);

  // Continuous 3D orbital rotation for hero rings (zero React re-renders)
  useEffect(() => {
    let angle = 0;
    let last = performance.now();
    let spinRaf = 0;
    let scrollRaf = 0;
    let vh = window.innerHeight || 800;

    const applyScrollTransforms = () => {
      if (heroWrapRef.current) {
        const rect = heroWrapRef.current.getBoundingClientRect();
        const scrollable = Math.max(1, vh * 0.65);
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
          titleLayerRef.current.style.transform = `translateZ(0px) rotateX(6deg) scale(${1 - (1 - titleFade) * 0.08})`;
        }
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
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

<<<<<<< HEAD
      <WorkHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          gridRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />
=======
      {/* 3D Revolving Projects Hero Section (spins & fans out into grid on scroll) */}
      <section ref={heroWrapRef} className="relative mb-[15px] h-screen w-full bg-white">
        <div
          ref={ringsLayerRef}
          className="sticky top-0 flex h-full w-full items-center justify-center overflow-hidden bg-white pt-16 will-change-opacity"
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
                {upperRingProjects.map((item, idx) => {
                  const deg = (idx * 360) / Math.max(1, upperRingProjects.length);
                  return (
                    <div
                      key={item.slug}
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
                        className="object-cover object-center"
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
                {lowerRingProjects.map((item, idx) => {
                  const deg = (idx * 360) / Math.max(1, lowerRingProjects.length);
                  return (
                    <div
                      key={item.slug}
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
                        className="object-cover object-center"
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
              {/* Centered Interactive 3D Mascot at Orbit Origin (z = 0) so front cards pass in front and back cards pass behind */}
              <div
                ref={titleLayerRef}
                style={{ transform: "translateZ(0px) rotateX(6deg)" }}
                className="pointer-events-auto relative flex items-center justify-center will-change-[transform,opacity]"
              >
                <WorkMascot />
              </div>
            </div>
          </div>
        </div>
      </section>
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)

      {/* Static 2-Column Staggered Projects Grid */}
      <section
        ref={gridRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[80px] pb-12 sm:px-6 sm:pt-[95px] sm:pb-14 lg:px-10 lg:pt-[115px]"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
            {projects.map((project, idx) => (
              <article
                key={project.slug}
                className={idx % 2 === 1 ? "md:mt-10 lg:mt-12" : ""}
              >
                <div className="group">
                  <Link href={`/work/${project.slug}`} className="block">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-[6px] border-[#141619] bg-[#141619] shadow-[0_24px_60px_rgba(15,23,42,0.12)] sm:border-[8px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-[#DC4A20] sm:text-2xl">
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
                  </Link>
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
