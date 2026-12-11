"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import BlurText from "./BlurText";
import { BLOG_ARTICLES } from "../lib/blogs";
import { fetchPublishedBlogs, type FullBlogArticle } from "../lib/blogs-service";

export default function BlogsSection() {
  const [featuredPosts, setFeaturedPosts] = useState<FullBlogArticle[]>(
    BLOG_ARTICLES.slice(0, 3)
  );

  useEffect(() => {
    let active = true;
    fetchPublishedBlogs().then((live) => {
      if (active && live.length > 0) setFeaturedPosts(live.slice(0, 3));
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section
      id="insights"
      className="relative z-20 mt-[15px] mb-[15px] w-full bg-white px-4 py-10 text-slate-950 sm:px-6 sm:py-12 lg:px-10"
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

          <Link
            href="/blogs"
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
          </Link>
        </div>

        {/* 3-Column Blog Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
          {featuredPosts.map((post) => (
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

                  <h3 className="mt-3.5 text-lg leading-[1.15] font-medium tracking-[-0.02em] text-slate-950 uppercase transition-colors duration-200 group-hover:text-[#DC4A20] sm:text-[21px]">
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
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
