"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

/*
 * Shared animated hero used by the Work, Services and Blogs pages.
 *
 * Class hooks animated here:
 *   .hero-word       headline word, letters rise in        .hero-pill  width grows in
 *   .hero-underline  underline draws in                    .hero-pop   pops in
 *   .hero-spin       spins forever                         .hero-fade  fades up
 */
gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const DOTS = "radial-gradient(currentColor 1px, transparent 1.5px)";

// Position, resting tilt, parallax depth and scroll-scatter side of each floating item.
const SLOTS = [
  { position: "top-[22%] left-[3%] xl:left-[5%]", rotate: -9, depth: 26, side: -1 },
  { position: "bottom-[2%] left-[2%] xl:left-[10%]", rotate: 6, depth: -18, side: -1 },
  { position: "top-[21%] right-[3%] xl:right-[5%]", rotate: 8, depth: -24, side: 1 },
  { position: "bottom-[3%] right-[2%] xl:right-[9%]", rotate: -6, depth: 20, side: 1 },
];
export const heroLineClass =
  "-my-[0.06em] flex items-center justify-center gap-x-[0.24em] overflow-hidden py-[0.06em]";
export const heroWordClass = "hero-word inline-block whitespace-nowrap";

const MouseContext = createContext<{
  x: MotionValue<number>;
  y: MotionValue<number>;
} | null>(null);

/** White framed card with a label, linking to a page. Sits inside a HeroFloat. */
export function HeroCard({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      draggable={false}
      className="block rounded-2xl bg-white p-1.5 shadow-[0_18px_44px_rgba(5,4,15,0.42)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
    >
      <div className="relative aspect-[16/10] w-[138px] overflow-hidden rounded-xl xl:w-[184px]">
        {children}
      </div>
      <div className="flex w-[138px] items-center justify-between gap-2 px-1.5 pt-1.5 pb-0.5 text-[#141619] xl:w-[184px]">
        <span className="truncate text-[11px] font-semibold tracking-tight">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </div>
    </Link>
  );
}

/** Draggable floating item placed in one of the four hero corners (lg and up). */
export function HeroFloat({
  slot,
  children,
}: {
  slot: 0 | 1 | 2 | 3;
  children: ReactNode;
}) {
  const mouse = useContext(MouseContext);
  if (!mouse) throw new Error("HeroFloat must be used inside HeroShell");
  const { position, rotate, depth, side } = SLOTS[slot];
  const x = useTransform(mouse.x, [-1, 1], [-depth, depth]);
  const y = useTransform(mouse.y, [-1, 1], [-depth * 0.7, depth * 0.7]);
  const dragged = useRef(false);

  return (
    // Layers: scroll scatter (GSAP) > deal-in (GSAP) > idle float (GSAP) > parallax + drag (Motion)
    <div
      data-side={side}
      className={`hero-scatter absolute z-10 hidden hover:z-30 lg:block ${position}`}
    >
      <div className="hero-deal">
        <div className="hero-float">
          <motion.div style={{ x, y }}>
            <motion.div
              drag
              dragSnapToOrigin
              dragElastic={0.6}
              initial={{ rotate }}
              whileHover={{ rotate: 0, scale: 1.14 }}
              whileTap={{ scale: 1.04 }}
              whileDrag={{ rotate: rotate * 1.5, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              onPointerDown={() => {
                dragged.current = false;
              }}
              onDragStart={() => {
                dragged.current = true;
              }}
              onClickCapture={(e) => {
                // A drag should not follow the link.
                if (dragged.current) {
                  e.preventDefault();
                  dragged.current = false;
                }
              }}
              className="group cursor-grab active:cursor-grabbing"
            >
              {children}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/** Phones / tablets: three fanned previews shown instead of the floating items. */
export function HeroFan({
  items,
}: {
  items: { href: string; label: string; node: ReactNode }[];
}) {
  return (
    <div className="mt-7 flex justify-center -space-x-4 lg:hidden">
      {items.slice(0, 3).map((item, idx) => (
        <div
          key={item.href}
          className={`hero-thumb ${idx === 1 ? "relative z-10" : ""}`}
        >
          <Link
            href={item.href}
            aria-label={item.label}
            className={`block rounded-xl bg-white p-1 shadow-lg ${["-rotate-6", "-translate-y-1.5", "rotate-6"][idx]}`}
          >
            <div className="relative aspect-[16/10] w-[108px] overflow-hidden rounded-lg sm:w-[150px]">
              {item.node}
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

export interface PageHeroProps {
  /** Called when the navbar moves on to / off the light area below the hero. */
  onLightBgChange: (isLight: boolean) => void;
  onExplore: () => void;
}

interface HeroShellProps extends PageHeroProps {
  /** Background, highlight and cursor-glow colours. */
  bg: string;
  accent: string;
  glow: string;
  eyebrow: string;
  /** Accessible headline; `headline` is the decorated visual version. */
  title: string;
  headline: ReactNode;
  description: string;
  cta: string;
  /** How the floating items enter. */
  deal?: "center" | "drop" | "flip";
  floating: ReactNode;
  mobilePreview?: ReactNode;
  /** Extra page-specific GSAP animations; pass a module-level function. */
  animate?: (hero: HTMLElement) => void;
}

export default function HeroShell({
  bg,
  accent,
  glow,
  eyebrow,
  title,
  headline,
  description,
  cta,
  deal = "center",
  floating,
  mobilePreview,
  animate,
  onLightBgChange,
  onExplore,
}: HeroShellProps) {
  const heroRef = useRef<HTMLElement>(null);

  // Pointer: -1..1 for parallax, px for the spotlight.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseX = useSpring(rawX, { stiffness: 110, damping: 20 });
  const mouseY = useSpring(rawY, { stiffness: 110, damping: 20 });
  const copyX = useTransform(mouseX, [-1, 1], [-7, 7]);
  const copyY = useTransform(mouseY, [-1, 1], [-5, 5]);
  const spotX = useTransform(mouseX, [-1, 1], ["0%", "100%"]);
  const spotY = useTransform(mouseY, [-1, 1], ["0%", "100%"]);
  const spotMask = useMotionTemplate`radial-gradient(300px circle at ${spotX} ${spotY}, black, transparent)`;
  const spotGlow = useMotionTemplate`radial-gradient(460px circle at ${spotX} ${spotY}, ${glow}, transparent)`;

  // Magnetic CTA
  const rawMagX = useMotionValue(0);
  const rawMagY = useMotionValue(0);
  const magX = useSpring(rawMagX, { stiffness: 220, damping: 14 });
  const magY = useSpring(rawMagY, { stiffness: 220, damping: 14 });

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set(((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1);
    rawY.set(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
  };

  useEffect(() => {
    const update = () => {
      if (heroRef.current)
        onLightBgChange(heroRef.current.getBoundingClientRect().bottom <= 88);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [onLightBgChange]);

  useGSAP(
    () => {
      const hero = heroRef.current;
      if (!hero) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const has = (selector: string) => !!hero.querySelector(selector);
        const split = SplitText.create(".hero-word", {
          type: "chars",
          aria: "none",
        });

        // 1. Entrance
        const heroRect = hero.getBoundingClientRect();
        const toCenter = (axis: "x" | "y") => (_: number, el: Element) => {
          const r = el.getBoundingClientRect();
          return axis === "x"
            ? heroRect.left + heroRect.width / 2 - (r.left + r.width / 2)
            : heroRect.top + heroRect.height / 2 - (r.top + r.height / 2);
        };

        const dealVars: Record<typeof deal, gsap.TweenVars> = {
          center: {
            x: toCenter("x"),
            y: toCenter("y"),
            scale: 0.2,
            rotate: () => gsap.utils.random(-50, 50),
            duration: 1.15,
            ease: "back.out(1.25)",
          },
          drop: {
            y: -420,
            rotate: (i: number) => (i % 2 ? 35 : -35),
            duration: 1.3,
            ease: "bounce.out",
          },
          flip: {
            transformPerspective: 900,
            rotateY: (i: number) => (i < 2 ? -110 : 110),
            x: (i: number) => (i < 2 ? -180 : 180),
            duration: 1.2,
            ease: "power3.out",
          },
        };

        const intro = gsap
          .timeline({ delay: 0.3, defaults: { ease: "power4.out" } })
          .from(".hero-eyebrow", { y: -16, autoAlpha: 0, duration: 0.6 })
          .from(
            split.chars,
            {
              yPercent: 115,
              rotate: 10,
              transformOrigin: "0% 100%",
              duration: 0.9,
              stagger: 0.022,
            },
            0.05,
          )
          .from(
            ".hero-fade",
            { y: 22, autoAlpha: 0, duration: 0.7, stagger: 0.1 },
            0.75,
          )
          .from(
            ".hero-deal",
            {
              ...dealVars[deal],
              autoAlpha: 0,
              stagger: 0.09,
            },
            0.5,
          )
          .from(
            ".hero-drip-path",
            { scaleY: 0, duration: 1.6, ease: "elastic.out(1, 0.55)" },
            0.1,
          );

        // Optional decorations
        const introIf = (
          selector: string,
          vars: gsap.TweenVars,
          position: number,
        ) => {
          if (has(selector)) intro.from(selector, vars, position);
        };
        introIf(".hero-pill", { width: 0, duration: 0.9, ease: "back.out(1.6)" }, 0.45);
        introIf(
          ".hero-underline",
          { scaleX: 0, transformOrigin: "left", duration: 0.7 },
          0.95,
        );
        introIf(
          ".hero-thumb",
          { y: 50, scale: 0.5, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "back.out(1.7)" },
          0.9,
        );
        introIf(
          ".hero-pop",
          { scale: 0, rotate: -180, duration: 0.9, ease: "back.out(2)" },
          1.2,
        );

        // 2. Idle loops
        gsap.utils.toArray<HTMLElement>(".hero-float").forEach((el, i) => {
          gsap.to(el, {
            y: i % 2 ? 11 : -11,
            rotate: i % 2 ? 1.8 : -1.8,
            duration: 2.6 + i * 0.35,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
        if (has(".hero-spin"))
          gsap.to(".hero-spin", {
          rotate: 360,
          duration: 16,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });

        // Droplets falling from the drip tips
        gsap.utils.toArray<HTMLElement>(".hero-drop").forEach((el, i) => {
          gsap
            .timeline({ repeat: -1, repeatDelay: 2.4 + i * 1.3, delay: 2.5 + i * 1.7 })
            .fromTo(
              el,
              { y: -8, scale: 0, autoAlpha: 1 },
              { y: 6, scale: 1, duration: 0.9, ease: "power1.out" },
            )
            .to(el, { y: 34, scaleX: 0.75, scaleY: 1.3, duration: 0.5, ease: "power2.in" })
            .to(el, { autoAlpha: 0, duration: 0.15 }, "-=0.15");
        });

        // 3. Scroll: cards scatter, copy recedes, drip stretches
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        scroll
          .to(
            ".hero-scatter",
            {
              x: (_, el: HTMLElement) => Number(el.dataset.side) * 240,
              y: -50,
              rotate: (_, el: HTMLElement) => Number(el.dataset.side) * 22,
            },
            0,
          )
          .to(".hero-copy", { y: 90, scale: 0.93, opacity: 0.15 }, 0)
          .to(".hero-drip", { scaleY: 1.4 }, 0);

        // 4. Page-specific extras
        animate?.(hero);

        return () => split.revert();
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      style={{ "--hero-bg": bg, "--hero-accent": accent } as CSSProperties}
      className="relative z-20 mb-[15px] flex w-full flex-col items-center justify-center overflow-x-clip bg-(--hero-bg) px-5 pt-24 pb-10 text-white sm:px-8 sm:pb-8 lg:px-14"
    >
      {/* Dot grid that lights up around the cursor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
      >
        <motion.div className="absolute inset-0" style={{ background: spotGlow }} />
        <div
          className="absolute inset-0 text-white/[0.07]"
          style={{ backgroundImage: DOTS, backgroundSize: "26px 26px" }}
        />
        <motion.div
          className="absolute inset-0 text-(--hero-accent) opacity-45"
          style={{
            backgroundImage: DOTS,
            backgroundSize: "26px 26px",
            maskImage: spotMask,
            WebkitMaskImage: spotMask,
          }}
        />
      </div>

      <MouseContext value={{ x: mouseX, y: mouseY }}>{floating}</MouseContext>

      {/* Centered copy */}
      <div className="hero-copy relative z-20">
        <motion.div
          style={{ x: copyX, y: copyY }}
          className="mx-auto flex max-w-[1120px] flex-col items-center text-center"
        >
          <div className="hero-eyebrow mb-4 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-xs">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 180, 360], scale: [1, 1.18, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="h-3.5 w-3.5 text-(--hero-accent)"
              fill="currentColor"
            >
              <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" />
            </motion.svg>
            <span>{eyebrow}</span>
          </div>

          <h1
            aria-label={title}
            className="text-[clamp(2.3rem,min(5.4vw,8.4svh),4.5rem)] leading-[0.93] font-semibold tracking-[-0.045em] uppercase select-none"
          >
            {headline}
          </h1>

          <p className="hero-fade mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
            {description}
          </p>

          <div className="hero-fade mt-5">
            <motion.button
              type="button"
              onClick={onExplore}
              style={{ x: magX, y: magY }}
              whileTap={{ scale: 0.95 }}
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse") return;
                const r = e.currentTarget.getBoundingClientRect();
                rawMagX.set((e.clientX - r.left - r.width / 2) * 0.3);
                rawMagY.set((e.clientY - r.top - r.height / 2) * 0.4);
              }}
              onPointerLeave={() => {
                rawMagX.set(0);
                rawMagY.set(0);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-(--hero-accent) px-5 py-2.5 text-xs font-semibold text-(--hero-bg) transition-colors hover:bg-white"
            >
              <span>{cta}</span>
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                ↓
              </motion.span>
            </motion.button>
          </div>

          {mobilePreview}
        </motion.div>
      </div>

      {/* Dripping bottom edge + droplets */}
      <div
        aria-hidden="true"
        className="hero-drip pointer-events-none absolute top-full right-0 left-0 -mt-px h-[70px] origin-top text-(--hero-bg) sm:h-[85px] lg:h-[100px]"
      >
        <svg
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="hero-drip-path h-full w-full origin-top"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
          />
        </svg>
        {["top-[88%] left-[21.5%]", "top-[72%] left-[51.5%]", "top-[66%] left-[75%]"].map(
          (position) => (
            <span
              key={position}
              className={`hero-drop invisible absolute h-3 w-3 rounded-full bg-current ${position}`}
            />
          ),
        )}
      </div>
    </section>
  );
}
