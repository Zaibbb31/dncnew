"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  VolumeHighIcon,
  VolumeMute02Icon,
} from "@hugeicons/core-free-icons";
import Navbar from "./components/Navbar";
import BlogsSection from "./components/BlogsSection";
import Footer from "./components/Footer";
import BlurText from "./components/BlurText";

const TOOL_LOGOS = [
  { src: "/tools/1.svg", alt: "Tool 1" },
  { src: "/tools/2.svg", alt: "Tool 2" },
  { src: "/tools/3.svg", alt: "Tool 3" },
  { src: "/tools/4.svg", alt: "Tool 4" },
  { src: "/tools/5.svg", alt: "Tool 5" },
  { src: "/tools/6.svg", alt: "Tool 6" },
  { src: "/tools/7.svg", alt: "Tool 7" },
  { src: "/tools/75.svg", alt: "Tool 75" },
  { src: "/tools/76.svg", alt: "Tool 76" },
  { src: "/tools/78.svg", alt: "Tool 78" },
  { src: "/tools/79.svg", alt: "Tool 79" },
  { src: "/tools/80.svg", alt: "Tool 80" },
  { src: "/tools/81.svg", alt: "Tool 81" },
  { src: "/tools/82.svg", alt: "Tool 82" },
  { src: "/tools/Clip%20path%20group.svg", alt: "Razorpay" },
  { src: "/tools/Group%2040.svg", alt: "Tool Partner" },
];

const RECENT_WORK = [
  {
    id: "designncode",
    client: "DESIGNNCODE STUDIO",
    summary:
      "Full brand overhaul including new visual identity, motion & web...",
    hasVideo: true,
  },
  {
    id: "kove",
    client: "KOVE STUDIOS",
    summary:
      "Campaign identity and motion assets for global digital launch...",
    hasVideo: false,
  },
  {
    id: "atelier",
    client: "ATELIER NORD",
    summary:
      "Design system, interactive product storytelling & storefront...",
    hasVideo: false,
  },
];

const BLOWN_AWAY_PROJECTS = [
  {
    id: "periton",
    title: "Periton Film",
    tags: "WEB DESIGN · WEBFLOW · SEO",
    outcome: "Awwwards Honors and four CSS Design Awards.",
    badge: "BLOWN AWAY.",
    image: "/hero.jpg",
    imagePosition: "object-center",
  },
  {
    id: "kautetzky",
    title: "Kautetzky Forwarding",
    tags: "WEB DESIGN · SEO",
    outcome: "3.4× qualified B2B freight inquiries in 90 days.",
    badge: null,
    image: "/herobg.jpg",
    imagePosition: "object-bottom",
  },
  {
    id: "kove-studio",
    title: "Kove Studios",
    tags: "BRANDING · MOTION · NEXT.JS",
    outcome: "Full global launch platform with real-time 3D reel.",
    badge: null,
    image: "/hero.jpg",
    imagePosition: "object-top",
  },
  {
    id: "volta-energy",
    title: "Volta Clean Tech",
    tags: "DESIGN SYSTEM · DEVELOPMENT",
    outcome: "Series A digital flagship built for enterprise conversion.",
    badge: null,
    image: "/herobg.jpg",
    imagePosition: "object-center",
  },
];

interface BentoCardConfig {
  id: string;
  spanClass: string;
  title: string;
  subtitle?: string;
  mediaType: "image" | "video";
  src: string;
  imagePosition?: string;
  darkOverlay?: boolean;
  startAt: number;
  orbitOffset: number;
  orbitRadius: number;
  fromScale: number;
  fromRotate: number;
}

const BENTO_CARDS: BentoCardConfig[] = [
  {
    id: "bento-1",
    spanClass: "col-span-2 md:col-span-4",
    title: "YOUR BRAND, YOUR STORY.",
    subtitle: "DESIGNNCODE",
    mediaType: "image",
    src: "/hero.jpg",
    imagePosition: "object-center",
    darkOverlay: true,
    startAt: 0.71,
    orbitOffset: 190,
    orbitRadius: 270,
    fromScale: 0.25,
    fromRotate: -18,
  },
  {
    id: "bento-2",
    spanClass: "col-span-1 md:col-span-2",
    title: "CLOUD OPS",
    mediaType: "image",
    src: "/herobg.jpg",
    imagePosition: "object-bottom",
    darkOverlay: true,
    startAt: 0.725,
    orbitOffset: 245,
    orbitRadius: 290,
    fromScale: 0.28,
    fromRotate: 22,
  },
  {
    id: "bento-3",
    spanClass: "col-span-2 md:col-span-4",
    title: "HIGH-END VISUALS WITHOUT A PHOTOSHOOT.",
    subtitle: "STUDIO REEL",
    mediaType: "image",
    src: "/hero.jpg",
    imagePosition: "object-top",
    darkOverlay: true,
    startAt: 0.74,
    orbitOffset: 300,
    orbitRadius: 260,
    fromScale: 0.26,
    fromRotate: -16,
  },
  {
    id: "bento-4",
    spanClass: "col-span-1 md:col-span-2",
    title: "LAUNCH",
    mediaType: "image",
    src: "/herobg.jpg",
    imagePosition: "object-center",
    darkOverlay: false,
    startAt: 0.755,
    orbitOffset: 350,
    orbitRadius: 300,
    fromScale: 0.24,
    fromRotate: 20,
  },
  {
    id: "bento-5",
    spanClass: "col-span-1 md:col-span-2",
    title: "MOTION",
    mediaType: "image",
    src: "/hero.jpg",
    imagePosition: "object-bottom",
    darkOverlay: true,
    startAt: 0.745,
    orbitOffset: 145,
    orbitRadius: 280,
    fromScale: 0.25,
    fromRotate: 18,
  },
  {
    id: "bento-6",
    spanClass: "col-span-2 md:col-span-4",
    title: "DESIGNN CODE",
    subtitle: "WEB PLATFORM",
    mediaType: "image",
    src: "/herobg.jpg",
    imagePosition: "object-center",
    darkOverlay: false,
    startAt: 0.73,
    orbitOffset: 95,
    orbitRadius: 260,
    fromScale: 0.28,
    fromRotate: -20,
  },
  {
    id: "bento-7",
    spanClass: "col-span-2 md:col-span-4",
    title: "MORE THAN DIGITAL",
    subtitle: "FEATURED FILM",
    mediaType: "video",
    src: "/DesignnCode-Ad-20s-1920x1080.mp4",
    darkOverlay: true,
    startAt: 0.76,
    orbitOffset: 45,
    orbitRadius: 275,
    fromScale: 0.26,
    fromRotate: 16,
  },
  {
    id: "bento-8",
    spanClass: "col-span-1 md:col-span-2",
    title: "SYSTEMS",
    mediaType: "image",
    src: "/hero.jpg",
    imagePosition: "object-center",
    darkOverlay: true,
    startAt: 0.775,
    orbitOffset: 10,
    orbitRadius: 295,
    fromScale: 0.24,
    fromRotate: -22,
  },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function smootherstep(t: number) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

interface LayoutMetrics {
  vw: number;
  vh: number;
  navX: number;
  navY: number;
  navW: number;
  maxTrackShift: number;
}

export default function Home() {
  const [activeCard, setActiveCard] = useState(0);
  const [cardsHovered, setCardsHovered] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [videoMuted, setVideoMuted] = useState(true);
  const [metrics, setMetrics] = useState<LayoutMetrics>({
    vw: 1440,
    vh: 900,
    navX: 98,
    navY: 42,
    navW: 148,
    maxTrackShift: 1200,
  });
  const stageRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const showcaseVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    const targets = { hero: 0, about: 0 };
    const current = { hero: 0, about: 0 };

    const readTargets = () => {
      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        targets.hero = clamp(-rect.top / scrollable, 0, 1);
      }

      const aboutEl = aboutRef.current;
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const startY = vh * 0.65;
        const endY = -(aboutEl.offsetHeight - vh);
        targets.about = clamp(
          (startY - aboutRect.top) / Math.max(1, startY - endY),
          0,
          1,
        );
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential damping for silky scroll inertia
      const alpha = 1 - Math.exp(-11 * dt);
      current.hero += (targets.hero - current.hero) * alpha;
      current.about += (targets.about - current.about) * alpha;

      const heroDone = Math.abs(targets.hero - current.hero) < 0.00025;
      const aboutDone = Math.abs(targets.about - current.about) < 0.00025;

      if (heroDone) current.hero = targets.hero;
      if (aboutDone) current.about = targets.about;

      setScrollProgress(current.hero);
      setAboutProgress(current.about);

      if (!heroDone || !aboutDone) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTime = 0;
      }
    };

    const kickLoop = () => {
      readTargets();
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const updateMetrics = () => {
      const logoEl = document.querySelector("[data-navbar-logo]");
      const navRect = logoEl?.getBoundingClientRect();
      const trackEl = horizontalTrackRef.current;
      const trackViewportW =
        trackEl?.parentElement?.clientWidth ?? window.innerWidth;
      const maxTrackShift = trackEl
        ? Math.max(0, trackEl.scrollWidth - trackViewportW)
        : 1200;

      setMetrics({
        vw: window.innerWidth,
        vh: window.innerHeight,
        navX: navRect ? navRect.left + navRect.width / 2 : 98,
        navY: navRect ? navRect.top + navRect.height / 2 : 42,
        navW: navRect ? navRect.width : 148,
        maxTrackShift,
      });
      readTargets();
      current.hero = targets.hero;
      current.about = targets.about;
      setScrollProgress(current.hero);
      setAboutProgress(current.about);
    };

    updateMetrics();
    window.addEventListener("scroll", kickLoop, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("scroll", kickLoop);
      window.removeEventListener("resize", updateMetrics);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const cycleWork = () => {
    setActiveCard((prev) => (prev + 1) % RECENT_WORK.length);
  };

  const toggleAudio = () => {
    const nextMuted = !videoMuted;
    setVideoMuted(nextMuted);
    if (showcaseVideoRef.current) {
      showcaseVideoRef.current.muted = nextMuted;
      if (!nextMuted) {
        showcaseVideoRef.current.play().catch(() => {});
      }
    }
  };

  const orderedCards = RECENT_WORK.map(
    (_, idx) => RECENT_WORK[(activeCard + idx) % RECENT_WORK.length],
  );

  const explode = easeOutCubic(clamp(scrollProgress / 0.54, 0, 1));
  const videoReveal = smootherstep(clamp((scrollProgress - 0.12) / 0.74, 0, 1));
  const heroOpacity = Math.max(0, 1 - explode * 1.35);
  const bgSkyOpacity =
    1 - smootherstep(clamp((scrollProgress - 0.5) / 0.36, 0, 1));

  const inRatio = smootherstep(clamp(aboutProgress / 0.19, 0, 1));
  const exitRatio = smootherstep(clamp((aboutProgress - 0.28) / 0.17, 0, 1));
  const logoTravel = inRatio * (1 - exitRatio);

  const contentIn = smootherstep(clamp((aboutProgress - 0.09) / 0.11, 0, 1));
  const contentOut =
    1 - smootherstep(clamp((aboutProgress - 0.28) / 0.12, 0, 1));
  const aboutContentOpacity = contentIn * contentOut;
  const aboutContentOffsetY = 28 * (1 - contentIn) - 24 * exitRatio;

  const orangeSlideIn = smootherstep(
    clamp((aboutProgress - 0.3) / 0.15, 0, 1),
  );
  const projectTrackShift = smootherstep(
    clamp((aboutProgress - 0.45) / 0.15, 0, 1),
  );
  const orangeFadeOut =
    1 - smootherstep(clamp((aboutProgress - 0.6) / 0.07, 0, 1));

  const bentoTitleIn = smootherstep(
    clamp((aboutProgress - 0.64) / 0.09, 0, 1),
  );
  const bentoCardsActive = smootherstep(
    clamp((aboutProgress - 0.72) / 0.14, 0, 1),
  );
  const bentoTitleOpacity = bentoTitleIn * (1 - bentoCardsActive * 0.91);
  const bentoCtaOpacity = smootherstep(
    clamp((aboutProgress - 0.86) / 0.09, 0, 1),
  );

  const logoInFlight = aboutProgress > 0.005 && aboutProgress < 0.45;
  const isWhiteBg =
    ((bgSkyOpacity < 0.45 || aboutProgress > 0.005) &&
      aboutProgress < 0.41) ||
    aboutProgress >= 0.63;

  const targetLogoWidth = Math.min(metrics.vw * 0.72, 460);
  const startScale = clamp(metrics.navW / Math.max(1, targetLogoWidth), 0.15, 1);

  const punchT = clamp((aboutProgress - 0.15) / 0.06, 0, 1);
  const punchActive = aboutProgress >= 0.15 && aboutProgress <= 0.22 ? 1 : 0;
  const punchScaleBoost =
    punchActive * Math.sin(punchT * Math.PI * 2) * (1 - punchT) * 0.16;

  const impactShakeX =
    punchActive * Math.sin(punchT * Math.PI * 5) * (1 - punchT) * 6;
  const impactShakeY =
    punchActive * Math.cos(punchT * Math.PI * 4) * (1 - punchT) * 4;

  const crackSpread = easeOutCubic(clamp((aboutProgress - 0.16) / 0.05, 0, 1));
  const crackOpacity = crackSpread * contentOut;

  const flightScale =
    (startScale + (1 - startScale) * logoTravel) * (1 + punchScaleBoost);
  const flightDx = (metrics.navX - metrics.vw / 2) * (1 - logoTravel);
  const flightDy = (metrics.navY - metrics.vh / 2) * (1 - logoTravel);

  const logoOrangeProgress = clamp((logoTravel - 0.72) / 0.28, 0, 1);
  const logoWhiteProgress = clamp((aboutProgress - 0.37) / 0.07, 0, 1);

  return (
    <main className="flex flex-1 flex-col bg-white">
      <Navbar isLightBg={isWhiteBg} hideLogo={logoInFlight} />

      {/* Scroll Stage: Hero Explodes Outward from Center -> Video Expands from 0 to max-w-4xl */}
      <section
        ref={stageRef}
        className="relative h-[240vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        {/* Anchor target just below the hero explosion for #work */}
        <div
          id="work"
          aria-hidden="true"
          className="pointer-events-none absolute top-[140vh] left-0 h-px w-px"
        />

        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Background Sky Image + Film Grain (fades off to white when video reaches full size) */}
          <div
            aria-hidden="true"
            style={{ opacity: bgSkyOpacity }}
            className="pointer-events-none absolute inset-0 z-0 bg-sky-500 will-change-[opacity]"
          >
            <Image
              src="/hero.jpg"
              alt="Blue sky with bright clouds"
              fill
              preload
              sizes="100vw"
              className="z-0 object-cover object-center select-none"
            />

            <div className="hero-noise pointer-events-none absolute inset-0 z-[1]" />
          </div>

          {/* Subtle Central Shockwave Ring on Explosion */}
          <div
            aria-hidden="true"
            style={{
              transform: `scale(${0.15 + explode * 2.4})`,
              opacity:
                explode > 0 && explode < 1
                  ? Math.sin(explode * Math.PI) * 0.45
                  : 0,
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-[5] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#DBFF00]/75 bg-[radial-gradient(circle,rgba(219,255,0,0.35)_0%,transparent_70%)] will-change-transform"
          />

          {/* Main Hero Layout (Explodes outward from center) */}
          <div
            style={{
              pointerEvents: explode > 0.25 ? "none" : "auto",
            }}
            className="relative z-10 flex min-h-screen w-full flex-col items-center justify-between pt-28 pb-6 sm:pt-32 lg:justify-center lg:py-10"
          >
            {/* Center Stacked Eyebrow + Headline + Subheadline */}
            <div className="flex flex-col items-center px-4 text-center">
              <p
                style={{
                  transform: `translate3d(0, ${-140 * explode}px, 0) scale(${1 + 0.16 * explode})`,
                  opacity: heroOpacity,
                }}
                className="font-caveat mb-1 text-center text-2xl font-medium tracking-tight text-slate-950/90 will-change-transform sm:text-3xl lg:mb-2"
              >
                We Are
              </p>

              <h1 className="text-[clamp(3.6rem,18vw,6.25rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-[#DBFF00] uppercase select-none lg:text-[clamp(5.25rem,11vw,9.75rem)]">
                <span
                  style={{
                    transform: `translate3d(${-80 * explode}px, ${-170 * explode}px, 0) rotate(${-7 * explode}deg) scale(${1 + 0.25 * explode})`,
                    opacity: heroOpacity,
                  }}
                  className="block will-change-transform"
                >
                  <BlurText
                    as="span"
                    text="DESIGNN"
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={55}
                    stepDuration={0.35}
                    blur={10}
                    distance={40}
                    className="justify-center"
                  />
                </span>
                <span
                  style={{
                    transform: `scale(${1 + 0.65 * explode})`,
                    opacity: Math.max(0, 1 - explode * 1.45),
                  }}
                  className="block will-change-transform"
                >
                  <BlurText
                    as="span"
                    text="CODE"
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={65}
                    stepDuration={0.35}
                    blur={10}
                    distance={40}
                    className="justify-center"
                  />
                </span>
                <span
                  style={{
                    transform: `translate3d(${80 * explode}px, ${170 * explode}px, 0) rotate(${7 * explode}deg) scale(${1 + 0.25 * explode})`,
                    opacity: heroOpacity,
                  }}
                  className="block will-change-transform"
                >
                  <BlurText
                    as="span"
                    text="STUDIO"
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={75}
                    stepDuration={0.35}
                    blur={10}
                    distance={40}
                    className="justify-center"
                  />
                </span>
              </h1>

              <p
                style={{
                  transform: `translate3d(0, ${150 * explode}px, 0) scale(${1 - 0.08 * explode})`,
                  opacity: Math.max(0, 1 - explode * 1.45),
                }}
                className="mt-4 max-w-[290px] text-center text-[15px] leading-snug font-medium tracking-tight text-slate-950/90 will-change-transform sm:max-w-xs lg:mt-5 lg:text-base"
              >
                and we move your business from one day to day one
              </p>
            </div>

            {/* MOBILE: Centered Revolving Tools Ring Arc */}
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(0, ${180 * explode}px, 0) scale(${1 + 0.25 * explode})`,
                opacity: heroOpacity,
              }}
              className="brand-wheel-mask pointer-events-none relative mt-4 h-[195px] w-full max-w-[520px] overflow-hidden will-change-transform lg:hidden"
            >
              <div className="brand-wheel-spin absolute top-[24px] left-1/2 -ml-[280px] h-[560px] w-[560px] rounded-full">
                {TOOL_LOGOS.map((tool, idx) => {
                  const angle = (idx * 360) / TOOL_LOGOS.length;
                  return (
                    <span
                      key={`mobile-tool-${tool.src}`}
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-235px)`,
                      }}
                      className="absolute top-1/2 left-1/2 flex h-9 w-14 items-center justify-center rounded-full bg-white/90 px-2 py-1 shadow-sm ring-1 ring-white/70 backdrop-blur-sm"
                    >
                      <span className="relative block h-full w-full">
                        <Image
                          src={tool.src}
                          alt={tool.alt}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* MOBILE: Centered Recent Work Button + Horizontal Card Strip */}
            <div
              style={{
                transform: `translate3d(0, ${220 * explode}px, 0) scale(${1 + 0.15 * explode})`,
                opacity: heroOpacity,
              }}
              className="mt-2 flex w-full flex-col items-center will-change-transform lg:hidden"
            >
              <button
                type="button"
                onClick={cycleWork}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#141619] px-5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase shadow-md transition hover:bg-black active:scale-[0.98]"
              >
                <span>RECENT WORK</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={13} />
              </button>

              <div className="mt-4 flex w-full gap-3 overflow-x-auto px-5 pb-2">
                {orderedCards.map((item) => (
                  <button
                    key={`mobile-card-${item.id}`}
                    type="button"
                    onClick={cycleWork}
                    className="flex min-w-[82vw] max-w-[330px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl bg-white p-2.5 text-left shadow-[0_10px_28px_rgba(15,23,42,0.14)]"
                  >
                    <span className="relative block aspect-[16/10] w-[112px] shrink-0 overflow-hidden rounded-xl bg-slate-950">
                      {item.hasVideo ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          poster="/herobg.jpg"
                          aria-label="DesignnCode showcase video"
                          className="h-full w-full object-cover"
                        >
                          <source
                            src="/DesignnCode-Ad-20s-1920x1080.mp4"
                            type="video/mp4"
                          />
                        </video>
                      ) : (
                        <Image
                          src="/herobg.jpg"
                          alt={item.client}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                        {item.client}
                      </span>
                      <span className="mt-1 line-clamp-3 block text-xs leading-snug font-medium text-slate-900">
                        {item.summary}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* DESKTOP: Bottom-Left Revolving Tools Ring */}
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(${-190 * explode}px, ${170 * explode}px, 0) scale(${1 + 0.35 * explode})`,
                opacity: heroOpacity,
              }}
              className="pointer-events-none absolute -bottom-[240px] -left-[220px] hidden h-[560px] w-[560px] will-change-transform lg:block"
            >
              <div className="brand-wheel-spin relative h-full w-full rounded-full">
                {TOOL_LOGOS.map((tool, idx) => {
                  const angle = (idx * 360) / TOOL_LOGOS.length;
                  return (
                    <span
                      key={`desktop-tool-${tool.src}`}
                      style={{
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-225px)`,
                      }}
                      className="absolute top-1/2 left-1/2 flex h-11 w-[70px] items-center justify-center rounded-full bg-white/90 px-2.5 py-1.5 shadow-sm ring-1 ring-white/70 backdrop-blur-sm"
                    >
                      <span className="relative block h-full w-full">
                        <Image
                          src={tool.src}
                          alt={tool.alt}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* DESKTOP: Bottom-Right Stacked Recent Work Cards + CTA */}
            <div
              onMouseEnter={() => setCardsHovered(true)}
              onMouseLeave={() => setCardsHovered(false)}
              style={{
                transform: `translate3d(${210 * explode}px, ${160 * explode}px, 0) scale(${1 + 0.2 * explode})`,
                opacity: heroOpacity,
              }}
              className="hidden will-change-transform lg:absolute lg:right-6 lg:bottom-6 lg:flex lg:w-[328px] lg:flex-col lg:gap-2.5"
            >
              {/* Continuous hover hit-zone covering all 3 expanded cards + gaps */}
              {cardsHovered && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-[216px] bottom-0 z-0"
                />
              )}

              <div className="relative z-10 h-[94px]">
                {orderedCards
                  .slice()
                  .reverse()
                  .map((item, revIdx, arr) => {
                    const depth = arr.length - 1 - revIdx;
                    const isFront = depth === 0;
                    const zClass =
                      depth === 0 ? "z-30" : depth === 1 ? "z-20" : "z-10";
                    const translateY = cardsHovered
                      ? depth * -104
                      : depth * -9;
                    const scale = cardsHovered ? 1 : 1 - depth * 0.05;
                    const cardBg =
                      isFront && cardsHovered
                        ? "bg-[#F3EFE8]"
                        : depth === 2 && !cardsHovered
                          ? "bg-white/85"
                          : depth === 1 && !cardsHovered
                            ? "bg-white/95"
                            : "bg-white";

                    return (
                      <button
                        key={`desktop-card-${item.id}`}
                        type="button"
                        onClick={cycleWork}
                        style={{
                          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                        }}
                        className={`absolute inset-x-0 bottom-0 flex h-[94px] w-full origin-bottom cursor-pointer items-center gap-3.5 rounded-2xl p-2.5 text-left shadow-[0_14px_38px_rgba(15,23,42,0.16)] transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${zClass} ${cardBg}`}
                      >
                        <span
                          className={`relative block aspect-[16/10] w-[116px] shrink-0 overflow-hidden rounded-xl bg-slate-950 transition-opacity duration-300 ${
                            isFront || cardsHovered
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          {item.hasVideo ? (
                            <video
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="auto"
                              poster="/herobg.jpg"
                              aria-label="DesignnCode showcase video"
                              className="h-full w-full object-cover"
                            >
                              <source
                                src="/DesignnCode-Ad-20s-1920x1080.mp4"
                                type="video/mp4"
                              />
                            </video>
                          ) : (
                            <Image
                              src="/herobg.jpg"
                              alt={item.client}
                              fill
                              sizes="120px"
                              className="object-cover"
                            />
                          )}
                        </span>
                        <span
                          className={`min-w-0 flex-1 transition-opacity duration-300 ${
                            isFront || cardsHovered
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          <span className="block truncate text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                            {item.client}
                          </span>
                          <span className="mt-1 line-clamp-3 block text-xs leading-snug font-medium text-slate-900">
                            {item.summary}
                          </span>
                        </span>
                      </button>
                    );
                  })}
              </div>

              <button
                type="button"
                onClick={cycleWork}
                className={`relative z-10 flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-white uppercase shadow-md transition-colors duration-300 active:scale-[0.99] ${
                  cardsHovered
                    ? "bg-[#FF4400] hover:bg-[#E83E00]"
                    : "bg-[#141619] hover:bg-black"
                }`}
              >
                <span>EXPLORE OUR RECENT WORK</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </button>
            </div>
          </div>

          {/* Expanding Showcase Video Section (Grows from 0 -> max-w-4xl after hero explodes) */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4 pt-20 pb-8 sm:px-6 lg:px-10 lg:pt-24">
            <div
              style={{
                transform: `scale(${videoReveal})`,
                opacity: videoReveal > 0.01 ? Math.min(1, videoReveal * 1.6) : 0,
                pointerEvents: videoReveal > 0.75 ? "auto" : "none",
              }}
              className="relative aspect-video w-full max-w-4xl origin-center overflow-hidden rounded-2xl bg-slate-950 ring-1 ring-slate-950/10 will-change-transform sm:rounded-3xl"
            >
              <video
                ref={showcaseVideoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/hero.jpg"
                aria-label="DesignnCode 20-second showcase film"
                className="h-full w-full object-cover"
              >
                <source
                  src="/DesignnCode-Ad-20s-1920x1080.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>

              <button
                type="button"
                onClick={toggleAudio}
                aria-label={videoMuted ? "Unmute video" : "Mute video"}
                className="absolute right-4 bottom-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#18191B]/85 px-4 py-2 text-xs font-semibold tracking-tight text-white backdrop-blur-md transition hover:bg-[#111315]"
              >
                <HugeiconsIcon
                  icon={videoMuted ? VolumeMute02Icon : VolumeHighIcon}
                  size={15}
                  strokeWidth={2}
                />
                <span>{videoMuted ? "Unmute" : "Mute"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Traveling Logo Overlay (Smooth flight: top-left -> orange center -> top-left) */}
      {logoInFlight && (
        <div
          aria-hidden="true"
          style={{
            width: `${targetLogoWidth}px`,
            transform: `translate3d(calc(-50% + ${flightDx}px), calc(-50% + ${flightDy}px), 0) scale(${flightScale})`,
          }}
          className="pointer-events-none fixed top-1/2 left-1/2 z-30 origin-center will-change-transform"
        >
          <div className="relative aspect-[255/76] w-full">
            <Image
              src="/DNC%20logo.svg"
              alt=""
              fill
              unoptimized
              style={{
                opacity: (1 - logoOrangeProgress) * (1 - logoWhiteProgress),
              }}
              className="object-contain brightness-0"
            />
            <div
              style={{
                opacity: logoOrangeProgress * (1 - logoWhiteProgress),
                backgroundColor: "#FF4400",
                WebkitMaskImage: 'url("/DNC%20logo.svg")',
                maskImage: 'url("/DNC%20logo.svg")',
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
              className="absolute inset-0"
            />
            <div
              style={{
                opacity: logoWhiteProgress,
                backgroundColor: "#FFFFFF",
                WebkitMaskImage: 'url("/DNC%20logo.svg")',
                maskImage: 'url("/DNC%20logo.svg")',
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
              className="absolute inset-0"
            />
          </div>
        </div>
      )}

      {/* Below-Video Stage: About Logo Showcase -> Orange Projects -> White Bento Grid */}
      <section
        ref={aboutRef}
        id="about"
        className="relative h-[760vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 1: White About Section (Shakes slightly & cracks from center on logo punch) */}
          <div
            style={{
              transform: `translate3d(${impactShakeX}px, ${impactShakeY}px, 0)`,
            }}
            className="relative flex h-full w-full flex-col justify-between px-6 pt-20 pb-8 will-change-transform sm:px-10 sm:pt-24 sm:pb-10 lg:px-14 lg:pt-8 lg:pb-12"
          >
            {/* Natural Cracked White Surface Overlay (radiates organically from impact center) */}
            <div
              aria-hidden="true"
              style={{
                opacity: crackOpacity,
                clipPath: `circle(${crackSpread * 98}% at 50% 50%)`,
              }}
              className="pointer-events-none absolute inset-0 z-[2] will-change-[clip-path,opacity]"
            >
              <svg
                viewBox="0 0 1200 800"
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full"
              >
                <defs>
                  <radialGradient id="impactDepth" cx="50%" cy="50%" r="45%">
                    <stop offset="0%" stopColor="#0F172A" stopOpacity="0.11" />
                    <stop offset="22%" stopColor="#0F172A" stopOpacity="0.04" />
                    <stop offset="65%" stopColor="#0F172A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle recessed impact shadow at center */}
                <circle cx="600" cy="400" r="340" fill="url(#impactDepth)" />

                {/* Asymmetric faceted shard planes for subtle 3D depth */}
                <polygon
                  points="586,386 552,326 508,292 436,222 482,195 574,312 608,374"
                  fill="rgba(15, 23, 42, 0.032)"
                />
                <polygon
                  points="618,392 688,362 778,318 814,386 734,424 646,418"
                  fill="rgba(15, 23, 42, 0.024)"
                />
                <polygon
                  points="592,414 556,482 496,568 424,522 498,448 566,404"
                  fill="rgba(15, 23, 42, 0.036)"
                />
                <polygon
                  points="622,412 664,478 726,544 652,586 604,486"
                  fill="rgba(15, 23, 42, 0.022)"
                />
                <polygon
                  points="604,378 638,298 714,224 652,188 594,296"
                  fill="rgba(15, 23, 42, 0.028)"
                />

                {/* White bevel highlight pass (gives cracks physical glass/plaster edge depth) */}
                <g
                  fill="none"
                  stroke="#FFFFFF"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity="0.9"
                  transform="translate(1.2, 1.2)"
                >
                  <path
                    d="M588 392 L566 356 L552 326 L526 308 L508 292 L468 256 L436 222 L386 188 L344 148 L272 102"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M614 388 L636 348 L644 316 L674 282 L696 244 L738 202 L772 146 L818 96"
                    strokeWidth="2"
                  />
                  <path
                    d="M624 398 L664 382 L694 366 L736 352 L778 318 L842 296 L916 254 L998 228"
                    strokeWidth="2.1"
                  />
                  <path
                    d="M618 412 L658 432 L696 446 L748 474 L796 492 L866 534 L946 566 L1044 622"
                    strokeWidth="2.3"
                  />
                  <path
                    d="M594 416 L574 456 L556 482 L532 526 L496 568 L468 624 L424 686 L388 748"
                    strokeWidth="2.1"
                  />
                  <path
                    d="M578 406 L534 422 L498 448 L442 464 L388 494 L318 518 L244 562 L152 598"
                    strokeWidth="1.9"
                  />
                </g>

                {/* Core thick-to-thin primary fracture paths (organic irregular kinks) */}
                <g
                  fill="none"
                  stroke="#0F172A"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Upper-left main fracture */}
                  <path
                    d="M588 392 L566 356 L552 326 L526 308 L508 292"
                    strokeWidth="2.6"
                    strokeOpacity="0.44"
                  />
                  <path
                    d="M508 292 L468 256 L436 222 L386 188 L344 148"
                    strokeWidth="1.6"
                    strokeOpacity="0.32"
                  />
                  <path
                    d="M344 148 L272 102 L208 58 L142 24"
                    strokeWidth="0.75"
                    strokeOpacity="0.18"
                  />

                  {/* Upper-right steep fracture */}
                  <path
                    d="M614 388 L636 348 L644 316 L674 282"
                    strokeWidth="2.3"
                    strokeOpacity="0.4"
                  />
                  <path
                    d="M674 282 L696 244 L738 202 L772 146"
                    strokeWidth="1.35"
                    strokeOpacity="0.28"
                  />
                  <path
                    d="M772 146 L818 96 L856 36 L892 -12"
                    strokeWidth="0.65"
                    strokeOpacity="0.15"
                  />

                  {/* Right-mid fracture */}
                  <path
                    d="M624 398 L664 382 L694 366 L736 352 L778 318"
                    strokeWidth="2.2"
                    strokeOpacity="0.38"
                  />
                  <path
                    d="M778 318 L842 296 L916 254 L998 228 L1088 194"
                    strokeWidth="1.15"
                    strokeOpacity="0.24"
                  />
                  <path
                    d="M1088 194 L1164 176 L1224 152"
                    strokeWidth="0.55"
                    strokeOpacity="0.14"
                  />

                  {/* Lower-right heavy fracture */}
                  <path
                    d="M618 412 L658 432 L696 446 L748 474"
                    strokeWidth="2.7"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M748 474 L796 492 L866 534 L946 566"
                    strokeWidth="1.5"
                    strokeOpacity="0.3"
                  />
                  <path
                    d="M946 566 L1044 622 L1132 668 L1212 718"
                    strokeWidth="0.7"
                    strokeOpacity="0.16"
                  />

                  {/* Lower-left deep fracture */}
                  <path
                    d="M594 416 L574 456 L556 482 L532 526"
                    strokeWidth="2.4"
                    strokeOpacity="0.42"
                  />
                  <path
                    d="M532 526 L496 568 L468 624 L424 686"
                    strokeWidth="1.35"
                    strokeOpacity="0.28"
                  />
                  <path
                    d="M424 686 L388 748 L342 812"
                    strokeWidth="0.65"
                    strokeOpacity="0.15"
                  />

                  {/* Left-mid fracture */}
                  <path
                    d="M578 406 L534 422 L498 448 L442 464"
                    strokeWidth="2.1"
                    strokeOpacity="0.38"
                  />
                  <path
                    d="M442 464 L388 494 L318 518 L244 562"
                    strokeWidth="1.2"
                    strokeOpacity="0.25"
                  />
                  <path
                    d="M244 562 L152 598 L68 642"
                    strokeWidth="0.55"
                    strokeOpacity="0.14"
                  />

                  {/* Asymmetric shorter radial cracks */}
                  <path
                    d="M582 396 L526 376 L468 358 L392 346 L312 316 L236 304"
                    strokeWidth="1.35"
                    strokeOpacity="0.28"
                  />
                  <path
                    d="M608 422 L626 476 L652 522 L666 588 L698 646 L712 718"
                    strokeWidth="1.4"
                    strokeOpacity="0.29"
                  />
                  <path
                    d="M602 380 L592 318 L598 264 L578 206 L584 146"
                    strokeWidth="1.2"
                    strokeOpacity="0.25"
                  />

                  {/* Crushed inner impact cluster (non-uniform core shards) */}
                  <path
                    d="M574 378 L602 368 L628 378 L642 404 L624 428 L592 432 L570 412 Z"
                    strokeWidth="1.6"
                    strokeOpacity="0.35"
                  />
                  <path
                    d="M588 392 L608 404 L624 398 M602 368 L596 402 L578 406 M608 404 L618 412"
                    strokeWidth="1.4"
                    strokeOpacity="0.34"
                  />

                  {/* Partial staggered cross-bridges between fractures (natural glass arcs) */}
                  <path
                    d="M552 326 L592 318 L636 348"
                    strokeWidth="1.1"
                    strokeOpacity="0.26"
                  />
                  <path
                    d="M674 282 L714 316 L736 352"
                    strokeWidth="1.05"
                    strokeOpacity="0.24"
                  />
                  <path
                    d="M696 446 L664 478 L626 476"
                    strokeWidth="1.15"
                    strokeOpacity="0.26"
                  />
                  <path
                    d="M532 526 L484 504 L442 464"
                    strokeWidth="1.05"
                    strokeOpacity="0.24"
                  />
                  <path
                    d="M498 448 L478 402 L468 358"
                    strokeWidth="0.95"
                    strokeOpacity="0.22"
                  />

                  {/* Fine hairline branches & dead-end splinters */}
                  <path
                    d="M468 256 L474 204 L492 162"
                    strokeWidth="0.85"
                    strokeOpacity="0.22"
                  />
                  <path
                    d="M436 222 L382 238 L334 232"
                    strokeWidth="0.7"
                    strokeOpacity="0.18"
                  />
                  <path
                    d="M696 244 L756 248 L806 232"
                    strokeWidth="0.8"
                    strokeOpacity="0.2"
                  />
                  <path
                    d="M778 318 L816 356 L868 372"
                    strokeWidth="0.75"
                    strokeOpacity="0.19"
                  />
                  <path
                    d="M796 492 L812 548 L848 592"
                    strokeWidth="0.85"
                    strokeOpacity="0.21"
                  />
                  <path
                    d="M556 482 L502 512 L464 514"
                    strokeWidth="0.75"
                    strokeOpacity="0.18"
                  />
                  <path
                    d="M388 494 L352 454 L302 442"
                    strokeWidth="0.7"
                    strokeOpacity="0.17"
                  />
                </g>
              </svg>
            </div>
            {/* Top-Left Headline */}
            <div
              style={{
                transform: `translate3d(0, ${aboutContentOffsetY}px, 0)`,
                opacity: aboutContentOpacity,
                pointerEvents: aboutContentOpacity > 0.2 ? "auto" : "none",
              }}
              className="relative z-10 max-w-xl will-change-transform"
            >
              <h2 className="text-[clamp(2rem,4.4vw,3.65rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="Your Pursue"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={120}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
                <BlurText
                  as="span"
                  text="is grown."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={160}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
                <BlurText
                  as="span"
                  text="Your Website not."
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={200}
                  stepDuration={0.35}
                  blur={10}
                  distance={40}
                />
              </h2>
            </div>

            {/* Bottom-Right Copy + Underlined CTA */}
            <div
              style={{
                transform: `translate3d(0, ${aboutContentOffsetY}px, 0)`,
                opacity: aboutContentOpacity,
                pointerEvents: aboutContentOpacity > 0.2 ? "auto" : "none",
              }}
              className="relative z-10 self-end will-change-transform lg:mr-[4vw] lg:mb-6"
            >
              <p className="max-w-[270px] text-sm leading-relaxed font-normal text-slate-600 sm:text-[15px]">
                We fill precisely this gap. DESIGNNCODE is the web design studio
                for established B2B companies.
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 border-b border-slate-950 pb-1 text-sm font-semibold tracking-tight text-slate-950 transition hover:opacity-70"
              >
                <span>Get to know us</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={15}
                  strokeWidth={2}
                />
              </a>
            </div>
          </div>

          {/* Layer 2: Orange Projects Showcase (Slides from Right to Left, then fades off to white) */}
          <div
            style={{
              transform: `translate3d(${(1 - orangeSlideIn) * 100}%, 0, 0)`,
              opacity: orangeFadeOut,
              pointerEvents:
                orangeSlideIn > 0.75 && orangeFadeOut > 0.35 ? "auto" : "none",
            }}
            className="absolute inset-0 z-20 flex flex-col justify-center overflow-hidden bg-[#FF4400] px-6 pt-20 pb-10 text-white will-change-[transform,opacity] sm:px-10 sm:pt-24 lg:px-14 lg:pt-24"
          >
            <div className="w-full overflow-visible">
              <div
                ref={horizontalTrackRef}
                style={{
                  transform: `translate3d(${-projectTrackShift * metrics.maxTrackShift}px, 0, 0)`,
                }}
                className="flex w-max items-center gap-10 will-change-transform sm:gap-12 lg:gap-16"
              >
                {/* Heading moves smoothly with the cards from right to left */}
                <div className="w-[74vw] max-w-[300px] shrink-0 sm:w-[290px]">
                  <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                    <BlurText
                      as="span"
                      text="Already"
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      staggerFrom="start"
                      trigger="view"
                      delay={150}
                      stepDuration={0.35}
                      blur={10}
                      distance={40}
                    />
                    <BlurText
                      as="span"
                      text="blown away."
                      effect="blur"
                      animateBy="words"
                      direction="top"
                      staggerFrom="start"
                      trigger="view"
                      delay={200}
                      stepDuration={0.35}
                      blur={10}
                      distance={40}
                    />
                  </h2>
                  <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-white/85">
                    Four out of over 100 projects, with what happened afterwards.
                  </p>
                </div>

                {/* Project Cards */}
                {BLOWN_AWAY_PROJECTS.map((project) => (
                  <article
                    key={project.id}
                    className="w-[78vw] max-w-[440px] shrink-0 lg:w-[540px] lg:max-w-none"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-visible">
                      <div className="relative h-full w-full overflow-hidden rounded-xl bg-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.22)] ring-1 ring-white/25">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 80vw, 540px"
                          className={`object-cover ${project.imagePosition}`}
                        />
                      </div>

                      {project.badge && (
                        <span className="absolute right-4 -bottom-4 z-10 -rotate-3 bg-white px-4 py-1.5 text-sm font-black tracking-[-0.02em] text-[#FF4400] uppercase shadow-lg sm:text-base">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-6 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-[11px] font-semibold tracking-[0.08em] text-white/75 uppercase">
                          {project.tags}
                        </p>
                      </div>

                      <p className="max-w-[190px] text-right text-xs leading-snug text-white/85">
                        {project.outcome}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Layer 3: White Bento Grid Section ("OVER 100 WEBSITES FLASHED" -> Cards fly in & assemble) */}
          <div
            style={{
              opacity: aboutProgress > 0.62 ? 1 : 0,
              pointerEvents: bentoCardsActive > 0.5 ? "auto" : "none",
            }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-transparent px-4 pt-20 pb-6 sm:px-6 lg:px-10 lg:pt-24 lg:pb-8"
          >
            {/* Centered Display Text Behind Bento Cards */}
            <div
              style={{
                opacity: bentoTitleOpacity,
                transform: `scale(${0.92 + bentoTitleIn * 0.08})`,
              }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-6 text-center will-change-[transform,opacity]"
            >
              <h2 className="text-[clamp(2.5rem,7.2vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-slate-950 uppercase">
                <BlurText
                  as="span"
                  text="OVER 100"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={140}
                  stepDuration={0.35}
                  blur={10}
                  distance={45}
                  className="justify-center"
                />
                <BlurText
                  as="span"
                  text="WEBSITES"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={180}
                  stepDuration={0.35}
                  blur={10}
                  distance={45}
                  className="justify-center"
                />
                <BlurText
                  as="span"
                  text="FLASHED"
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={220}
                  stepDuration={0.35}
                  blur={10}
                  distance={45}
                  className="justify-center"
                />
              </h2>
            </div>

            {/* Assembling Bento Grid (25% smaller, exact uniform gaps, revolving spiral entry) */}
            <div className="relative z-10 mx-auto flex w-full max-w-[360px] flex-col gap-3 sm:max-w-[540px] md:max-w-[1020px]">
              <div className="grid auto-rows-[100px] grid-cols-2 gap-2.5 sm:auto-rows-[140px] sm:gap-3 md:auto-rows-[185px] md:grid-cols-12 md:gap-3">
                {BENTO_CARDS.map((card) => {
                  const p = smootherstep(
                    clamp((aboutProgress - card.startAt) / 0.19, 0, 1),
                  );
                  const orbitRad =
                    ((card.orbitOffset + (1 - p) * 320) * Math.PI) / 180;
                  const orbitScale = card.orbitRadius / 280;
                  const rx = (1 - p) * metrics.vw * 0.48 * orbitScale;
                  const ry = (1 - p) * metrics.vh * 0.46 * orbitScale;
                  const tx = Math.cos(orbitRad) * rx;
                  const ty = Math.sin(orbitRad) * ry;
                  const sc = 1 + card.fromScale * (1 - p);
                  const rot = card.fromRotate * (1 - p);
                  const blurPx = (1 - p) * 10;

                  return (
                    <div
                      key={card.id}
                      style={{
                        transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc}) rotate(${rot}deg)`,
                        opacity: p,
                        filter: blurPx > 0.2 ? `blur(${blurPx}px)` : "none",
                      }}
                      className={`group relative h-full w-full overflow-hidden rounded-xl bg-slate-100 shadow-[0_12px_30px_rgba(15,23,42,0.1)] ring-1 ring-slate-950/8 will-change-[transform,opacity,filter] sm:rounded-2xl ${card.spanClass}`}
                    >
                      {card.mediaType === "video" ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="auto"
                          poster="/hero.jpg"
                          aria-label={card.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        >
                          <source src={card.src} type="video/mp4" />
                        </video>
                      ) : (
                        <Image
                          src={card.src}
                          alt={card.title}
                          fill
                          sizes="(max-width: 768px) 45vw, 28vw"
                          className={`object-cover transition-transform duration-500 group-hover:scale-105 ${card.imagePosition ?? "object-center"}`}
                        />
                      )}

                      {card.darkOverlay && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-slate-950/15"
                        />
                      )}

                      <div className="relative z-10 flex h-full flex-col justify-between p-2.5 sm:p-3">
                        {card.subtitle ? (
                          <span
                            className={`text-[8px] font-semibold tracking-[0.12em] uppercase ${
                              card.darkOverlay
                                ? "text-white/75"
                                : "text-slate-950/70"
                            }`}
                          >
                            {card.subtitle}
                          </span>
                        ) : (
                          <span />
                        )}
                        <p
                          className={`text-[10px] leading-tight font-extrabold tracking-tight uppercase sm:text-xs ${
                            card.darkOverlay ? "text-white" : "text-slate-950"
                          }`}
                        >
                          {card.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom-Right CTA */}
              <div
                style={{
                  opacity: bentoCtaOpacity,
                  transform: `translate3d(0, ${(1 - bentoCtaOpacity) * 16}px, 0)`,
                }}
                className="flex justify-end pt-1 will-change-[transform,opacity]"
              >
                <a
                  href="#work"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white shadow-md transition hover:bg-black"
                >
                  <span>View all projects</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BlogsSection />

      <Footer />
    </main>
  );
}
