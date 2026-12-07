"use client";

import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import BlurText from "./BlurText";

interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageClassName?: string;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "brand-converting",
    date: "12 JAN 2025",
    title: "WHY PEOPLE LEAVE YOUR SITE IN 3 SECONDS (AND HOW TO MAKE THEM STAY)",
    excerpt:
      "Your visitors aren't looking for more features—they're looking for a feeling. When a page speaks with clarity and soul, everything clicks...",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "designing-slower",
    date: "28 JAN 2025",
    title: "THE QUIET POWER OF SLOWING DOWN TO MAKE SOMETHING REAL",
    excerpt:
      "Everyone is racing to ship faster. But the work people remember five years later was never rushed—it was cared for in every micro-detail...",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "african-design-aesthetics",
    date: "10 FEB 2025",
    title: "WHEN MOTION FEELS LIKE BREATHING, NOT A GIMMICK",
    excerpt:
      "Great animation doesn't shout 'look at me.' It guides your eye, softens the edges, and turns a cold screen into a living conversation...",
    image: "/hero.jpg",
    imageClassName: "object-top brightness-95 contrast-105",
  },
];

export default function BlogsSection() {
  return (
    <section
      id="insights"
      className="relative z-20 w-full bg-white px-4 py-20 text-slate-950 sm:px-6 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Header Row */}
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-slate-950 uppercase">
              <BlurText
                as="span"
                text="NOTES FROM"
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={140}
                stepDuration={0.35}
                blur={10}
                distance={40}
              />
              <BlurText
                as="span"
                text="THE LATE NIGHTS"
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Honest lessons, behind-the-scenes obsession, and love letters to
              craft that actually moves people.
            </p>
          </div>

          <a
            href="#insights"
            className="group inline-flex w-fit items-center gap-4 rounded-lg bg-[#F3F1EC] py-1.5 pr-1.5 pl-4 text-xs font-semibold tracking-[0.08em] text-slate-950 uppercase transition-colors hover:bg-[#EAE6DD]"
          >
            <span>READ THE JOURNAL</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#111315] text-white transition-transform duration-300 group-hover:translate-x-0.5">
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={15}
                strokeWidth={2}
              />
            </span>
          </a>
        </div>

        {/* 3-Column Blog Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
          {BLOG_POSTS.map((post) => (
            <article key={post.id} className="group flex flex-col">
              <a href="#insights" className="flex h-full flex-col">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${post.imageClassName ?? "object-center"}`}
                  />
                </div>

                <div className="mt-3 flex-1 rounded-xl p-4 transition-colors duration-300 group-hover:bg-[#FF4400]/[0.07]">
                  <span className="inline-flex w-fit items-center rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-slate-600 uppercase">
                    {post.date}
                  </span>

                  <h3 className="mt-3.5 text-lg leading-[1.15] font-medium tracking-[-0.02em] text-slate-950 uppercase transition-colors duration-200 group-hover:text-[#FF4400] sm:text-[21px]">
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
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-500">
                    {post.excerpt}
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
