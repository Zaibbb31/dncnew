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
    title: "WHY YOUR BRAND ISN'T CONVERTING (AND HOW TO FIX IT)",
    excerpt:
      "Most brands don't have a visibility problem. They have a clarity problem. When a potential client lands on your page...",
    image: "/hero.jpg",
    imageClassName: "object-center",
  },
  {
    id: "designing-slower",
    date: "28 JAN 2025",
    title: "THE CASE FOR DESIGNING SLOWER",
    excerpt:
      "There is enormous pressure in the creative industry to move fast. Clients want quick turnarounds, yet lasting systems take space...",
    image: "/herobg.jpg",
    imageClassName: "object-center",
  },
  {
    id: "african-design-aesthetics",
    date: "10 FEB 2025",
    title:
      "WHAT AFRICAN DESIGN AESTHETICS ARE TEACHING THE GLOBAL CREATIVE INDUSTRY",
    excerpt:
      "For too long, African visual culture was treated as an influence to be borrowed rather than a tradition to build from...",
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
                text="INSIGHTS FROM"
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
                text="OUR STUDIO"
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
              We spill the tea, share the process, and occasionally roast bad
              design.
            </p>
          </div>

          <a
            href="#insights"
            className="group inline-flex w-fit items-center gap-4 rounded-lg bg-[#F3F1EC] py-1.5 pr-1.5 pl-4 text-xs font-semibold tracking-[0.08em] text-slate-950 uppercase transition-colors hover:bg-[#EAE6DD]"
          >
            <span>LATEST INSIGHTS</span>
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
