"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import Footer from "../components/Footer";
import { BLOG_ARTICLES } from "../lib/blogs";

export default function BlogsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const whiteSheetRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [stampSpin, setStampSpin] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(rawMouseY, { stiffness: 110, damping: 20 });

  const stampX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const stampY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const noteX = useTransform(smoothX, [-1, 1], [24, -24]);
  const noteY = useTransform(smoothY, [-1, 1], [18, -18]);
  const copyX = useTransform(smoothX, [-1, 1], [-7, 7]);
  const copyY = useTransform(smoothY, [-1, 1], [-5, 5]);
  const pillLeftX = useTransform(smoothX, [-1, 1], [16, -16]);
  const pillLeftY = useTransform(smoothY, [-1, 1], [-12, 12]);
  const pillRightX = useTransform(smoothX, [-1, 1], [-16, 16]);
  const pillRightY = useTransform(smoothY, [-1, 1], [12, -12]);

  const handleHeroPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  };

  const handleHeroPointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setIsLightBg(rect.bottom <= 88);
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

      {/* Interactive Creative Editorial Blogs Hero Section */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative z-20 mb-[15px] flex min-h-[88vh] w-full flex-col items-center justify-center overflow-x-clip bg-[#26171C] px-5 pt-28 pb-20 text-white sm:min-h-[92vh] sm:px-8 lg:px-14"
      >
        {/* Subtle Animated Concentric Rings & Editorial Margin Guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            animate={{ rotate: 360, scale: [0.97, 1.03, 0.97] }}
            transition={{
              rotate: { duration: 50, repeat: Infinity, ease: "linear" },
              scale: { duration: 9.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="h-[460px] w-[460px] rounded-full border border-dashed border-white/[0.07] sm:h-[680px] sm:w-[680px]"
          />
          <motion.div
            animate={{ rotate: -360, scale: [1.02, 0.96, 1.02] }}
            transition={{
              rotate: { duration: 68, repeat: Infinity, ease: "linear" },
              scale: { duration: 11.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute h-[640px] w-[640px] rounded-full border border-white/[0.045] sm:h-[960px] sm:w-[960px]"
          />
          <div className="absolute inset-y-12 left-[12%] hidden w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent lg:block" />
          <div className="absolute inset-y-12 right-[12%] hidden w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent lg:block" />
        </div>

        {/* Top-Left Floating Issue Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: pillLeftX, y: pillLeftY }}
          className="pointer-events-none absolute top-[19%] left-[6%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-2.5, 0.5, -2.5] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/85 uppercase backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FB7185]" />
            <span>Field Notes · Studio Journal</span>
          </motion.div>
        </motion.div>

        {/* Bottom-Right Floating Topics Pill */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: pillRightX, y: pillRightY }}
          className="pointer-events-none absolute right-[7%] bottom-[16%] z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 7, 0], rotate: [2, -1, 2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] text-white/85 uppercase backdrop-blur-sm"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-[#FCD34D]"
            />
            <span>Design · Motion · Strategy</span>
          </motion.div>
        </motion.div>

        {/* Top-Right Interactive Editorial Stamp */}
        <motion.button
          type="button"
          aria-label="Spin editorial stamp"
          onClick={() => setStampSpin((s) => s + 1)}
          style={{ x: stampX, y: stampY }}
          whileHover={{ scale: 1.16 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-[19%] right-[6%] z-10 cursor-pointer text-[#FB7185] sm:top-[21%] sm:right-[8%]"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            animate={{ rotate: 360 + stampSpin * 180 }}
            transition={{
              rotate: {
                duration: stampSpin > 0 ? 1.1 : 28,
                repeat: stampSpin > 0 ? 0 : Infinity,
                ease: stampSpin > 0 ? [0.22, 1, 0.36, 1] : "linear",
              },
            }}
            className="h-20 w-20 sm:h-28 sm:w-28"
          >
            <defs>
              <path
                id="blog-stamp-circle"
                d="M 60, 60 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
              />
            </defs>
            <circle cx="60" cy="60" r="54" fill="currentColor" />
            <text
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="700"
              letterSpacing="3.2"
            >
              <textPath href="#blog-stamp-circle">
                READ · THINK · SHIP ·
              </textPath>
            </text>
            <circle cx="60" cy="60" r="14" fill="#FCD34D" />
          </motion.svg>
        </motion.button>

        {/* Bottom-Left Interactive Editorial Note Card */}
        <motion.button
          type="button"
          aria-label="Flip studio note card"
          onClick={() => setNoteOpen((o) => !o)}
          style={{ x: noteX, y: noteY }}
          whileHover={{ scale: 1.14, rotate: 5 }}
          whileTap={{ scale: 0.9 }}
          className="absolute bottom-[13%] left-[5%] z-10 cursor-pointer sm:bottom-[14%] sm:left-[7%]"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: noteOpen ? [6, -12, -8] : [-9, -4, -9],
            }}
            transition={{
              y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="flex h-20 w-24 flex-col justify-between rounded-2xl bg-[#A7F3D0] p-3 text-left text-[#141619] shadow-lg sm:h-24 sm:w-28"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.12em] uppercase">
                {noteOpen ? "NOTE" : "EDIT"}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#141619]" />
            </div>
            <div className="space-y-1.5">
              <span className="block h-1.5 w-full rounded-full bg-[#141619]/75" />
              <span className="block h-1.5 w-3/4 rounded-full bg-[#141619]/50" />
              <span className="block h-1.5 w-1/2 rounded-full bg-[#141619]/35" />
            </div>
          </motion.div>
        </motion.button>

        {/* Centered Editorial Copy with Subtle Depth Parallax */}
        <motion.div
          style={{ x: copyX, y: copyY }}
          className="relative z-10 mx-auto flex max-w-[1120px] flex-col items-center text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-white uppercase sm:text-xs">
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 180, 360], scale: [1, 1.18, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="h-3.5 w-3.5 text-[#FCD34D]"
              fill="currentColor"
            >
              <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" />
            </motion.svg>
            <span>JOURNAL & BLOGS</span>
          </div>

          <h1 className="text-[clamp(2.8rem,7.4vw,6rem)] leading-[0.93] font-semibold tracking-[-0.045em] text-white uppercase select-none">
            <BlurText
              as="span"
              text="IDEAS, NOTES &"
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={55}
              stepDuration={0.35}
              blur={8}
              distance={30}
              className="justify-center"
            />
            <BlurText
              as="span"
              text="LESSONS FROM"
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={75}
              stepDuration={0.35}
              blur={8}
              distance={30}
              className="justify-center"
            />
            <span className="flex flex-wrap items-center justify-center gap-x-[0.24em]">
              <BlurText
                as="span"
                text="SHIPPING"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={95}
                stepDuration={0.35}
                blur={8}
                distance={30}
                className="justify-center"
              />
              <motion.span
                whileHover={{ scale: 1.05, rotate: -1 }}
                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                className="group relative inline-block cursor-pointer"
              >
                <BlurText
                  as="span"
                  text="BOLDLY."
                  effect="blur"
                  animateBy="letters"
                  direction="top"
                  staggerFrom="start"
                  trigger="load"
                  delay={110}
                  stepDuration={0.35}
                  blur={8}
                  distance={30}
                  className="justify-center text-[#FCD34D] transition-colors duration-300 group-hover:text-[#FB7185]"
                />
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute right-0 -bottom-1.5 left-0 h-[3px] origin-left rounded-full bg-[#FCD34D]/85 transition-colors duration-300 group-hover:bg-[#FB7185]"
                />
              </motion.span>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Honest writing on motion design, brand storytelling, conversion
            craft, and building digital products people remember.
          </p>

          <motion.button
            type="button"
            onClick={() =>
              whiteSheetRef.current?.scrollIntoView({ behavior: "smooth" })
            }
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="mt-10 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <span>Start reading</span>
            <span aria-hidden="true">↓</span>
          </motion.button>
        </motion.div>

        {/* Organic Melted / Dripping Liquid Bottom Edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-full right-0 left-0 -mt-px h-[120px] w-full text-[#26171C] sm:h-[165px] lg:h-[205px]"
        >
          <path
            fill="currentColor"
            d="M0,0 L1440,0 L1440,68 C1412,92 1368,88 1344,58 C1324,34 1296,42 1288,78 C1278,124 1228,128 1212,74 C1198,28 1152,32 1138,88 C1122,152 1068,154 1052,92 C1040,44 1004,36 986,78 C968,120 924,118 906,66 C890,22 850,24 836,72 C820,126 772,164 736,154 C700,144 686,84 662,60 C634,32 590,42 574,94 C556,152 508,158 492,98 C478,46 436,44 416,104 C394,170 338,202 302,188 C264,174 268,96 244,64 C216,28 168,38 148,88 C126,142 74,144 52,88 C36,48 16,42 0,58 Z"
          />
        </svg>
      </section>

      {/* Blog Cards Section */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[140px] pb-12 sm:px-6 sm:pt-[190px] sm:pb-14 lg:px-10 lg:pt-[230px]"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
            {BLOG_ARTICLES.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${post.imageClassName ?? "object-center"}`}
                    />
                  </div>

                  <div className="mt-3 flex-1 rounded-xl p-4 transition-colors duration-300 group-hover:bg-[#DC4A20]/[0.07]">
                    <span className="inline-flex w-fit items-center rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-slate-600 uppercase">
                      {post.date}
                    </span>

                    <h2 className="mt-3.5 text-lg leading-[1.15] font-medium tracking-[-0.02em] text-slate-950 uppercase transition-colors duration-200 group-hover:text-[#DC4A20] sm:text-[21px]">
                      <BlurText
                        as="span"
                        text={post.title}
                        effect="blur"
                        animateBy="words"
                        direction="top"
                        staggerFrom="start"
                        trigger="view"
                        delay={80}
                        stepDuration={0.3}
                        blur={8}
                        distance={30}
                      />
                    </h2>

                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-500">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
