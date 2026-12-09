"use client";

/**
 * MascotHero: Next.js (App Router) hero section with an interactive 3D mascot.
 *
 * The GLB has no skeleton, so every motion moves the whole body: it turns to
 * follow the cursor, floats, breathes (squash and stretch), wiggles hello on
 * load and on hover, and jumps with a spin when clicked (or Enter/Space when
 * the stage has keyboard focus). Honours prefers-reduced-motion and pauses
 * rendering when scrolled out of view.
 */

import {
  Component,
  Suspense,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";
import BlurText from "./BlurText";

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const DEFAULT_MODEL_URL = "/cute-mascot-character.glb";
const MODEL_HEIGHT = 1.55; // world units the mascot is scaled to
const FLOOR_Y = -0.85; // where its feet stand
const JUMP_DURATION = 0.9; // seconds
const JUMP_HEIGHT = 0.55;
const GREETING_MS = 3200; // hello wiggle + speech bubble after load

type Cta = { label: string; href: string };

export type MascotHeroProps = {
  modelUrl?: string;
  badge?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  hint?: string;
  bubbleText?: string;
};

type PointerState = { x: number; y: number };
type PointerRef = { current: PointerState };
type CounterRef = { current: number };

/* ------------------------------------------------------------------ */
/* Error boundary for missing / failed GLB                             */
/* ------------------------------------------------------------------ */

class MascotErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* Hero section                                                        */
/* ------------------------------------------------------------------ */

export default function MascotHero({
  modelUrl = DEFAULT_MODEL_URL,
  badge = "Say hello to our studio buddy",
  title = "Design that moves",
  highlight = "with soul.",
  subtitle = "We're DesignnCode — a tight-knit creative engineering studio turning bold ideas into motion-first websites, playful 3D, and unforgettable brand flagships.",
  primaryCta = { label: "Start a project", href: "/contact" },
  secondaryCta = { label: "Explore our work", href: "/work" },
  hint = "Move your cursor, it's watching you. Click it to make it jump!",
  bubbleText = "Hi there!",
}: MascotHeroProps) {
  const titleId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const jumpRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInView(stageRef);
  const { progress } = useProgress();
  const [ready, setReady] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);

  // Track the cursor anywhere on the page, relative to the mascot's stage.
  useEffect(() => {
    const pointer = pointerRef.current;
    const onMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      pointer.x = clamp(
        (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2),
        -1,
        1
      );
      pointer.y = clamp(
        -(e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2),
        -1,
        1
      );
    };
    const onLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const jump = () => {
    jumpRef.current += 1;
  };

  const onStageKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      jump();
    }
  };

  return (
    <section className="mh-hero font-sans" aria-labelledby={titleId}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="mh-bg" aria-hidden="true" />

      <div className="mh-inner">
        <div className="mh-copy">
          <span className="mh-badge">{badge}</span>
          <h1 id={titleId} className="mh-title font-semibold">
            <BlurText
              as="span"
              text={title}
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={90}
              stepDuration={0.35}
              blur={8}
              distance={30}
              className="inline-flex"
            />{" "}
            <span className="mh-accent">{highlight}</span>
          </h1>
          <p className="mh-subtitle">{subtitle}</p>
          <div className="mh-actions">
            <Link className="mh-btn mh-btn-primary" href={primaryCta.href}>
              {primaryCta.label}
            </Link>
            <Link className="mh-btn mh-btn-ghost" href={secondaryCta.href}>
              {secondaryCta.label}
            </Link>
          </div>
          <p className="mh-hint">{hint}</p>
        </div>

        <div
          ref={stageRef}
          className="mh-stage"
          role="button"
          tabIndex={0}
          aria-label="Interactive 3D mascot. Press Enter to make it jump."
          onClick={jump}
          onKeyDown={onStageKeyDown}
        >
          <MascotErrorBoundary
            fallback={
              <div className="flex h-full w-full flex-col items-center justify-center rounded-[2rem] border border-slate-900/10 bg-white/60 p-6 text-center text-slate-600 backdrop-blur-sm">
                <span className="text-4xl" aria-hidden="true">
                  ✨
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-900">
                  3D Mascot Stage Ready
                </p>
                <p className="mt-1 max-w-xs text-xs text-slate-500">
                  Add <code className="rounded bg-slate-900/5 px-1.5 py-0.5">cute-mascot-character.glb</code> inside{" "}
                  <code className="rounded bg-slate-900/5 px-1.5 py-0.5">public/models/</code> to bring it to life.
                </p>
              </div>
            }
          >
            <Canvas
              dpr={[1, 2]}
              frameloop={inView ? "always" : "never"}
              camera={{ position: [0, 0.1, 4.8], fov: 32 }}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.55} />
              <directionalLight position={[3, 5, 4]} intensity={1.4} />
              <directionalLight
                position={[-4, 2, -3]}
                intensity={0.5}
                color="#bfe3ff"
              />

              <Suspense fallback={null}>
                <Mascot
                  url={modelUrl}
                  pointerRef={pointerRef}
                  jumpRef={jumpRef}
                  reducedMotion={reducedMotion}
                  onReady={setReady}
                  onExcitedChange={setBubbleVisible}
                />
                {/* Local studio reflections, no external HDR download */}
                <Environment resolution={256}>
                  <Lightformer
                    intensity={2}
                    position={[0, 5, -2]}
                    rotation={[Math.PI / 2, 0, 0]}
                    scale={[10, 3, 1]}
                  />
                  <Lightformer
                    intensity={1.4}
                    position={[-5, 1, 2]}
                    rotation={[0, Math.PI / 2, 0]}
                    scale={[3, 6, 1]}
                  />
                  <Lightformer
                    intensity={1.2}
                    position={[5, 1, 2]}
                    rotation={[0, -Math.PI / 2, 0]}
                    scale={[3, 6, 1]}
                  />
                </Environment>
              </Suspense>

              <ContactShadows
                position={[0, FLOOR_Y, 0]}
                opacity={0.35}
                scale={4}
                blur={2.6}
                far={2}
                resolution={512}
                color="#0b3a66"
              />
            </Canvas>

            {/* Plain DOM overlays (drei <Html> breaks under React Strict Mode in dev) */}
            <div
              className={`mh-bubble${bubbleVisible ? " is-visible" : ""}`}
              aria-hidden="true"
            >
              {bubbleText}
            </div>
            {!ready && (
              <div className="mh-loader" role="status">
                Loading {Math.round(progress)}%
              </div>
            )}
          </MascotErrorBoundary>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3D mascot                                                           */
/* ------------------------------------------------------------------ */

type MascotProps = {
  url: string;
  pointerRef: PointerRef;
  jumpRef: CounterRef;
  reducedMotion: boolean;
  onReady: (ready: boolean) => void;
  onExcitedChange: (excited: boolean) => void;
};

function Mascot({
  url,
  pointerRef,
  jumpRef,
  reducedMotion,
  onReady,
  onExcitedChange,
}: MascotProps) {
  const { scene } = useGLTF(url);

  const lookRef = useRef<THREE.Group>(null); // turns toward cursor, sway, hover scale
  const hopRef = useRef<THREE.Group>(null); // float, jump height, jump spin
  const squashRef = useRef<THREE.Group>(null); // squash & stretch, pivot at the feet
  const wiggle = useRef(0);
  const seenJump = useRef(0);
  const jumpStart = useRef<number | null>(null);

  const [hovered, setHovered] = useState(false);
  const [greeting, setGreeting] = useState(true);
  const excited = hovered || greeting;

  // Own copy of the model, scaled to MODEL_HEIGHT, centred, feet on y = 0.
  const { model, scale, offset } = useMemo(() => {
    const copy = scene.clone(true);
    const box = new THREE.Box3().setFromObject(copy);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = MODEL_HEIGHT / size.y;
    const o: [number, number, number] = [
      -center.x * s,
      -box.min.y * s,
      -center.z * s,
    ];
    return { model: copy, scale: s, offset: o };
  }, [scene]);

  useEffect(() => {
    onReady(true);
    const id = window.setTimeout(() => setGreeting(false), GREETING_MS);
    return () => window.clearTimeout(id);
  }, [onReady]);

  // Drives the speech bubble, which lives in the DOM outside the canvas
  useEffect(() => {
    onExcitedChange(excited);
  }, [excited, onExcitedChange]);

  useFrame((state, delta) => {
    const look = lookRef.current;
    const hop = hopRef.current;
    const squash = squashRef.current;
    if (!look || !hop || !squash) return;

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.1);
    const motion = reducedMotion ? 0 : 1;
    const p = pointerRef.current;

    // Click / keyboard jump request
    if (jumpRef.current !== seenJump.current) {
      seenJump.current = jumpRef.current;
      if (!reducedMotion && jumpStart.current === null) jumpStart.current = t;
    }

    // 1. Turn and lean toward the cursor
    const follow = reducedMotion ? 0.5 : 1;
    look.rotation.y = THREE.MathUtils.damp(
      look.rotation.y,
      p.x * 0.6 * follow,
      5,
      dt
    );
    look.rotation.x = THREE.MathUtils.damp(
      look.rotation.x,
      -p.y * 0.18 * follow,
      5,
      dt
    );

    // 2. Idle sway + excited hello wiggle
    wiggle.current = THREE.MathUtils.damp(
      wiggle.current,
      excited ? 1 : 0,
      6,
      dt
    );
    look.rotation.z =
      motion *
      (Math.sin(t * 1.3) * 0.03 +
        Math.sin(t * 11) * 0.07 * wiggle.current);

    // 3. Grow a little on hover
    look.scale.setScalar(
      THREE.MathUtils.damp(look.scale.x, hovered ? 1.06 : 1, 8, dt)
    );

    // 4. Jump with a full spin, stretch in the air, squash on landing
    let jumpY = 0;
    let spin = 0;
    let stretch = 0;
    if (jumpStart.current !== null) {
      const k = (t - jumpStart.current) / JUMP_DURATION;
      if (k >= 1) {
        jumpStart.current = null;
      } else {
        jumpY = JUMP_HEIGHT * 4 * k * (1 - k);
        spin = easeInOutCubic(k) * Math.PI * 2;
        stretch =
          0.08 * Math.sin(k * Math.PI) -
          (k > 0.85
            ? 0.14 * Math.sin(((k - 0.85) / 0.15) * Math.PI)
            : 0);
      }
    }
    hop.position.y = motion * (Math.sin(t * 1.8) * 0.035 + 0.035) + jumpY;
    hop.rotation.y = spin;

    // 5. Breathing squash & stretch (keeps volume)
    const sy = 1 + motion * Math.sin(t * 2.4) * 0.018 + stretch;
    const sxz = 1 / Math.sqrt(sy);
    squash.scale.set(sxz, sy, sxz);
  });

  return (
    <group position={[0, FLOOR_Y, 0]}>
      <group
        ref={lookRef}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <group ref={hopRef}>
          <group ref={squashRef}>
            <group position={offset} scale={scale}>
              <primitive object={model} />
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false
  );
}

function useInView(ref: { current: Element | null }) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      {
        rootMargin: "100px",
      }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/* ------------------------------------------------------------------ */
/* Styles (scoped with the mh- prefix, using project typography)       */
/* ------------------------------------------------------------------ */

const CSS = `
.mh-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: min(100svh, 860px);
  padding: clamp(5.5rem, 9vw, 7.5rem) 1.5rem 4rem;
  color: #0b2545;
  background: #f4f9ff;
}
.mh-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(55% 60% at 75% 45%, rgba(56, 160, 232, 0.28), transparent 70%),
    radial-gradient(35% 40% at 8% 12%, rgba(255, 196, 120, 0.25), transparent 70%),
    linear-gradient(180deg, #f7fbff 0%, #e6f2ff 100%);
}
.mh-inner {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 5vw, 4rem);
}
.mh-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: #fff;
  border: 1px solid rgba(11, 37, 69, 0.08);
  box-shadow: 0 1px 2px rgba(11, 37, 69, 0.06);
  font-size: 0.85rem;
  font-weight: 600;
  color: #1f6fb2;
}
.mh-badge::before {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #2fbf71;
}
.mh-title {
  margin: 1.25rem 0 1rem;
  font-size: clamp(2.5rem, 5.2vw, 4.35rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
  font-weight: 600;
  text-wrap: balance;
}
.mh-accent {
  background: linear-gradient(90deg, #1f8fe0, #4fb8ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.mh-subtitle {
  max-width: 34rem;
  margin: 0 0 2rem;
  font-size: clamp(1rem, 1.35vw, 1.15rem);
  line-height: 1.6;
  color: #3d5a80;
}
.mh-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.mh-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding: 0 1.5rem;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}
.mh-btn-primary {
  background: #1f8fe0;
  color: #fff;
  box-shadow: 0 8px 24px -8px rgba(31, 143, 224, 0.7);
}
.mh-btn-primary:hover {
  background: #1479c4;
  transform: translateY(-1px);
}
.mh-btn-ghost {
  background: rgba(255, 255, 255, 0.7);
  color: #0b2545;
  border: 1px solid rgba(11, 37, 69, 0.12);
}
.mh-btn-ghost:hover {
  background: #fff;
}
.mh-btn:focus-visible,
.mh-stage:focus-visible {
  outline: 3px solid #1f8fe0;
  outline-offset: 3px;
}
.mh-hint {
  margin: 1.5rem 0 0;
  font-size: 0.875rem;
  color: #6b85a6;
}
.mh-stage {
  position: relative;
  min-width: 0;
  overflow: hidden;
  height: clamp(380px, 48vw, 600px);
  border-radius: 2rem;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.mh-bubble {
  position: absolute;
  top: 16%;
  left: 60%;
  z-index: 2;
  pointer-events: none;
  transform-origin: bottom left;
  white-space: nowrap;
  padding: 0.55rem 0.95rem;
  border-radius: 1rem;
  background: #fff;
  color: #0b2545;
  font-size: 0.95rem;
  font-weight: 600;
  box-shadow: 0 10px 30px -10px rgba(11, 37, 69, 0.35);
  opacity: 0;
  transform: translateY(6px) scale(0.9);
  transition: opacity 0.25s ease, transform 0.25s ease;
  user-select: none;
}
.mh-bubble::after {
  content: "";
  position: absolute;
  left: 1.1rem;
  bottom: -6px;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: #fff;
  transform: rotate(45deg);
}
.mh-bubble.is-visible {
  opacity: 1;
  transform: none;
}
.mh-loader {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: #1f6fb2;
  font-size: 0.85rem;
  font-weight: 600;
}
@media (max-width: 860px) {
  .mh-inner {
    grid-template-columns: minmax(0, 1fr);
    text-align: center;
  }
  .mh-stage {
    order: -1;
    height: 340px;
  }
  .mh-subtitle {
    margin-inline: auto;
  }
  .mh-actions {
    justify-content: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .mh-btn,
  .mh-bubble {
    transition: none;
  }
}
`;
