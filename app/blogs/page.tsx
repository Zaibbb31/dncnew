"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import Footer from "../components/Footer";
import { BLOG_ARTICLES } from "../lib/blogs";

export default function BlogsPage() {
  const whiteSheetRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!whiteSheetRef.current) return;
      const rect = whiteSheetRef.current.getBoundingClientRect();
      setIsLightBg(rect.top <= 88);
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

      {/* Static Sticky Hero Banner using current Home Hero Background */}
      <section className="sticky top-0 z-0 mb-[15px] flex h-[52vh] min-h-[360px] w-full items-center justify-center overflow-hidden bg-slate-950 sm:h-[58vh] lg:h-[62vh]">
        <Image
          src="/Thoughtful%20Designer%E2%80%99s%20Blog%20Workspace.png"
          alt="DesignnCode Studio Blogs Hero"
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-center select-none md:hidden"
        />
        <Image
          src="/Creative%20Blog%20Workspace%20Ideas.png"
          alt="DesignnCode Studio Blogs Hero"
          fill
          preload
          sizes="100vw"
          className="z-0 hidden object-cover object-center select-none md:block"
        />
        <div className="hero-noise pointer-events-none absolute inset-0 z-[1]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-slate-950/20"
        />

        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <p className="font-caveat mb-1 text-2xl font-medium tracking-tight text-white/95 sm:text-3xl">
            Our
          </p>
          <h1 className="text-[clamp(3.25rem,8.5vw,5.75rem)] leading-[0.9] font-semibold tracking-[-0.045em] text-[#D8E66B] uppercase select-none">
            <BlurText
              as="span"
              text="BLOGS"
              effect="blur"
              animateBy="letters"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={60}
              stepDuration={0.35}
              blur={10}
              distance={40}
              className="justify-center"
            />
          </h1>
        </div>
      </section>

      {/* Rounded White Sheet & Cards Sliding Up Over Static Hero */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 -mt-8 mb-[15px] rounded-t-[28px] bg-white px-4 pt-10 pb-12 shadow-[0_-20px_50px_rgba(15,23,42,0.12)] sm:-mt-10 sm:rounded-t-[36px] sm:px-6 sm:pt-12 sm:pb-14 lg:px-10"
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
