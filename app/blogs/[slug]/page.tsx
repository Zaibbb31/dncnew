import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../../components/Navbar";
import BlurText from "../../components/BlurText";
import Footer from "../../components/Footer";
import { BLOG_ARTICLES } from "../../lib/blogs";
import { fetchBlogBySlug } from "../../lib/blogs-service";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);

  if (!post || post.status === "draft") {
    notFound();
  }

  const hasRichContent = Boolean(post.content && post.content.trim().length > 0);

  return (
    <article className="mx-auto w-full max-w-[1180px] px-4 pt-28 pb-10 sm:px-6 sm:pt-32 sm:pb-12 lg:px-10">
      {/* Wide Rounded Cover Image */}
      <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[25/9]">
        <Image
          src={post.image || "/hero.jpg"}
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

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.06em] text-slate-500 uppercase">
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            {post.author && (
              <>
                <span aria-hidden="true">·</span>
                <span>{post.author}</span>
              </>
            )}
          </div>

          <Link
            href="/blogs"
            className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#0A24FF]"
          >
            <HugeiconsIcon icon={ArrowLeft02Icon} size={14} strokeWidth={2} />
            <span>Back to all blogs</span>
          </Link>
        </div>

        {/* Right Article Body Column */}
        <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
          {hasRichContent ? (
            <div
              className="dnc-prose"
              dangerouslySetInnerHTML={{ __html: post.content! }}
            />
          ) : (
            <>
              {post.paragraphs.map((paragraph, idx) => (
                <p key={`p-${idx}`}>{paragraph}</p>
              ))}

              {post.subheading && (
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
              )}

              {post.closingParagraphs.map((paragraph, idx) => (
                <p key={`cp-${idx}`}>{paragraph}</p>
              ))}
            </>
          )}

          {/* Dynamic FAQs */}
          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-10 border-t border-dashed border-slate-200 pt-8">
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-3">
                {post.faqs.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-xl border border-slate-200 bg-[#F9F8F6] px-5 py-4"
                  >
                    <summary className="cursor-pointer list-none font-semibold text-slate-950 transition group-open:text-[#DC4A20]">
                      {faq.question}
                    </summary>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />
      <Suspense fallback={<div className="min-h-[70vh] w-full bg-white" />}>
        <BlogDetailContent params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}
