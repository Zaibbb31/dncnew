"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SERVICES_DATA } from "../lib/services";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STAR_PATH =
  "M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z";

/* ------------------------------------------------------------------ */
/* 100+ : one hundred tiles that flip between pixel-art patterns       */
/* ------------------------------------------------------------------ */

const TILE_OFF = "#1B2C96";
const TILE_COLORS: Record<string, string> = {
  ".": TILE_OFF,
  Y: "#FFD23F",
  D: "#141619",
  P: "#F2A7C8",
};
const BAND_COLORS = ["#FFD23F", "#F2A7C8", "#FFFFFF", "#DC4A20", "#6EE7B7"];
const SMILE = [
  "..........",
  "...YYYY...",
  "..YYYYYY..",
  ".YYDYYDYY.",
  ".YYDYYDYY.",
  ".YYYYYYYY.",
  ".YDYYYYDY.",
  "..YDDDDY..",
  "...YYYY...",
  "..........",
];
const ARROW = [
  "..........",
  "..PPPPPPP.",
  "..PPPPPPP.",
  "......PPP.",
  ".....PPPP.",
  "....PPPPP.",
  "...PPP.PP.",
  "..PPP..PP.",
  ".PPP...PP.",
  "..........",
];
const toColors = (rows: string[]) =>
  rows.flatMap((row) => [...row].map((cell) => TILE_COLORS[cell]));
const BANDS = Array.from(
  { length: 100 },
  (_, i) => BAND_COLORS[(Math.floor(i / 10) + (i % 10)) % BAND_COLORS.length],
);
const TILE_PATTERNS = [BANDS, toColors(SMILE), toColors(ARROW)];

function TilesArt() {
  return (
    <div className="grid aspect-square h-full grid-cols-10 gap-[3px]">
      {BANDS.map((color, i) => (
        <span
          key={i}
          data-tile={i}
          className="nb-tile rounded-[3px]"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 50+ : fifty shapes growing in a sunflower spiral                    */
/* ------------------------------------------------------------------ */

const SEED_COLORS = ["#143728", "#DC4A20", "#263BBF", "#F27FB2", "#FFFFFF"];
const SEEDS = Array.from({ length: 50 }, (_, i) => {
  const radius = 11.6 * Math.sqrt(i + 0.6);
  const angle = i * 2.399963;
  return {
    x: Number((radius * Math.cos(angle)).toFixed(2)),
    y: Number((radius * Math.sin(angle)).toFixed(2)),
    color: SEED_COLORS[i % SEED_COLORS.length],
    shape: i % 4,
    size: Number((5.6 + (i / 50) * 3.2).toFixed(2)),
  };
});

function SeedShape({ shape, size, color }: { shape: number; size: number; color: string }) {
  if (shape === 0) return <circle r={size} fill={color} />;
  if (shape === 1)
    return (
      <rect x={-size} y={-size} width={size * 2} height={size * 2} rx={size * 0.35} fill={color} />
    );
  if (shape === 2)
    return (
      <path
        d={STAR_PATH}
        fill={color}
        transform={`scale(${(size / 9).toFixed(3)}) translate(-12 -12)`}
      />
    );
  return <path d={`M${-size} 0a${size} ${size} 0 0 1 ${size * 2} 0Z`} fill={color} />;
}

function SeedsArt() {
  return (
    <svg viewBox="-96 -96 192 192" className="h-full w-full overflow-visible">
      <g className="nb-flower">
        {SEEDS.map((seed, i) => (
          <g key={i} transform={`translate(${seed.x} ${seed.y})`}>
            <g className="nb-push">
              <g className="nb-seed">
                <SeedShape {...seed} />
              </g>
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 1 : the mascot, keeping an eye on a pixel                           */
/* ------------------------------------------------------------------ */

function MascotArt() {
  return (
    <svg viewBox="0 0 300 270" className="nb-mascot h-full w-full overflow-visible">
      <g fill="#3BA9E5" stroke="#3BA9E5" strokeLinecap="round">
        <path d="M118 215v32M182 215v32" strokeWidth="36" />
        <path d="M98 256h28M174 256h28" strokeWidth="24" />
        <g className="nb-arm-l">
          <path d="M72 160L30 112" strokeWidth="27" />
          <path d="M30 110L16 94M31 108L31 86M34 110L48 94" strokeWidth="10" />
        </g>
        <g className="nb-arm-r">
          <path d="M228 160L270 112" strokeWidth="27" />
          <path d="M270 110L284 94M269 108L269 86M266 110L252 94" strokeWidth="10" />
        </g>
        <circle cx="88" cy="58" r="23" stroke="none" />
        <circle cx="212" cy="58" r="23" stroke="none" />
        <circle cx="150" cy="140" r="98" stroke="none" />
      </g>
      {[112, 188].map((cx) => (
        <g key={cx} className="nb-eye">
          <circle cx={cx} cy="104" r="31" fill="#FFFFFF" />
          <circle className="nb-pupil" cx={cx} cy="104" r="12.5" fill="#141619" />
        </g>
      ))}
      <path d="M108 160q42 26 84 0" fill="none" stroke="#17639C" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Number with rolling digits                                          */
/* ------------------------------------------------------------------ */

function RollingNumber({ digits, suffix }: { digits: string; suffix?: string }) {
  return (
    <p className="text-[clamp(5.5rem,10.5vw,11rem)] leading-none font-bold tracking-[-0.06em]">
      <span className="sr-only">{`${digits}${suffix ?? ""}`}</span>
      <span aria-hidden="true" className="flex h-[1em] items-center">
        {[...digits].map((digit, i) => (
          <span key={i} className="relative block h-[0.82em] overflow-x-visible overflow-y-clip">
            {/* Sizes the cell to its final digit */}
            <span className="invisible">{digit}</span>
            <span
              className="nb-digit absolute inset-x-0 top-0 flex flex-col items-center"
              style={{ transform: `translateY(-${10 + Number(digit) + 0.09}em)` }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n} className="block h-[1em] shrink-0">
                  {n % 10}
                </span>
              ))}
            </span>
          </span>
        ))}
        {suffix && <span className="nb-suffix ml-[0.04em] inline-block">{suffix}</span>}
      </span>
    </p>
  );
}

const PANELS: {
  id: string;
  digits: string;
  suffix?: string;
  caption: string;
  className: string;
  art: ReactNode;
}[] = [
  {
    id: "projects",
    digits: "100",
    suffix: "+",
    caption: "Websites, Shopify flagships & digital products shipped worldwide",
    className: "bg-[#263BBF] text-white",
    art: <TilesArt />,
  },
  {
    id: "brands",
    digits: "50",
    suffix: "+",
    caption: "Ambitious startups & global brands partnered from spark to launch",
    className: "bg-[#D8E66B] text-[#143728]",
    art: <SeedsArt />,
  },
  {
    id: "mascot",
    digits: "1",
    caption: "Very round studio mascot keeping a close eye on every pixel",
    className: "bg-[#CF3F18] text-white",
    art: <MascotArt />,
  },
];

function Ribbon({ className, trackClass }: { className: string; trackClass: string }) {
  return (
    <div className={`absolute top-1/2 -left-[6%] w-[112%] ${className}`}>
      <div className={`flex w-max items-center py-3.5 will-change-transform sm:py-5 ${trackClass}`}>
        {Array.from({ length: 4 }, (_, copy) =>
          SERVICES_DATA.map((service) => (
            <div
              key={`${copy}-${service.slug}`}
              aria-hidden={copy > 0}
              className="flex shrink-0 items-center"
            >
              <Link
                href={`/services/${service.slug}`}
                tabIndex={copy > 0 ? -1 : undefined}
                className="px-5 text-[clamp(1.5rem,3.2vw,2.85rem)] leading-none font-bold tracking-[-0.04em] uppercase transition-colors duration-200 hover:text-white sm:px-8"
              >
                {service.title}
              </Link>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="nb-star h-6 w-6 shrink-0 sm:h-8 sm:w-8">
                <path d={STAR_PATH} />
              </svg>
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function NumbersSection() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe) return;
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cleanups: Array<() => void> = [];
        const listen = <K extends keyof HTMLElementEventMap>(
          el: HTMLElement,
          type: K,
          fn: (e: HTMLElementEventMap[K]) => void,
        ) => {
          el.addEventListener(type, fn as EventListener);
          cleanups.push(() => el.removeEventListener(type, fn as EventListener));
        };
        const panel = (id: string) =>
          root.querySelector<HTMLElement>(`[data-panel="${id}"]`)!;

        /* Ribbons: speed, direction and lean follow the scroll */
        const loops = [
          gsap.fromTo(q(".nb-track-a"), { xPercent: 0 }, { xPercent: -50, duration: 26, ease: "none", repeat: -1 }),
          gsap.fromTo(q(".nb-track-b"), { xPercent: -50 }, { xPercent: 0, duration: 30, ease: "none", repeat: -1 }),
        ];
        // Start deep into the loop so it can also run backwards.
        loops.forEach((loop) => loop.totalTime(loop.duration() * 50));
        const lean = gsap.quickTo(q(".nb-lean"), "skewX", { duration: 0.5, ease: "power3" });
        const flower = gsap.to(q(".nb-flower"), {
          rotate: 360,
          svgOrigin: "0 0",
          duration: 60,
          ease: "none",
          repeat: -1,
        });
        flower.totalTime(60 * 50);

        const settle = gsap.delayedCall(0.15, () => lean(0)).pause();
        ScrollTrigger.create({
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-3000, 3000, self.getVelocity());
            const dir = v < 0 ? -1 : 1;
            [...loops, flower].forEach((tween) => {
              gsap.killTweensOf(tween);
              gsap
                .timeline()
                .to(tween, { timeScale: dir * (1 + Math.abs(v) / 350), duration: 0.2 })
                .to(tween, { timeScale: dir, duration: 1.4, ease: "power2.out" });
            });
            lean(v / -170);
            settle.restart(true);
          },
          onToggle: (self) => {
            [...loops, flower].forEach((t) => t.paused(!self.isActive));
          },
        });

        const tilt = window.innerWidth < 640 ? 8 : 4;
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: 0.8 },
          })
          .fromTo(q(".nb-ribbon-a"), { rotate: 8 }, { rotate: -tilt }, 0)
          .fromTo(q(".nb-ribbon-b"), { rotate: -8 }, { rotate: tilt }, 0)
          .fromTo(q(".nb-star"), { rotate: 0 }, { rotate: 270 }, 0);

        /* Panels slide in as solid blocks */
        const layout = gsap.matchMedia();
        layout.add("(min-width: 1024px)", () => {
          gsap.from(q(".nb-panel"), {
            yPercent: 100,
            stagger: 0.22,
            ease: "power2.out",
            scrollTrigger: {
              trigger: q(".nb-panels")[0],
              start: "top 92%",
              end: "top 30%",
              scrub: 0.6,
            },
          });
        });
        layout.add("(max-width: 1023px)", () => {
          q(".nb-panel").forEach((el: HTMLElement, i: number) => {
            gsap.from(el, {
              xPercent: i % 2 ? 100 : -100,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top 95%",
                end: "top 55%",
                scrub: 0.6,
              },
            });
          });
        });
        cleanups.push(() => layout.revert());

        /* Numbers roll up once their panel is in */
        q(".nb-cell").forEach((cell: HTMLElement, i: number) => {
          const cq = gsap.utils.selector(cell);
          const tl = gsap.timeline({
            delay: window.innerWidth >= 1024 ? i * 0.18 : 0,
            scrollTrigger: { trigger: cell, start: "top 55%", once: true },
          });
          tl.from(cq(".nb-digit"), {
            y: 0,
            duration: 1.7,
            stagger: 0.16,
            ease: "expo.inOut",
          })
            .from(
              cq(".nb-caption"),
              { y: 30, autoAlpha: 0, duration: 0.6, ease: "power3.out" },
              0.9,
            );
          if (cq(".nb-suffix").length)
            tl.from(
              cq(".nb-suffix"),
              { scale: 0, rotate: -270, duration: 0.9, ease: "back.out(2.4)" },
              1.35,
            );
        });

        /* 100 tiles: ripple into the next picture */
        const tiles = q(".nb-tile") as HTMLElement[];
        let patternIdx = 0;
        const ripple = contextSafe((origin: number) => {
          patternIdx = (patternIdx + 1) % TILE_PATTERNS.length;
          const colors = TILE_PATTERNS[patternIdx];
          const ox = origin % 10;
          const oy = Math.floor(origin / 10);
          tiles.forEach((tile, i) => {
            const distance = Math.hypot((i % 10) - ox, Math.floor(i / 10) - oy);
            gsap.killTweensOf(tile);
            gsap
              .timeline({ delay: distance * 0.055 })
              .to(tile, { scale: 0.1, rotate: 90, duration: 0.22, ease: "power2.in" })
              .set(tile, { backgroundColor: colors[i] })
              .to(tile, { scale: 1, rotate: 180, duration: 0.55, ease: "back.out(2.2)" })
              .set(tile, { rotate: 0 });
          });
          nextRipple.restart(true);
        }) as (origin: number) => void;
        const nextRipple = gsap
          .delayedCall(3.4, () => ripple(gsap.utils.random(0, 99, 1)))
          .pause();
        ScrollTrigger.create({
          trigger: panel("projects").parentElement,
          start: "top 55%",
          end: "bottom top",
          onToggle: (self) => {
            if (self.isActive) ripple(90);
            else nextRipple.pause();
          },
        });
        tiles.forEach((tile) => {
          listen(tile, "click", () => ripple(Number(tile.dataset.tile)));
        });
        listen(panel("projects"), "pointerenter", (e) => {
          if (e.pointerType !== "mouse") return;
          const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-tile]");
          ripple(hit ? Number(hit.dataset.tile) : 45);
        });

        /* 50 shapes: burst out from the spark, then dodge the cursor */
        gsap.from(q(".nb-seed"), {
          x: (i: number) => -SEEDS[i].x,
          y: (i: number) => -SEEDS[i].y,
          scale: 0,
          rotate: -200,
          duration: 1.3,
          stagger: 0.028,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: panel("brands").parentElement,
            start: "top 50%",
            toggleActions: "play none none reset",
          },
        });
        const pushers = q(".nb-push");
        const flowerEl = q(".nb-flower")[0] as unknown as SVGGElement;
        listen(
          panel("brands"),
          "pointermove",
          contextSafe((e: PointerEvent) => {
            const ctm = flowerEl.getScreenCTM();
            if (!ctm) return;
            const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
            SEEDS.forEach((seed, i) => {
              const dx = seed.x - p.x;
              const dy = seed.y - p.y;
              const d = Math.hypot(dx, dy) || 1;
              const force = Math.max(0, 1 - d / 52) * 38;
              gsap.to(pushers[i], {
                x: (dx / d) * force,
                y: (dy / d) * force,
                duration: 0.35,
                ease: "power3.out",
                overwrite: "auto",
              });
            });
          }) as (e: PointerEvent) => void,
        );
        listen(
          panel("brands"),
          "pointerleave",
          contextSafe(() => {
            gsap.to(pushers, {
              x: 0,
              y: 0,
              duration: 1.1,
              ease: "elastic.out(1, 0.4)",
              overwrite: "auto",
            });
          }) as () => void,
        );

        /* The mascot watches a pixel: yours if you hover, its own if not */
        const mascotPanel = panel("mascot");
        const pixel = q(".nb-pixel")[0] as HTMLElement;
        const pupils = q(".nb-pupil") as unknown as SVGCircleElement[];
        const eyes = q(".nb-eye") as unknown as SVGGElement[];
        const pixelX = gsap.quickTo(pixel, "x", { duration: 0.35, ease: "power3" });
        const pixelY = gsap.quickTo(pixel, "y", { duration: 0.35, ease: "power3" });
        let hovering = false;
        const hop = contextSafe(() => {
          nextHop.restart(true);
          if (hovering) return;
          pixelX(gsap.utils.random(0.06, 0.88) * mascotPanel.clientWidth);
          pixelY(gsap.utils.random(0.05, 0.6) * mascotPanel.clientHeight);
          gsap.to(pixel, { rotate: "+=90", duration: 0.5, ease: "back.out(2)" });
        }) as () => void;
        const nextHop = gsap.delayedCall(1.3, hop).pause();

        const look = () => {
          const target = pixel.getBoundingClientRect();
          const tx = target.left + target.width / 2;
          const ty = target.top + target.height / 2;
          eyes.forEach((eye, i) => {
            const r = eye.getBoundingClientRect();
            const dx = tx - (r.left + r.width / 2);
            const dy = ty - (r.top + r.height / 2);
            const d = Math.hypot(dx, dy) || 1;
            const reach = Math.min(16, d * 0.12);
            gsap.set(pupils[i], { x: (dx / d) * reach, y: (dy / d) * reach });
          });
        };
        const blink = gsap
          .timeline({ repeat: -1, repeatDelay: 2.6, paused: true })
          .to(eyes, { scaleY: 0.06, transformOrigin: "50% 50%", duration: 0.08, repeat: 1, yoyo: true })
          .to(eyes, { scaleY: 0.06, duration: 0.08, repeat: 1, yoyo: true }, "+=0.12");
        const wave = gsap
          .timeline({ repeat: -1, yoyo: true, paused: true, defaults: { duration: 0.55, ease: "sine.inOut" } })
          .to(q(".nb-arm-l"), { rotate: -20, svgOrigin: "72 160" }, 0)
          .to(q(".nb-arm-r"), { rotate: 20, svgOrigin: "228 160" }, 0);
        ScrollTrigger.create({
          trigger: mascotPanel.parentElement,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => {
            blink.paused(!self.isActive);
            wave.paused(!self.isActive);
            if (self.isActive) {
              gsap.ticker.add(look);
              nextHop.restart(true);
            } else {
              gsap.ticker.remove(look);
              nextHop.pause();
            }
          },
        });
        cleanups.push(() => gsap.ticker.remove(look));

        listen(mascotPanel, "pointermove", (e) => {
          if (e.pointerType !== "mouse") return;
          hovering = true;
          const r = mascotPanel.getBoundingClientRect();
          pixelX(e.clientX - r.left + 12);
          pixelY(e.clientY - r.top + 12);
        });
        listen(mascotPanel, "pointerleave", () => {
          hovering = false;
        });
        const jump = contextSafe(() => {
          const el = q(".nb-mascot");
          if (gsap.isTweening(el)) return;
          gsap
            .timeline()
            .to(el, { scaleY: 0.82, scaleX: 1.1, transformOrigin: "50% 100%", duration: 0.14 })
            .to(el, { y: -70, scaleY: 1.1, scaleX: 0.94, duration: 0.3, ease: "power2.out" })
            .to(el, { y: 0, scaleY: 1, scaleX: 1, duration: 0.26, ease: "power2.in" })
            .to(el, { scaleY: 0.86, scaleX: 1.08, duration: 0.09 })
            .to(el, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1.1, 0.35)" });
        }) as () => void;
        listen(mascotPanel, "click", jump);
        listen(mascotPanel, "pointerenter", jump);
        ScrollTrigger.create({
          trigger: mascotPanel.parentElement,
          start: "top 35%",
          onEnter: jump,
        });

        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      aria-labelledby="in-numbers"
      className="relative z-20 mb-[15px] w-full overflow-hidden"
    >
      {/* Crossing service ribbons */}
      <div className="relative h-[220px] overflow-hidden bg-[#143728] sm:h-[320px]">
        <Ribbon
          className="nb-ribbon-b -mt-7 rotate-8 sm:rotate-4 bg-[#F2A7C8] text-[#143728] sm:-mt-10"
          trackClass="nb-track-b nb-lean"
        />
        <Ribbon
          className="nb-ribbon-a -mt-7 -rotate-8 sm:-rotate-4 bg-[#FFD23F] text-[#143728] sm:-mt-10"
          trackClass="nb-track-a nb-lean"
        />
      </div>

      <h2 id="in-numbers" className="sr-only">
        In numbers
      </h2>

      {/* Colour panels */}
      <div className="nb-panels flex flex-col overflow-hidden bg-[#141619] lg:h-[640px] lg:flex-row">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            className="nb-cell h-[540px] overflow-hidden lg:h-full lg:grow lg:basis-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:grow-[1.22]"
          >
            <div
              data-panel={panel.id}
              className={`nb-panel relative flex h-full flex-col justify-between overflow-hidden px-5 pt-8 pb-8 sm:px-8 lg:px-9 lg:pt-10 lg:pb-10 ${panel.className}`}
            >
              <div aria-hidden="true" className="flex h-[270px] justify-center lg:h-[300px]">
                {panel.art}
              </div>

              <div className="pointer-events-none">
                <RollingNumber digits={panel.digits} suffix={panel.suffix} />
                <p className="nb-caption mt-4 max-w-[330px] text-base leading-snug font-medium lg:text-lg">
                  {panel.caption}
                </p>
              </div>

              {panel.id === "mascot" && (
                <span
                  aria-hidden="true"
                  className="nb-pixel pointer-events-none absolute top-0 left-0 h-5 w-5 bg-[#FFD23F]"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
