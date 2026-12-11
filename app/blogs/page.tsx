"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import BlurText from "../components/BlurText";
import Footer from "../components/Footer";
import BlogsHero from "../components/BlogsHero";
import { BLOG_ARTICLES } from "../lib/blogs";
import { fetchPublishedBlogs, type FullBlogArticle } from "../lib/blogs-service";

export default function BlogsPage() {
  const whiteSheetRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
<<<<<<< HEAD
=======
  const [stampSpin, setStampSpin] = useState(0);
  const [noteOpen, setNoteOpen] = useState(false);
  const [articles, setArticles] = useState<FullBlogArticle[]>(BLOG_ARTICLES);

  useEffect(() => {
    let active = true;
    fetchPublishedBlogs().then((live) => {
      if (active && live.length > 0) setArticles(live);
    });
    return () => {
      active = false;
    };
  }, []);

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
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      <BlogsHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          whiteSheetRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Blog Cards Section */}
      <section
        ref={whiteSheetRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[80px] pb-12 sm:px-6 sm:pt-[95px] sm:pb-14 lg:px-10 lg:pt-[105px]"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7">
<<<<<<< HEAD
            {BLOG_ARTICLES.map((post, idx) => (
=======
            {articles.map((post) => (
>>>>>>> 89c305e (created the admin panel leads project and blogs with crud operation)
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
                      sizes="(max-width: 768px) 100vw, 33vw" loading={idx < 3 ? "eager" : "lazy"}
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
