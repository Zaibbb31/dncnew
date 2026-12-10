"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "./components/Navbar";
import BlogsSection from "./components/BlogsSection";
import FaqSection from "./components/FaqSection";
import Footer from "./components/Footer";
import BlurText from "./components/BlurText";

const RECENT_WORK = [
  {
    id: "designncode",
    client: "DESIGNNCODE STUDIO",
    summary:
      "Reimagining what a digital flagship feels like—motion, depth, and zero forgettable pixels.",
    hasVideo: true,
  },
  {
    id: "kove",
    client: "KOVE STUDIOS",
    summary:
      "A launch experience that turned passive scrollers into day-one believers.",
    hasVideo: false,
  },
  {
    id: "atelier",
    client: "ATELIER NORD",
    summary:
      "Tactile storytelling and living commerce crafted to linger in memory.",
    hasVideo: false,
  },
];

interface PinwheelCard {
  id: string;
  views: string;
  image: string;
  imageClassName?: string;
  fanX: number;
  fanY: number;
  fanRotate: number;
  fanScale: number;
  inInitialFan: boolean;
}

const HERO_PINWHEEL_CARDS: PinwheelCard[] = [
  {
    id: "pw-1",
    views: "3.4× ROI",
    image: "/hero.jpg",
    imageClassName: "object-center",
    fanX: -0.15,
    fanY: 0.04,
    fanRotate: 6,
    fanScale: 1,
    inInitialFan: true,
  },
  {
    id: "pw-2",
    views: "4× CSSDA",
    image: "/herobg.jpg",
    imageClassName: "object-center",
    fanX: -0.185,
    fanY: 0.055,
    fanRotate: -2,
    fanScale: 0.96,
    inInitialFan: true,
  },
  {
    id: "pw-3",
    views: "99 Score",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-center",
    fanX: -0.22,
    fanY: 0.07,
    fanRotate: -8,
    fanScale: 0.92,
    inInitialFan: true,
  },
  {
    id: "pw-4",
    views: "100+ Live",
    image: "/hero.jpg",
    imageClassName: "object-top contrast-105",
    fanX: -0.255,
    fanY: 0.085,
    fanRotate: -14,
    fanScale: 0.88,
    inInitialFan: true,
  },
  {
    id: "pw-5",
    views: "Series A",
    image: "/herobg.jpg",
    imageClassName: "object-bottom",
    fanX: -0.22,
    fanY: 0.06,
    fanRotate: -18,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-6",
    views: "Awwwards",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
    imageClassName: "object-bottom",
    fanX: -0.2,
    fanY: 0.05,
    fanRotate: 12,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-7",
    views: "60 FPS",
    image: "/hero.jpg",
    imageClassName: "object-bottom brightness-95",
    fanX: -0.17,
    fanY: 0.04,
    fanRotate: 16,
    fanScale: 0.72,
    inInitialFan: false,
  },
  {
    id: "pw-8",
    views: "Global",
    image: "/herobg.jpg",
    imageClassName: "object-top",
    fanX: -0.24,
    fanY: 0.07,
    fanRotate: -12,
    fanScale: 0.72,
    inInitialFan: false,
  },
];

const BLOWN_AWAY_PROJECTS = [
  {
    id: "periton",
    title: "Periton Film",
    tags: "CINEMATIC WEB · MOTION · SEO",
    outcome:
      "Turned a boutique film house into an Awwwards & 4× CSSDA darling overnight.",
    badge: "PURE MAGIC.",
    image: "/hero.jpg",
    imagePosition: "object-center",
  },
  {
    id: "kautetzky",
    title: "Kautetzky Forwarding",
    tags: "STRATEGY · REDESIGN · SEO",
    outcome:
      "3.4× more high-value B2B inquiries in just 90 days—zero cold outreach.",
    badge: null,
    image: "/herobg.jpg",
    imagePosition: "object-bottom",
  },
  {
    id: "kove-studio",
    title: "Kove Studios",
    tags: "IDENTITY · 3D MOTION · NEXT.JS",
    outcome:
      "Sold out their global drop in 48 hours on a real-time interactive stage.",
    badge: null,
    image: "/hero.jpg",
    imagePosition: "object-top",
  },
  {
    id: "volta-energy",
    title: "Volta Clean Tech",
    tags: "DESIGN SYSTEM · FLAGSHIP WEB",
    outcome:
      "Helped close their Series A by making clean energy feel undeniably human.",
    badge: null,
    image: "/herobg.jpg",
    imagePosition: "object-center",
  },
];

interface BentoCardConfig {
  id: string;
  figure: string;
  label: string;
  description: string;
  eyebrow: string;
  bgClass: string;
  textClass: string;
  eyebrowClass: string;
  figureClass: string;
  descClass: string;
  startAt: number;
  orbitOffset: number;
  orbitRadius: number;
  fromScale: number;
  fromRotate: number;
}

const BENTO_CARDS: BentoCardConfig[] = [
  {
    id: "trust-1",
    eyebrow: "01 · TRACK RECORD",
    figure: "100+",
    label: "Websites Delivered",
    description:
      "Custom builds, Shopify stores, and digital flagships shipped worldwide.",
    bgClass: "bg-[#143728]",
    textClass: "text-white",
    eyebrowClass: "text-white/60",
    figureClass: "text-[#D8E66B]",
    descClass: "text-white/75",
    startAt: 0.71,
    orbitOffset: 195,
    orbitRadius: 270,
    fromScale: 0.24,
    fromRotate: -16,
  },
  {
    id: "trust-2",
    eyebrow: "02 · PARTNERSHIPS",
    figure: "50+",
    label: "Global Teams",
    description:
      "Ambitious startups and established brands trusting us from spark to launch.",
    bgClass: "bg-[#DC4A20]",
    textClass: "text-white",
    eyebrowClass: "text-white/70",
    figureClass: "text-white",
    descClass: "text-white/85",
    startAt: 0.73,
    orbitOffset: 305,
    orbitRadius: 265,
    fromScale: 0.25,
    fromRotate: 16,
  },
  {
    id: "trust-3",
    eyebrow: "03 · RELIABILITY",
    figure: "98%",
    label: "Client Retention",
    description:
      "Long-term creative and engineering partnerships built on real outcomes.",
    bgClass: "bg-[#263BBF]",
    textClass: "text-white",
    eyebrowClass: "text-white/65",
    figureClass: "text-[#D8E66B]",
    descClass: "text-white/80",
    startAt: 0.75,
    orbitOffset: 135,
    orbitRadius: 275,
    fromScale: 0.24,
    fromRotate: 14,
  },
  {
    id: "trust-4",
    eyebrow: "04 · IMPACT",
    figure: "3.4×",
    label: "Avg. Conversion Lift",
    description:
      "Motion-first UX engineered to turn first-time visitors into loyal buyers.",
    bgClass: "bg-[#E5E9EE]",
    textClass: "text-slate-950",
    eyebrowClass: "text-slate-500",
    figureClass: "text-[#143728]",
    descClass: "text-slate-600",
    startAt: 0.77,
    orbitOffset: 35,
    orbitRadius: 280,
    fromScale: 0.25,
    fromRotate: -14,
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
  const [isWhiteBg, setIsWhiteBg] = useState(false);
  const [logoInFlight, setLogoInFlight] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  const pinwheelUiRef = useRef<HTMLDivElement>(null);
  const pinwheelCenterRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const pinwheelCardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const logoFlightRef = useRef<HTMLDivElement>(null);
  const logoDarkRef = useRef<HTMLImageElement>(null);
  const logoOrangeRef = useRef<HTMLDivElement>(null);
  const logoWhiteRef = useRef<HTMLDivElement>(null);

  const aboutShakeRef = useRef<HTMLDivElement>(null);
  const crackOverlayRef = useRef<HTMLDivElement>(null);
  const aboutTopTextRef = useRef<HTMLDivElement>(null);
  const aboutBottomTextRef = useRef<HTMLDivElement>(null);
  const orangeLayerRef = useRef<HTMLDivElement>(null);
  const bentoLayerRef = useRef<HTMLDivElement>(null);
  const bentoStageRef = useRef<HTMLDivElement>(null);
  const bentoTitleRef = useRef<HTMLDivElement>(null);
  const bentoCardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bentoCtaRef = useRef<HTMLDivElement>(null);
  const bentoPhysicsRef = useRef<{
    triggerDrop: () => void;
    reset: () => void;
    onPointerDownCard: (idx: number, e: ReactPointerEvent<HTMLDivElement>) => void;
  } | null>(null);
  const bentoDroppedRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    let lastTime = 0;
    let lastWhite = false;
    let lastFlight = false;
    let lastMobile = window.innerWidth < 1024;
    const targets = { hero: 0, about: 0 };
    const current = { hero: 0, about: 0 };
    const m: LayoutMetrics = {
      vw: window.innerWidth || 1440,
      vh: window.innerHeight || 900,
      navX: 98,
      navY: 42,
      navW: 148,
      maxTrackShift: 1200,
    };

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

    const applyFrame = () => {
      const sp = current.hero;
      const ap = current.about;
      const mobile = m.vw < 1024;

      const heroExit = smootherstep(clamp(sp / 0.72, 0, 1));
      const morphT = smootherstep(clamp(sp / 0.85, 0, 1));
      const pinwheelUiOpacity = smootherstep(clamp((sp - 0.42) / 0.36, 0, 1));

      if (pinwheelUiRef.current) {
        pinwheelUiRef.current.style.opacity = String(pinwheelUiOpacity);
      }
      if (pinwheelCenterRef.current) {
        pinwheelCenterRef.current.style.opacity = String(pinwheelUiOpacity);
      }
      if (heroLayerRef.current) {
        heroLayerRef.current.style.transform = `translate3d(0, ${-heroExit * 124}vh, 0)`;
        heroLayerRef.current.style.pointerEvents =
          heroExit > 0.45 ? "none" : "auto";
      }

      for (let idx = 0; idx < HERO_PINWHEEL_CARDS.length; idx++) {
        const el = pinwheelCardRefs.current[idx];
        if (!el) continue;
        const card = HERO_PINWHEEL_CARDS[idx];
        const spokeDeg = idx * 45;
        const spokeRad = ((spokeDeg - 90) * Math.PI) / 180;
        const pinwheelRadius = mobile ? 104 : 150;
        const pinwheelCenterY = mobile ? 46 : 74;

        const startX = mobile ? (idx - 1.5) * -14 : card.fanX * m.vw;
        const startY = mobile
          ? -0.16 * m.vh + idx * 3
          : card.fanY * m.vh;
        const endX = Math.cos(spokeRad) * pinwheelRadius;
        const endY = Math.sin(spokeRad) * pinwheelRadius + pinwheelCenterY;

        const tx = startX + (endX - startX) * morphT;
        const ty = startY + (endY - startY) * morphT;
        const rot = card.fanRotate + (spokeDeg - card.fanRotate) * morphT;
        const endScale = mobile ? 0.46 : 0.43;
        const sc = card.fanScale + (endScale - card.fanScale) * morphT;
        const opacity = card.inInitialFan
          ? 1
          : smootherstep(clamp((morphT - 0.14) / 0.42, 0, 1));

        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
        el.style.opacity = String(opacity);
      }

      const inRatio = smootherstep(clamp(ap / 0.19, 0, 1));
      const exitRatio = smootherstep(clamp((ap - 0.28) / 0.17, 0, 1));
      const logoTravel = inRatio * (1 - exitRatio);

      const contentIn = smootherstep(clamp((ap - 0.09) / 0.11, 0, 1));
      const contentOut = 1 - smootherstep(clamp((ap - 0.28) / 0.12, 0, 1));
      const aboutContentOpacity = contentIn * contentOut;
      const aboutContentOffsetY = 28 * (1 - contentIn) - 24 * exitRatio;

      const orangeSlideIn = smootherstep(clamp((ap - 0.3) / 0.15, 0, 1));
      const projectTrackShift = smootherstep(clamp((ap - 0.45) / 0.15, 0, 1));
      const orangeFadeOut = 1 - smootherstep(clamp((ap - 0.6) / 0.07, 0, 1));

      const bentoTitleIn = smootherstep(clamp((ap - 0.64) / 0.09, 0, 1));
      const bentoCardsActive = smootherstep(clamp((ap - 0.72) / 0.14, 0, 1));
      const bentoTitleOpacity = bentoTitleIn * (1 - bentoCardsActive * 0.72);
      const bentoCtaOpacity = smootherstep(clamp((ap - 0.86) / 0.09, 0, 1));

      const nextFlight = ap > 0.005 && ap < 0.45;
      const nextWhite = sp >= 0.42 && (ap < 0.41 || ap >= 0.63);
      if (nextFlight !== lastFlight) {
        lastFlight = nextFlight;
        setLogoInFlight(nextFlight);
      }
      if (nextWhite !== lastWhite) {
        lastWhite = nextWhite;
        setIsWhiteBg(nextWhite);
      }

      const targetLogoWidth = Math.min(m.vw * 0.72, 460);
      const startScale = clamp(m.navW / Math.max(1, targetLogoWidth), 0.15, 1);

      const punchT = clamp((ap - 0.15) / 0.06, 0, 1);
      const punchActive = ap >= 0.15 && ap <= 0.22 ? 1 : 0;
      const punchScaleBoost =
        punchActive * Math.sin(punchT * Math.PI * 2) * (1 - punchT) * 0.16;

      const impactShakeX =
        punchActive * Math.sin(punchT * Math.PI * 5) * (1 - punchT) * 6;
      const impactShakeY =
        punchActive * Math.cos(punchT * Math.PI * 4) * (1 - punchT) * 4;

      const crackSpread = easeOutCubic(clamp((ap - 0.16) / 0.05, 0, 1));
      const crackOpacity = crackSpread * contentOut;

      const flightScale =
        (startScale + (1 - startScale) * logoTravel) * (1 + punchScaleBoost);
      const flightDx = (m.navX - m.vw / 2) * (1 - logoTravel);
      const flightDy = (m.navY - m.vh / 2) * (1 - logoTravel);

      const logoOrangeProgress = clamp((logoTravel - 0.72) / 0.28, 0, 1);
      const logoWhiteProgress = clamp((ap - 0.37) / 0.07, 0, 1);

      if (logoFlightRef.current) {
        logoFlightRef.current.style.width = `${targetLogoWidth}px`;
        logoFlightRef.current.style.opacity = nextFlight ? "1" : "0";
        logoFlightRef.current.style.visibility = nextFlight
          ? "visible"
          : "hidden";
        logoFlightRef.current.style.transform = `translate3d(calc(-50% + ${flightDx}px), calc(-50% + ${flightDy}px), 0) scale(${flightScale})`;
      }
      if (logoDarkRef.current) {
        logoDarkRef.current.style.opacity = String(
          (1 - logoOrangeProgress) * (1 - logoWhiteProgress),
        );
      }
      if (logoOrangeRef.current) {
        logoOrangeRef.current.style.opacity = String(
          logoOrangeProgress * (1 - logoWhiteProgress),
        );
      }
      if (logoWhiteRef.current) {
        logoWhiteRef.current.style.opacity = String(logoWhiteProgress);
      }

      if (aboutShakeRef.current) {
        aboutShakeRef.current.style.transform = `translate3d(${impactShakeX}px, ${impactShakeY}px, 0)`;
      }
      if (crackOverlayRef.current) {
        crackOverlayRef.current.style.opacity = String(crackOpacity);
        crackOverlayRef.current.style.clipPath = `circle(${crackSpread * 98}% at 50% 50%)`;
      }
      if (aboutTopTextRef.current) {
        aboutTopTextRef.current.style.transform = `translate3d(0, ${aboutContentOffsetY}px, 0)`;
        aboutTopTextRef.current.style.opacity = String(aboutContentOpacity);
        aboutTopTextRef.current.style.pointerEvents =
          aboutContentOpacity > 0.2 ? "auto" : "none";
      }
      if (aboutBottomTextRef.current) {
        aboutBottomTextRef.current.style.transform = `translate3d(0, ${aboutContentOffsetY}px, 0)`;
        aboutBottomTextRef.current.style.opacity = String(aboutContentOpacity);
        aboutBottomTextRef.current.style.pointerEvents =
          aboutContentOpacity > 0.2 ? "auto" : "none";
      }
      if (orangeLayerRef.current) {
        orangeLayerRef.current.style.transform = `translate3d(${(1 - orangeSlideIn) * 100}%, 0, 0)`;
        orangeLayerRef.current.style.opacity = String(orangeFadeOut);
        orangeLayerRef.current.style.pointerEvents =
          orangeSlideIn > 0.75 && orangeFadeOut > 0.35 ? "auto" : "none";
      }
      if (horizontalTrackRef.current) {
        horizontalTrackRef.current.style.transform = `translate3d(${-projectTrackShift * m.maxTrackShift}px, 0, 0)`;
      }
      if (bentoLayerRef.current) {
        bentoLayerRef.current.style.opacity = ap > 0.62 ? "1" : "0";
        bentoLayerRef.current.style.pointerEvents =
          ap >= 0.68 ? "auto" : "none";
      }
      if (bentoTitleRef.current) {
        bentoTitleRef.current.style.opacity = String(bentoTitleOpacity);
        bentoTitleRef.current.style.transform = `scale(${0.92 + bentoTitleIn * 0.08})`;
      }
      if (bentoCtaRef.current) {
        bentoCtaRef.current.style.opacity = String(bentoCtaOpacity);
        bentoCtaRef.current.style.transform = `translate3d(0, ${(1 - bentoCtaOpacity) * 16}px, 0)`;
      }

      if (ap >= 0.68 && !bentoDroppedRef.current) {
        bentoDroppedRef.current = true;
        bentoPhysicsRef.current?.triggerDrop();
      } else if (ap < 0.56 && bentoDroppedRef.current) {
        bentoDroppedRef.current = false;
        bentoPhysicsRef.current?.reset();
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Frame-rate-independent exponential damping for silky scroll inertia
      const alpha = 1 - Math.exp(-12 * dt);
      current.hero += (targets.hero - current.hero) * alpha;
      current.about += (targets.about - current.about) * alpha;

      const heroDone = Math.abs(targets.hero - current.hero) < 0.00025;
      const aboutDone = Math.abs(targets.about - current.about) < 0.00025;

      if (heroDone) current.hero = targets.hero;
      if (aboutDone) current.about = targets.about;

      applyFrame();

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

      m.vw = window.innerWidth;
      m.vh = window.innerHeight;
      m.navX = navRect ? navRect.left + navRect.width / 2 : 98;
      m.navY = navRect ? navRect.top + navRect.height / 2 : 42;
      m.navW = navRect ? navRect.width : 148;
      m.maxTrackShift = maxTrackShift;

      const nextMobile = m.vw < 1024;
      if (nextMobile !== lastMobile) {
        lastMobile = nextMobile;
        setIsMobile(nextMobile);
      }

      readTargets();
      current.hero = targets.hero;
      current.about = targets.about;
      applyFrame();
    };

    setIsMobile(lastMobile);
    updateMetrics();
    window.addEventListener("scroll", kickLoop, { passive: true });
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => {
      window.removeEventListener("scroll", kickLoop);
      window.removeEventListener("resize", updateMetrics);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // 2D Gravity + Pointer Drag/Push Physics for the 4 Trust Bento Cards
  useEffect(() => {
    interface CardBody {
      x: number;
      y: number;
      vx: number;
      vy: number;
      rot: number;
      vRot: number;
      w: number;
      h: number;
      z: number;
    }

    const bodies: CardBody[] = BENTO_CARDS.map(() => ({
      x: 0,
      y: -500,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0,
      w: 240,
      h: 170,
      z: 10,
    }));

    let stageW = 1200;
    let stageH = 720;
    let active = false;
    let physicsRaf = 0;
    let lastTime = 0;
    let topZ = 20;

    const drag = {
      idx: -1,
      pointerId: -1,
      offsetX: 0,
      offsetY: 0,
      targetX: 0,
      targetY: 0,
      lastX: 0,
      lastY: 0,
      lastMoveTime: 0,
      vx: 0,
      vy: 0,
    };

    const measureStage = () => {
      const stage = bentoStageRef.current;
      if (stage) {
        stageW = stage.clientWidth || window.innerWidth || 1200;
        stageH = stage.clientHeight || window.innerHeight || 720;
      }
      for (let i = 0; i < BENTO_CARDS.length; i++) {
        const el = bentoCardRefs.current[i];
        if (!el) continue;
        bodies[i].w = el.offsetWidth || 240;
        bodies[i].h = el.offsetHeight || 170;
      }
    };

    const applyCardDOM = (i: number, visible: boolean) => {
      const el = bentoCardRefs.current[i];
      if (!el) return;
      const b = bodies[i];
      el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.rot}deg)`;
      el.style.opacity = visible ? "1" : "0";
      el.style.zIndex = String(b.z);
    };

    const startLoop = () => {
      if (physicsRaf || !active) return;
      lastTime = 0;
      physicsRaf = window.requestAnimationFrame(step);
    };

    const step = (now: number) => {
      if (!active) {
        physicsRaf = 0;
        return;
      }
      const dt = lastTime ? Math.min(0.032, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      const GRAVITY = 2150;
      const RESTITUTION = 0.34;
      const FLOOR_FRICTION = 0.86;
      const AIR_DRAG = Math.pow(0.994, dt * 60);
      const FLOOR_Y = stageH - 18;
      const PAD_X = 12;

      let moving = drag.idx !== -1;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (drag.idx === i) {
          const prevX = b.x;
          const prevY = b.y;
          b.x = clamp(drag.targetX, PAD_X, Math.max(PAD_X, stageW - PAD_X - b.w));
          b.y = clamp(drag.targetY, -b.h * 0.4, FLOOR_Y - b.h);
          b.vx = (b.x - prevX) / Math.max(dt, 0.008);
          b.vy = (b.y - prevY) / Math.max(dt, 0.008);
          const targetTilt = clamp(b.vx * 0.012, -14, 14);
          b.rot += (targetTilt - b.rot) * Math.min(1, dt * 16);
          b.vRot = 0;
          continue;
        }

        b.vy += GRAVITY * dt;
        b.vx *= AIR_DRAG;
        b.vy *= AIR_DRAG;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.rot += b.vRot * dt;
        b.vRot *= Math.pow(0.92, dt * 60);

        if (b.x < PAD_X) {
          b.x = PAD_X;
          b.vx = Math.abs(b.vx) * 0.45;
          b.vRot *= -0.5;
        } else if (b.x + b.w > stageW - PAD_X) {
          b.x = Math.max(PAD_X, stageW - PAD_X - b.w);
          b.vx = -Math.abs(b.vx) * 0.45;
          b.vRot *= -0.5;
        }

        if (b.y + b.h >= FLOOR_Y) {
          b.y = FLOOR_Y - b.h;
          if (Math.abs(b.vy) > 55) {
            b.vy = -b.vy * RESTITUTION;
            b.vRot += (b.vx * 0.035 - b.vRot) * 0.4;
          } else {
            b.vy = 0;
          }
          b.vx *= FLOOR_FRICTION;
          if (Math.abs(b.vx) < 4) b.vx = 0;
          const restRot = i % 2 === 0 ? -2.2 : 2.2;
          b.rot += (restRot - b.rot) * Math.min(1, dt * 9);
        }

        if (
          Math.abs(b.vx) > 2 ||
          Math.abs(b.vy) > 2 ||
          b.y + b.h < FLOOR_Y - 1 ||
          Math.abs(b.vRot) > 0.5
        ) {
          moving = true;
        }
      }

      // Card-to-card push & collision response
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const overlapX = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x) - 6;
          const overlapY = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y) - 6;
          if (overlapX <= 0 || overlapY <= 0) continue;

          moving = true;
          const aDragged = drag.idx === i;
          const bDragged = drag.idx === j;

          if (overlapX < overlapY) {
            const dir = a.x + a.w / 2 < b.x + b.w / 2 ? -1 : 1;
            if (aDragged) {
              b.x -= dir * overlapX;
              b.vx = a.vx * 0.72 - dir * 60;
              b.vy = Math.min(b.vy, a.vy * 0.4 - 40);
            } else if (bDragged) {
              a.x += dir * overlapX;
              a.vx = b.vx * 0.72 + dir * 60;
              a.vy = Math.min(a.vy, b.vy * 0.4 - 40);
            } else {
              a.x += dir * overlapX * 0.5;
              b.x -= dir * overlapX * 0.5;
              const relVx = a.vx - b.vx;
              const impulse = relVx * 0.65;
              a.vx -= impulse;
              b.vx += impulse;
            }
          } else {
            const dir = a.y + a.h / 2 < b.y + b.h / 2 ? -1 : 1;
            if (aDragged) {
              b.y -= dir * overlapY;
              b.vy = a.vy * 0.72 - dir * 50;
              b.vx += (a.vx - b.vx) * 0.45;
            } else if (bDragged) {
              a.y += dir * overlapY;
              a.vy = b.vy * 0.72 + dir * 50;
              a.vx += (b.vx - a.vx) * 0.45;
            } else {
              a.y += dir * overlapY * 0.5;
              b.y -= dir * overlapY * 0.5;
              const relVy = a.vy - b.vy;
              const impulse = relVy * 0.55;
              a.vy -= impulse;
              b.vy += impulse;
            }
          }

          a.x = clamp(a.x, PAD_X, Math.max(PAD_X, stageW - PAD_X - a.w));
          b.x = clamp(b.x, PAD_X, Math.max(PAD_X, stageW - PAD_X - b.w));
          a.y = Math.min(a.y, FLOOR_Y - a.h);
          b.y = Math.min(b.y, FLOOR_Y - b.h);
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        applyCardDOM(i, true);
      }

      if (moving) {
        physicsRaf = window.requestAnimationFrame(step);
      } else {
        physicsRaf = 0;
      }
    };

    const triggerDrop = () => {
      measureStage();
      active = true;
      const isCompact = stageW < 768;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        let startX: number;
        if (isCompact) {
          const col = i % 2;
          const colCenter = col === 0 ? stageW * 0.27 : stageW * 0.73;
          startX = clamp(colCenter - b.w / 2, 12, Math.max(12, stageW - 12 - b.w));
        } else {
          const slotCenter = ((i + 0.5) / bodies.length) * stageW;
          startX = clamp(slotCenter - b.w / 2, 16, Math.max(16, stageW - 16 - b.w));
        }

        b.x = startX;
        b.y = -b.h - 40 - i * 115;
        b.vx = (i % 2 === 0 ? 1 : -1) * (24 + i * 10);
        b.vy = 140 + i * 35;
        b.rot = (i % 2 === 0 ? -1 : 1) * (5 + i * 1.5);
        b.vRot = (i % 2 === 0 ? 1 : -1) * 18;
        b.z = 10 + i;
        applyCardDOM(i, true);
      }

      if (physicsRaf) {
        window.cancelAnimationFrame(physicsRaf);
        physicsRaf = 0;
      }
      startLoop();
    };

    const reset = () => {
      active = false;
      drag.idx = -1;
      drag.pointerId = -1;
      if (physicsRaf) {
        window.cancelAnimationFrame(physicsRaf);
        physicsRaf = 0;
      }
      for (let i = 0; i < bodies.length; i++) {
        bodies[i].y = -500;
        applyCardDOM(i, false);
      }
    };

    const onPointerDownCard = (idx: number, e: ReactPointerEvent<HTMLDivElement>) => {
      if (!active) return;
      const stage = bentoStageRef.current;
      if (!stage) return;
      e.preventDefault();
      e.stopPropagation();

      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const b = bodies[idx];

      drag.idx = idx;
      drag.pointerId = e.pointerId;
      drag.offsetX = px - b.x;
      drag.offsetY = py - b.y;
      drag.targetX = b.x;
      drag.targetY = b.y;
      drag.lastX = px;
      drag.lastY = py;
      drag.lastMoveTime = performance.now();
      drag.vx = 0;
      drag.vy = 0;
      b.z = ++topZ;
      applyCardDOM(idx, true);
      startLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (drag.idx === -1 || e.pointerId !== drag.pointerId) return;
      const stage = bentoStageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      const now = performance.now();
      const dt = Math.max(0.008, (now - drag.lastMoveTime) / 1000);

      drag.vx = clamp((px - drag.lastX) / dt, -1800, 1800);
      drag.vy = clamp((py - drag.lastY) / dt, -1800, 1800);
      drag.lastX = px;
      drag.lastY = py;
      drag.lastMoveTime = now;
      drag.targetX = px - drag.offsetX;
      drag.targetY = py - drag.offsetY;
      startLoop();
    };

    const releaseCard = (e: PointerEvent) => {
      if (drag.idx === -1 || e.pointerId !== drag.pointerId) return;
      const b = bodies[drag.idx];
      const stale = performance.now() - drag.lastMoveTime > 90;
      b.vx = stale ? 0 : drag.vx * 0.85;
      b.vy = stale ? 0 : drag.vy * 0.85;
      b.vRot = clamp(b.vx * 0.04, -45, 45);
      drag.idx = -1;
      drag.pointerId = -1;
      startLoop();
    };

    const onStageResize = () => {
      if (!active) return;
      measureStage();
      startLoop();
    };

    bentoPhysicsRef.current = { triggerDrop, reset, onPointerDownCard };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", releaseCard);
    window.addEventListener("pointercancel", releaseCard);
    window.addEventListener("resize", onStageResize, { passive: true });

    return () => {
      bentoPhysicsRef.current = null;
      if (physicsRaf) window.cancelAnimationFrame(physicsRaf);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", releaseCard);
      window.removeEventListener("pointercancel", releaseCard);
      window.removeEventListener("resize", onStageResize);
    };
  }, []);

  const cycleWork = () => {
    setActiveCard((prev) => (prev + 1) % RECENT_WORK.length);
  };

  const orderedCards = RECENT_WORK.map(
    (_, idx) => RECENT_WORK[(activeCard + idx) % RECENT_WORK.length],
  );

  return (
    <main className="flex flex-1 flex-col bg-white">
      <Navbar isLightBg={isWhiteBg} hideLogo={logoInFlight} />

      {/* Scroll Stage: Deep Green Hero with Dripping Liquid Bottom -> Warm Cream 8-Card Pinwheel */}
      <section
        ref={stageRef}
        className="relative mb-[15px] h-[225vh] w-full overflow-x-clip bg-[#FFFFFF] text-slate-950"
      >
        <div
          id="work"
          aria-hidden="true"
          className="pointer-events-none absolute top-[125vh] left-0 h-px w-px"
        />

        <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#FFFFFF]">
          {/* LOWER LAYER (Revealed under the dripping green hero): White Pinwheel Section */}
          <div
            ref={pinwheelUiRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between px-4 pt-14 pb-8 will-change-opacity sm:px-8 sm:pt-16 lg:px-14"
          >
            {/* Top Heading */}
            <div className="relative flex w-full max-w-[1360px] items-start justify-center">
              <div className="mx-auto text-center">
                <h2 className="text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-[#163828] uppercase">
                  <BlurText
                    as="span"
                    text="DESIGN THAT"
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
                  <BlurText
                    as="span"
                    text="CONVERTS"
                    effect="blur"
                    animateBy="words"
                    direction="top"
                    staggerFrom="start"
                    trigger="view"
                    delay={160}
                    stepDuration={0.35}
                    blur={8}
                    distance={30}
                    className="justify-center"
                  />
                </h2>
              </div>
            </div>

            <div className="h-4" aria-hidden="true" />
          </div>

          {/* Center Badge pinned to exact center of the 8-card circle formation */}
          <div
            ref={pinwheelCenterRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center will-change-opacity"
          >
            <div
              style={{
                transform: `translate3d(0, ${isMobile ? 38 : 62}px, 0)`,
              }}
              className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32"
            >
              <div className="flex flex-col items-center justify-center text-center">
                <span className="text-base leading-none font-semibold tracking-tight text-[#163828] uppercase sm:text-xl">
                  100+
                </span>
                <span className="mt-1 text-[9px] leading-none font-semibold tracking-[0.1em] text-[#163828]/70 uppercase sm:text-[10px]">
                  LAUNCHES
                </span>
              </div>
            </div>
          </div>

          {/* UPPER LAYER: Deep Forest Green Hero + Organic Dripping Liquid Bottom */}
          <div
            ref={heroLayerRef}
            className="absolute inset-x-0 top-0 z-20 flex h-screen w-full flex-col justify-start bg-[#143728] px-5 pt-20 pb-8 text-white will-change-transform sm:px-8 lg:justify-center lg:px-14 lg:pt-20 lg:pb-10"
          >
            <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Spacer for the fanned card stack on mobile & desktop */}
              <div className="flex flex-col justify-center lg:col-span-6 lg:min-h-[420px]">
                <div
                  className="h-[245px] sm:h-[280px] lg:h-[310px]"
                  aria-hidden="true"
                />
              </div>

              {/* Right Column: Massive Stacked Headline + Comic Burst + Subtitle + Yellow CTA */}
              <div className="relative mt-20 sm:mt-24 lg:col-span-6 lg:mt-0">
                <h1 className="text-[clamp(2.85rem,7.2vw,5.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] uppercase select-none">
                  <BlurText
                    as="span"
                    text="WEBSITES"
                    effect="blur"
                    animateBy="letters"
                    direction="top"
                    staggerFrom="start"
                    trigger="load"
                    delay={55}
                    stepDuration={0.35}
                    blur={10}
                    distance={35}
                    className="text-[#F4EFE6]"
                  />
                  <span className="flex flex-wrap gap-x-2.5 lg:block">
                    <BlurText
                      as="span"
                      text="THAT"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={65}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#8FA59A]"
                    />
                    <BlurText
                      as="span"
                      text="MOVE"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={75}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#F4EFE6]"
                    />
                  </span>
                  <span className="relative inline-flex items-start">
                    <BlurText
                      as="span"
                      text="BRANDS"
                      effect="blur"
                      animateBy="letters"
                      direction="top"
                      staggerFrom="start"
                      trigger="load"
                      delay={85}
                      stepDuration={0.35}
                      blur={10}
                      distance={35}
                      className="text-[#F4EFE6]"
                    />
                    {/* Decorative Red Comic Burst Wedges at Top-Right of BRANDS */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 110 110"
                      className="pointer-events-none absolute -top-10 -right-11 h-14 w-14 sm:-top-14 sm:-right-20 sm:h-24 sm:w-24"
                    >
                      <polygon
                        points="22,84 52,14 78,24 28,88"
                        fill="#E52421"
                        stroke="#0B0C0E"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      <polygon
                        points="34,92 86,44 102,68 38,96"
                        fill="#E52421"
                        stroke="#0B0C0E"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  We craft motion-first websites, bold identities, and digital
                  flagships that make people feel something—and act on it.
                </p>

                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#E8BD24] px-6 text-xs font-semibold tracking-tight text-slate-950 shadow-md transition hover:bg-[#F0C83B]"
                  >
                    <span>Start a project</span>
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={14}
                      strokeWidth={2.2}
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* MOBILE: Bottom Horizontal Recent Work Carousel */}
            <div className="relative z-20 -mx-5 mt-6 flex flex-col gap-2.5 sm:-mx-8 lg:hidden">
              <div className="px-5 sm:px-8">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-white/75 uppercase">
                  RECENT WORK
                </p>
              </div>

              <div className="flex w-full gap-3 overflow-x-auto px-5 pb-1 sm:px-8">
                {orderedCards.map((item) => (
                  <button
                    key={`mobile-work-${item.id}`}
                    type="button"
                    onClick={cycleWork}
                    className="flex min-w-[78vw] max-w-[310px] shrink-0 cursor-pointer items-center gap-3 rounded-2xl bg-white p-2 text-left"
                  >
                    <span className="relative block aspect-[16/10] w-[104px] shrink-0 overflow-hidden rounded-xl bg-slate-950">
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
                          sizes="110px"
                          className="object-cover"
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[10px] font-semibold tracking-[0.08em] text-slate-400 uppercase">
                        {item.client}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-xs leading-snug font-medium text-slate-900">
                        {item.summary}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* DESKTOP: Bottom-Right Stacked Recent Work Cards + CTA */}
            <div
              onMouseEnter={() => setCardsHovered(true)}
              onMouseLeave={() => setCardsHovered(false)}
              className="hidden lg:absolute lg:right-6 lg:bottom-6 lg:z-20 lg:flex lg:w-[328px] lg:flex-col lg:gap-2.5"
            >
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
                        className={`absolute inset-x-0 bottom-0 flex h-[94px] w-full origin-bottom cursor-pointer items-center gap-3.5 rounded-2xl p-2.5 text-left transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${zClass} ${cardBg}`}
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
                        <span className="min-w-0 flex-1">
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
                    ? "bg-[#DC4A20] hover:bg-[#C63F18]"
                    : "bg-[#141619] hover:bg-black"
                }`}
              >
                <span>EXPLORE OUR RECENT WORK</span>
                <HugeiconsIcon icon={ArrowRight02Icon} size={14} />
              </button>
            </div>

            {/* Organic Melted / Dripping Liquid Bottom Edge */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 210"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-full right-0 left-0 -mt-px h-[120px] w-full text-[#143728] sm:h-[165px] lg:h-[205px]"
            >
              <path
                fill="currentColor"
                d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
              />
            </svg>
          </div>

          {/* SHARED MORPHING LAYER: 8 White-Bordered Cards moving from Hero Fan -> Centered Pinwheel */}
          <div className="pointer-events-none absolute inset-0 z-[25] flex items-center justify-center">
            {HERO_PINWHEEL_CARDS.map((card, idx) => (
                <div
                  key={card.id}
                  ref={(el) => {
                    pinwheelCardRefs.current[idx] = el;
                  }}
                  style={{
                    opacity: card.inInitialFan ? 1 : 0,
                    zIndex: card.inInitialFan ? 20 - idx : 10 + idx,
                  }}
                  className="absolute h-[210px] w-[154px] overflow-hidden rounded-2xl border-[5px] border-white bg-slate-950 shadow-[0_22px_50px_rgba(15,23,42,0.22)] will-change-[transform,opacity] sm:h-[245px] sm:w-[180px] lg:h-[399px] lg:w-[291px]"
                >
                  <Image
                    src={card.image}
                    alt={`${card.views} views`}
                    fill
                    sizes="200px"
                    className={`object-cover ${card.imageClassName ?? "object-center"}`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                  />
                  <div className="relative z-10 flex h-full flex-col justify-end p-3 text-white">
                    <span className="text-[9px] font-medium text-white/75">
                      Impact
                    </span>
                    <span className="text-sm font-semibold tracking-tight sm:text-base">
                      {card.views}
                    </span>
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Traveling Logo Overlay (Smooth flight: top-left -> orange center -> top-left) */}
      <div
        ref={logoFlightRef}
        aria-hidden="true"
        style={{ opacity: 0, visibility: "hidden" }}
        className="pointer-events-none fixed top-1/2 left-1/2 z-30 origin-center will-change-transform"
      >
        <div className="relative aspect-[255/76] w-full">
          <Image
            ref={logoDarkRef}
            src="/DNC%20logo.svg"
            alt=""
            fill
            unoptimized
            className="object-contain brightness-0"
          />
          <div
            ref={logoOrangeRef}
            style={{
              opacity: 0,
              backgroundColor: "#DC4A20",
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
            ref={logoWhiteRef}
            style={{
              opacity: 0,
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

      {/* Below-Video Stage: About Logo Showcase -> Orange Projects -> White Bento Grid */}
      <section
        ref={aboutRef}
        id="about"
        className="relative mt-[15px] mb-[15px] h-[760vh] w-full overflow-x-clip bg-white text-slate-950"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Layer 1: White About Section (Shakes slightly & cracks from center on logo punch) */}
          <div
            ref={aboutShakeRef}
            className="relative flex h-full w-full flex-col justify-between px-6 pt-20 pb-8 will-change-transform sm:px-10 sm:pt-24 sm:pb-10 lg:px-14 lg:pt-8 lg:pb-12"
          >
            {/* Natural Cracked White Surface Overlay (radiates organically from impact center) */}
            <div
              ref={crackOverlayRef}
              aria-hidden="true"
              style={{
                opacity: 0,
                clipPath: "circle(0% at 50% 50%)",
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
              ref={aboutTopTextRef}
              style={{ opacity: 0, pointerEvents: "none" }}
              className="relative z-10 max-w-xl will-change-transform"
            >
              <h2 className="text-[clamp(2rem,4.4vw,3.65rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-slate-950">
                <BlurText
                  as="span"
                  text="Your vision"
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
                  text="grew wings."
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
                  text="Your site didn't."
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
              ref={aboutBottomTextRef}
              style={{ opacity: 0, pointerEvents: "none" }}
              className="relative z-10 self-end will-change-transform lg:mr-[4vw] lg:mb-6"
            >
              <p className="max-w-[270px] text-sm leading-relaxed font-normal text-slate-600 sm:text-[15px]">
                We bridge the heart-racing gap between who you&apos;ve become
                and how the world feels you online.
              </p>
              <a
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 border-b border-slate-950 pb-1 text-sm font-semibold tracking-tight text-slate-950 transition hover:opacity-70"
              >
                <span>Meet the minds behind it</span>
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
            ref={orangeLayerRef}
            style={{
              transform: "translate3d(100%, 0, 0)",
              opacity: 1,
              pointerEvents: "none",
            }}
            className="absolute inset-0 z-20 flex flex-col justify-center overflow-hidden bg-[#DC4A20] px-6 pt-20 pb-10 text-white will-change-[transform,opacity] sm:px-10 sm:pt-24 lg:px-14 lg:pt-24"
          >
            <div className="w-full overflow-visible">
              <div
                ref={horizontalTrackRef}
                className="flex w-max items-center gap-10 will-change-transform sm:gap-12 lg:gap-16"
              >
                {/* Heading moves smoothly with the cards from right to left */}
                <div className="w-[74vw] max-w-[300px] shrink-0 sm:w-[290px]">
                  <h2 className="text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">
                    <BlurText
                      as="span"
                      text="Still"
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
                      text="speechless."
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
                  <p className="mt-4 max-w-[250px] text-sm leading-relaxed text-white/85">
                    Four moments where brave founders handed us a blank canvas—and
                    watched everything shift.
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
                        <span className="absolute right-4 -bottom-4 z-10 -rotate-3 bg-white px-4 py-1.5 text-sm font-black tracking-[-0.02em] text-[#DC4A20] uppercase shadow-lg sm:text-base">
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
            ref={bentoLayerRef}
            style={{
              opacity: 0,
              pointerEvents: "none",
            }}
            className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-transparent px-4 pt-20 pb-6 sm:px-6 lg:px-10 lg:pt-24 lg:pb-8"
          >
            {/* Centered Display Text Behind Bento Cards */}
            <div
              ref={bentoTitleRef}
              style={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center px-6 text-center will-change-[transform,opacity]"
            >
              <h2 className="text-[clamp(2.5rem,7.2vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-slate-950 uppercase">
                <BlurText
                  as="span"
                  text="100+ STORIES"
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
                  text="CRAFTED WITH"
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
                  text="SOUL"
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

            {/* Gravity Physics Stage for 4 Draggable Trust Bento Cards */}
            <div
              ref={bentoStageRef}
              className="absolute inset-0 z-10 overflow-hidden"
            >
              {BENTO_CARDS.map((card, idx) => (
                <div
                  key={card.id}
                  ref={(el) => {
                    bentoCardRefs.current[idx] = el;
                  }}
                  onPointerDown={(e) =>
                    bentoPhysicsRef.current?.onPointerDownCard(idx, e)
                  }
                  style={{ opacity: 0, touchAction: "none" }}
                  className={`group absolute top-0 left-0 flex min-h-[145px] w-[166px] cursor-grab flex-col justify-between overflow-hidden rounded-2xl p-4 select-none will-change-[transform,opacity] active:cursor-grabbing sm:min-h-[195px] sm:w-[250px] sm:rounded-3xl sm:p-6 lg:w-[285px] lg:p-7 ${card.bgClass} ${card.textClass}`}
                >
                  <span
                    className={`text-[9px] font-semibold tracking-[0.12em] uppercase sm:text-[10px] ${card.eyebrowClass}`}
                  >
                    {card.eyebrow}
                  </span>

                  <div className="mt-4 sm:mt-6">
                    <p
                      className={`text-[clamp(1.85rem,3.6vw,3.15rem)] leading-none font-semibold tracking-[-0.04em] ${card.figureClass}`}
                    >
                      {card.figure}
                    </p>
                    <h3 className="mt-1.5 text-sm font-semibold tracking-tight sm:mt-2 sm:text-base lg:text-lg">
                      {card.label}
                    </h3>
                    <p
                      className={`mt-1 max-w-xs text-[11px] leading-relaxed sm:text-xs ${card.descClass}`}
                    >
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Top-Right CTA */}
            <div
              ref={bentoCtaRef}
              style={{ opacity: 0 }}
              className="absolute top-24 right-5 z-20 will-change-[transform,opacity] sm:right-8 lg:top-28 lg:right-12"
            >
              <Link
                href="/work"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white shadow-md transition hover:bg-black"
              >
                <span>Explore the archive</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={14}
                  strokeWidth={2}
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BlogsSection />

      <div className="relative z-20 mt-[15px] mb-[15px]">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
