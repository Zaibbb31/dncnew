"use client";

import Image from "next/image";
import gsap from "gsap";
import { motion } from "motion/react";
import HeroShell, {
  HeroCard,
  HeroFan,
  HeroFloat,
  heroLineClass,
  heroWordClass,
  type PageHeroProps,
} from "./HeroShell";
import { BLOG_ARTICLES, type BlogArticle } from "../lib/blogs";

const FLOATING_POSTS = BLOG_ARTICLES.slice(0, 3);
// The self-writing note takes the bottom-left corner (slot 1).
const POST_SLOTS = [0, 2, 3] as const;

function PostArt({ post }: { post: BlogArticle }) {
  return (
    <>
      <Image
        src={post.image}
        alt=""
        fill
        sizes="200px"
        loading="eager"
        draggable={false}
        className="object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#26171C]/90 via-[#26171C]/35 to-transparent"
      />
      <span className="absolute inset-x-2 bottom-1.5 line-clamp-2 text-left text-[8px] leading-[1.2] font-semibold text-white xl:text-[9.5px]">
        {post.title}
      </span>
    </>
  );
}

function NoteCard() {
  return (
    <div className="bh-note relative h-[112px] w-[128px] rounded-2xl rounded-br-[34px] bg-[#A7F3D0] p-3.5 text-left text-[#141619] shadow-[0_18px_44px_rgba(5,4,15,0.42)] xl:h-[136px] xl:w-[156px] xl:p-4">
      <p className="font-caveat text-xl leading-none font-bold xl:text-2xl">
        big idea!
      </p>
      <div className="mt-3 space-y-2.5 xl:mt-4">
        {["w-full", "w-4/5", "w-1/2"].map((width) => (
          <span
            key={width}
            className={`bh-line block h-1.5 origin-left rounded-full bg-[#141619]/65 ${width}`}
          />
        ))}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="bh-pencil absolute top-0 left-0 h-7 w-7 xl:h-8 xl:w-8"
      >
        <path d="M2 22l1.6-6L16 3.6l4.4 4.4L8 20.4 2 22Z" fill="#FB7185" />
        <path
          d="M14.6 5l4.4 4.4 1.8-1.8a2 2 0 0 0 0-2.8L19.2 3.2a2 2 0 0 0-2.8 0L14.6 5Z"
          fill="#26171C"
        />
        <path d="M2 22l1.6-6 4.4 4.4L2 22Z" fill="#FDECC8" />
      </svg>
    </div>
  );
}

function animateBlogs(hero: HTMLElement) {
  const q = gsap.utils.selector(hero);

  // Hand-drawn underline, redrawn every few seconds
  gsap
    .timeline({ repeat: -1, repeatDelay: 0.3, delay: 1.3 })
    .fromTo(
      q(".bh-squiggle"),
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" },
    )
    .to(
      q(".bh-squiggle"),
      { strokeDashoffset: -1, duration: 0.7, ease: "power2.in" },
      "+=5",
    );

  // The note writes itself; the pencil tip (bottom-left of the icon) follows each line.
  // It is only displayed from lg up, so positions are measured lazily.
  const lines = q(".bh-line") as HTMLElement[];
  const pencil = q(".bh-pencil");
  const lineY = (line: HTMLElement) => () =>
    line.offsetTop - ((pencil[0] as Element)?.clientHeight ?? 28) + 6;
  const note = gsap.timeline({ repeat: -1, repeatDelay: 1.2, delay: 1.8 });
  note.set(lines, { scaleX: 0 });
  lines.forEach((line, i) => {
    note
      .to(pencil, {
        x: () => line.offsetLeft,
        y: lineY(line),
        duration: i ? 0.35 : 0.01,
        ease: "power2.inOut",
      })
      .to(line, { scaleX: 1, duration: 0.7, ease: "power1.inOut" })
      .to(
        pencil,
        {
          x: () => line.offsetLeft + line.offsetWidth - 4,
          duration: 0.7,
          ease: "power1.inOut",
        },
        "<",
      )
      .fromTo(
        pencil,
        { rotate: -7 },
        { rotate: 7, duration: 0.1, repeat: 6, yoyo: true, ease: "none" },
        "<",
      );
  });
  note.to(
    lines,
    { scaleX: 0, duration: 0.4, stagger: 0.08, ease: "power2.in" },
    "+=1.6",
  );

  // The stamp "thuds" now and then
  gsap
    .timeline({ repeat: -1, repeatDelay: 3.5, delay: 3 })
    .to(q(".bh-stamp"), { scale: 1.3, duration: 0.35, ease: "power2.out" })
    .to(q(".bh-stamp"), { scale: 0.9, duration: 0.14, ease: "power4.in" })
    .to(q(".bh-stamp"), { scale: 1, duration: 0.7, ease: "elastic.out(1.2, 0.4)" });
}

export default function BlogsHero(props: PageHeroProps) {
  return (
    <HeroShell
      {...props}
      bg="#26171C"
      accent="#FCD34D"
      glow="rgba(251,113,133,0.22)"
      eyebrow="Journal & Blogs"
      title="Ideas, notes and lessons from shipping boldly."
      description="Honest writing on motion design, brand storytelling, and building digital products people remember."
      cta="Start reading"
      deal="flip"
      animate={animateBlogs}
      floating={
        <>
          {FLOATING_POSTS.map((post, idx) => (
            <HeroFloat key={post.slug} slot={POST_SLOTS[idx]}>
              <HeroCard href={`/blogs/${post.slug}`} label={post.readTime}>
                <PostArt post={post} />
              </HeroCard>
            </HeroFloat>
          ))}
          <HeroFloat slot={1}>
            <NoteCard />
          </HeroFloat>
        </>
      }
      mobilePreview={
        <HeroFan
          items={FLOATING_POSTS.map((post) => ({
            href: `/blogs/${post.slug}`,
            label: post.title,
            node: <PostArt post={post} />,
          }))}
        />
      }
      headline={
        <>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>Ideas,</span>
            <span className={heroWordClass}>notes &</span>
          </span>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>lessons</span>
            <span className={heroWordClass}>from</span>
          </span>
          <span
            aria-hidden="true"
            className="flex items-center justify-center gap-x-[0.24em]"
          >
            <span className={heroLineClass}>
              <span className={heroWordClass}>shipping</span>
            </span>
            <span className="relative inline-block">
              <span className={heroLineClass}>
                <span className={`${heroWordClass} text-[#FCD34D]`}>
                  boldly.
                </span>
              </span>
              <svg
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                fill="none"
                className="absolute top-[calc(100%-0.02em)] left-0 h-[0.2em] w-full overflow-visible"
              >
                <path
                  className="bh-squiggle"
                  d="M3 12 C 30 2, 48 2, 70 11 S 118 20, 142 10 S 192 1, 216 10 S 268 19, 297 7"
                  pathLength={1}
                  stroke="#FB7185"
                  strokeWidth="5"
                  strokeDasharray="1 1"
                />
              </svg>
              <span className="hero-pop absolute -top-[0.1em] -right-[1.6em] hidden h-[1.2em] w-[1.2em] sm:block">
                <span className="bh-stamp block h-full w-full">
                  <motion.span
                    whileHover={{ scale: 1.25 }}
                    transition={{ type: "spring", stiffness: 320, damping: 12 }}
                    className="block h-full w-full"
                  >
                    <svg viewBox="0 0 120 120" className="hero-spin h-full w-full">
                      <defs>
                        <path
                          id="blog-stamp-circle"
                          d="M 60, 60 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                        />
                      </defs>
                      <circle cx="60" cy="60" r="56" fill="#FB7185" />
                      <text
                        fill="#26171C"
                        fontSize="15"
                        fontWeight="700"
                        letterSpacing="0"
                      >
                        <textPath href="#blog-stamp-circle" textLength="234">
                          READ · THINK · SHIP ·
                        </textPath>
                      </text>
                      <circle cx="60" cy="60" r="16" fill="#FCD34D" />
                    </svg>
                  </motion.span>
                </span>
              </span>
            </span>
          </span>
        </>
      }
    />
  );
}
