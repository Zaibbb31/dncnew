import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../../components/Navbar";
import BlurText from "../../components/BlurText";
import Footer from "../../components/Footer";
import { BLOG_ARTICLES, getBlogBySlug } from "../../lib/blogs";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <article className="mx-auto w-full max-w-[1180px] px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-24 lg:px-10 lg:pb-28">
        {/* Wide Rounded Cover Image */}
        <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[25/9]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            preload
            sizes="(max-width: 1200px) 100vw, 1180px"
            className={`object-cover ${post.imageClassName ?? "object-center"}`}
          />
        </div>

        {/* 2-Column Editorial Layout Below Image */}
        <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header Column */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h1 className="text-[clamp(1.85rem,3.3vw,2.75rem)] leading-[1.03] font-semibold tracking-[-0.03em] text-[#0A24FF] uppercase">
              <BlurText
                as="span"
                text={post.title}
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="load"
                delay={60}
                stepDuration={0.35}
                blur={10}
                distance={35}
              />
            </h1>

            <div className="mt-4 flex items-center gap-3 text-xs font-medium tracking-[0.06em] text-slate-500 uppercase">
              <span>{post.date}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readTime}</span>
            </div>

            <Link
              href="/blogs"
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#0A24FF]"
            >
              <HugeiconsIcon
                icon={ArrowLeft02Icon}
                size={14}
                strokeWidth={2}
              />
              <span>Back to all blogs</span>
            </Link>
          </div>

          {/* Right Article Body Column */}
          <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
            {post.paragraphs.map((paragraph, idx) => (
              <p key={`p-${idx}`}>{paragraph}</p>
            ))}

            <h2 className="pt-2 text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-2xl">
              <BlurText
                as="span"
                text={post.subheading}
                effect="blur"
                animateBy="words"
                direction="top"
                staggerFrom="start"
                trigger="view"
                delay={80}
                stepDuration={0.35}
                blur={8}
                distance={25}
              />
            </h2>

            {post.closingParagraphs.map((paragraph, idx) => (
              <p key={`cp-${idx}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
