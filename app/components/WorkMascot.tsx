"use client";

import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  useGLTF,
  useProgress,
} from "@react-three/drei";
import * as THREE from "three";

const MODEL_URL = "/cute-mascot-character.glb";
const MODEL_HEIGHT = 1.65;
const FLOOR_Y = -0.88;
const JUMP_DURATION = 0.9;
const JUMP_HEIGHT = 0.55;
const GREETING_MS = 3200;

type PointerState = { x: number; y: number };
type PointerRef = { current: PointerState };
type CounterRef = { current: number };

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function easeInOutCubic(x: number) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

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
    () => false,
  );
}

function useInView(ref: { current: Element | null }) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

function MascotModel({
  url,
  pointerRef,
  jumpRef,
  reducedMotion,
  onReady,
  onExcitedChange,
}: {
  url: string;
  pointerRef: PointerRef;
  jumpRef: CounterRef;
  reducedMotion: boolean;
  onReady: (ready: boolean) => void;
  onExcitedChange: (excited: boolean) => void;
}) {
  const { scene } = useGLTF(url);

  const lookRef = useRef<THREE.Group>(null);
  const hopRef = useRef<THREE.Group>(null);
  const squashRef = useRef<THREE.Group>(null);
  const wiggle = useRef(0);
  const seenJump = useRef(0);
  const jumpStart = useRef<number | null>(null);

  const [hovered, setHovered] = useState(false);
  const [greeting, setGreeting] = useState(true);
  const excited = hovered || greeting;

  const { model, scale, offset } = useMemo(() => {
    const copy = scene.clone(true);
    const box = new THREE.Box3().setFromObject(copy);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = MODEL_HEIGHT / Math.max(0.001, size.y);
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

    if (jumpRef.current !== seenJump.current) {
      seenJump.current = jumpRef.current;
      if (!reducedMotion && jumpStart.current === null) jumpStart.current = t;
    }

    const follow = reducedMotion ? 0.5 : 1;
    look.rotation.y = THREE.MathUtils.damp(
      look.rotation.y,
      p.x * 0.65 * follow,
      5,
      dt,
    );
    look.rotation.x = THREE.MathUtils.damp(
      look.rotation.x,
      -p.y * 0.18 * follow,
      5,
      dt,
    );

    wiggle.current = THREE.MathUtils.damp(
      wiggle.current,
      excited ? 1 : 0,
      6,
      dt,
    );
    look.rotation.z =
      motion *
      (Math.sin(t * 1.3) * 0.03 + Math.sin(t * 11) * 0.07 * wiggle.current);

    look.scale.setScalar(
      THREE.MathUtils.damp(look.scale.x, hovered ? 1.07 : 1, 8, dt),
    );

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
          (k > 0.85 ? 0.14 * Math.sin(((k - 0.85) / 0.15) * Math.PI) : 0);
      }
    }
    hop.position.y = motion * (Math.sin(t * 1.8) * 0.035 + 0.035) + jumpY;
    hop.rotation.y = spin;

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

if (typeof window !== "undefined") useGLTF.preload(MODEL_URL);

export default function WorkMascot() {
  const stageRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerState>({ x: 0, y: 0 });
  const jumpRef = useRef(0);
  const reducedMotion = usePrefersReducedMotion();
  const inView = useInView(stageRef);
  const { progress } = useProgress();
  const [ready, setReady] = useState(false);
  const [bubbleVisible, setBubbleVisible] = useState(false);

  useEffect(() => {
    const pointer = pointerRef.current;
    const onMove = (e: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      pointer.x = clamp(
        (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2),
        -1,
        1,
      );
      pointer.y = clamp(
        -(e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2),
        -1,
        1,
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
    <div
      ref={stageRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D mascot. Click or press Enter to make it jump."
      onClick={jump}
      onKeyDown={onStageKeyDown}
      className="relative h-[300px] w-[260px] cursor-pointer select-none focus-visible:outline-none sm:h-[380px] sm:w-[340px] lg:h-[430px] lg:w-[380px]"
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <Canvas
        dpr={[1, 2]}
        frameloop={inView ? "always" : "never"}
        camera={{ position: [0, 0.15, 4.6], fov: 32 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.65} />
        <directionalLight position={[3, 5, 4]} intensity={1.45} />
        <directionalLight
          position={[-4, 2, -3]}
          intensity={0.55}
          color="#bfe3ff"
        />

        <Suspense fallback={null}>
          <MascotModel
            url={MODEL_URL}
            pointerRef={pointerRef}
            jumpRef={jumpRef}
            reducedMotion={reducedMotion}
            onReady={setReady}
            onExcitedChange={setBubbleVisible}
          />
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
          opacity={0.32}
          scale={3.8}
          blur={2.6}
          far={2}
          resolution={512}
          color="#0f172a"
        />
      </Canvas>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-[12%] left-[58%] z-20 rounded-2xl bg-slate-950 px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg transition-all duration-200 ${
          bubbleVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-1.5 scale-90 opacity-0"
        }`}
      >
        100+ Projects!
      </div>

      {!ready && (
        <div
          role="status"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm"
        >
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
}
