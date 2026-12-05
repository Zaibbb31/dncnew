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

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface LayoutMetrics {
  vw: number;
  vh: number;
  navX: number;
  navY: number;
  navW: number;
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
  });
  const stageRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const showcaseVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;

      const el = stageRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const next = clamp(-rect.top / scrollable, 0, 1);
        setScrollProgress((prev) =>
          Math.abs(prev - next) < 0.001 ? prev : next,
        );
      }

      const aboutEl = aboutRef.current;
      if (aboutEl) {
        const aboutRect = aboutEl.getBoundingClientRect();
        const vh = window.innerHeight;
        const startY = vh * 0.55;
        const endY = -(aboutEl.offsetHeight - vh);
        const nextAbout = clamp(
          (startY - aboutRect.top) / Math.max(1, startY - endY),
          0,
          1,
        );
        setAboutProgress((prev) =>
          Math.abs(prev - nextAbout) < 0.001 ? prev : nextAbout,
        );
      }
    };

    const updateMetrics = () => {
      const logoEl = document.querySelector("[data-navbar-logo]");
      const navRect = logoEl?.getBoundingClientRect();
      setMetrics({
        vw: window.innerWidth,
        vh: window.innerHeight,
        navX: navRect ? navRect.left + navRect.width / 2 : 98,
        navY: navRect ? navRect.top + navRect.height / 2 : 42,
        navW: navRect ? navRect.width : 148,
      });
      updateProgress();
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateMetrics();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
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

  const explode = easeOutCubic(clamp(scrollProgress / 0.55, 0, 1));
  const videoReveal = easeOutCubic(clamp((scrollProgress - 0.14) / 0.72, 0, 1));
  const heroOpacity = Math.max(0, 1 - explode * 1.35);
  const bgSkyOpacity =
    1 - easeOutCubic(clamp((scrollProgress - 0.52) / 0.34, 0, 1));

  const inRatio = easeInOutCubic(clamp(aboutProgress / 0.3, 0, 1));
  const exitRatio = easeInOutCubic(clamp((aboutProgress - 0.44) / 0.28, 0, 1));
  const logoTravel = inRatio * (1 - exitRatio);

  const contentIn = easeOutCubic(clamp((aboutProgress - 0.14) / 0.18, 0, 1));
  const contentOut = 1 - easeOutCubic(clamp((aboutProgress - 0.44) / 0.2, 0, 1));
  const aboutContentOpacity = contentIn * contentOut;
  const aboutContentOffsetY =
    28 * (1 - contentIn) - 24 * exitRatio;

  const orangeSlideIn = easeInOutCubic(
    clamp((aboutProgress - 0.46) / 0.26, 0, 1),
  );
  const projectTrackShift = easeInOutCubic(
    clamp((aboutProgress - 0.74) / 0.24, 0, 1),
  );

  const logoInFlight = aboutProgress > 0.005 && aboutProgress < 0.72;
  const isWhiteBg =
    (bgSkyOpacity < 0.45 || aboutProgress > 0.005) && aboutProgress < 0.66;

  const targetLogoWidth = Math.min(metrics.vw * 0.72, 460);
  const startScale = clamp(metrics.navW / Math.max(1, targetLogoWidth), 0.15, 1);
  const flightScale = startScale + (1 - startScale) * logoTravel;
  const flightDx = (metrics.navX - metrics.vw / 2) * (1 - logoTravel);
  const flightDy = (metrics.navY - metrics.vh / 2) * (1 - logoTravel);

  const logoOrangeProgress = clamp((logoTravel - 0.72) / 0.28, 0, 1);
  const logoWhiteProgress = clamp((aboutProgress - 0.6) / 0.11, 0, 1);

  return (
    <main className="flex flex-1 flex-col bg-white">
      <Navbar isLightBg={isWhiteBg} hideLogo={logoInFlight} />

      {/* Scroll Stage: Hero Explodes Outward from Center -> Video Expands from 0 to max-w-4xl */}
      <section
        ref={stageRef}
        className="relative h-[220vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        {/* Anchor target just below the hero explosion for #work */}
        <div
          id="work"
          aria-hidden="true"
          className="pointer-events-none absolute top-[120vh] left-0 h-px w-px"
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

              <h1 className="text-[clamp(3.6rem,18vw,6.25rem)] leading-[0.86] font-black tracking-[-0.05em] text-[#DBFF00] uppercase select-none lg:text-[clamp(5.25rem,11vw,9.75rem)]">
                <span
                  style={{
                    transform: `translate3d(${-80 * explode}px, ${-170 * explode}px, 0) rotate(${-7 * explode}deg) scale(${1 + 0.25 * explode})`,
                    opacity: heroOpacity,
                  }}
                  className="block will-change-transform"
                >
                  DESIGNN
                </span>
                <span
                  style={{
                    transform: `scale(${1 + 0.65 * explode})`,
                    opacity: Math.max(0, 1 - explode * 1.45),
                  }}
                  className="block will-change-transform"
                >
                  CODE
                </span>
                <span
                  style={{
                    transform: `translate3d(${80 * explode}px, ${170 * explode}px, 0) rotate(${7 * explode}deg) scale(${1 + 0.25 * explode})`,
                    opacity: heroOpacity,
                  }}
                  className="block will-change-transform"
                >
                  STUDIO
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

      {/* Below-Video Stage: About Logo Showcase -> Slides Into Orange Projects Section */}
      <section
        ref={aboutRef}
        id="about"
        className="relative h-[380vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 1: White About Section (Content fades off smoothly as orange slides in) */}
          <div className="relative flex h-full w-full flex-col justify-between px-6 pt-20 pb-8 sm:px-10 sm:pt-24 sm:pb-10 lg:px-14 lg:pt-8 lg:pb-12">
            {/* Top-Left Headline */}
            <div
              style={{
                transform: `translate3d(0, ${aboutContentOffsetY}px, 0)`,
                opacity: aboutContentOpacity,
                pointerEvents: aboutContentOpacity > 0.2 ? "auto" : "none",
              }}
              className="relative z-10 max-w-xl will-change-transform"
            >
              <h2 className="text-[clamp(2rem,4.4vw,3.65rem)] leading-[1.04] font-bold tracking-[-0.035em] text-slate-950">
                <span className="block">Your Pursue</span>
                <span className="block">is grown.</span>
                <span className="block">Your Website not.</span>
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

          {/* Layer 2: Orange Projects Showcase (Slides smoothly from Right to Left) */}
          <div
            style={{
              transform: `translate3d(${(1 - orangeSlideIn) * 100}%, 0, 0)`,
              pointerEvents: orangeSlideIn > 0.75 ? "auto" : "none",
            }}
            className="absolute inset-0 z-20 flex flex-col justify-center bg-[#FF4400] px-6 pt-20 pb-10 text-white will-change-transform sm:px-10 sm:pt-24 lg:px-14 lg:pt-24"
          >
            <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 lg:grid lg:grid-cols-[290px_1fr] lg:items-center lg:gap-12">
              {/* Left Heading */}
              <div className="shrink-0">
                <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] font-bold tracking-[-0.035em] text-white">
                  <span className="block">Already</span>
                  <span className="block">blown away.</span>
                </h2>
                <p className="mt-4 max-w-[240px] text-sm leading-relaxed text-white/85">
                  Four out of over 100 projects, with what happened afterwards.
                </p>
              </div>

              {/* Right Project Cards Track (Horizontal scroll on mobile, smooth scroll-driven glide on desktop) */}
              <div className="overflow-x-auto pb-2 lg:overflow-hidden lg:pb-0">
                <div
                  style={{
                    transform:
                      metrics.vw >= 1024
                        ? `translate3d(${-projectTrackShift * 42}%, 0, 0)`
                        : undefined,
                  }}
                  className="flex gap-6 will-change-transform lg:gap-10"
                >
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
          </div>
        </div>
      </section>
    </main>
  );
}
