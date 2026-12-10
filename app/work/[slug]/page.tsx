import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Navbar from "../../components/Navbar";
import BlurText from "../../components/BlurText";
import FaqSection from "../../components/FaqSection";
import Footer from "../../components/Footer";
import { PROJECTS_DATA, getProjectBySlug } from "../../lib/projects";

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* Static Sticky Project Hero Image (matching Services page sticky hero) */}
      <section className="sticky top-0 z-0 flex h-[52vh] min-h-[360px] w-full items-center justify-center overflow-hidden bg-slate-950 sm:h-[58vh] lg:h-[64vh]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          preload
          sizes="100vw"
          className="z-0 object-cover object-center select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-slate-950/35"
        />

        <div className="relative z-10 flex flex-col items-center px-4 text-center">
          <span className="mb-2 inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
            {project.num} · {project.tag}
          </span>
          <h1 className="text-[clamp(2.4rem,6.5vw,5rem)] leading-[0.94] font-semibold tracking-[-0.04em] text-white uppercase select-none">
            <BlurText
              as="span"
              text={project.title}
              effect="blur"
              animateBy="words"
              direction="top"
              staggerFrom="start"
              trigger="load"
              delay={60}
              stepDuration={0.35}
              blur={10}
              distance={35}
              className="justify-center"
            />
          </h1>
        </div>
      </section>

      {/* Rounded White Sheet Sliding Up Over Sticky Project Image */}
      <section className="relative z-10 -mt-8 mb-[15px] rounded-t-[28px] bg-white px-4 pt-10 pb-12 shadow-[0_-20px_50px_rgba(15,23,42,0.12)] sm:-mt-10 sm:rounded-t-[36px] sm:px-6 sm:pt-12 sm:pb-14 lg:px-10">
        <div className="mx-auto w-full max-w-[1180px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Summary Column with Timeline & Visit Website CTA */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <div className="inline-flex items-center gap-2 rounded-md bg-[#F3F1EC] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-slate-700 uppercase">
                <span className="text-[#DC4A20]">TIMELINE</span>
                <span aria-hidden="true">·</span>
                <span>{project.timeline}</span>
              </div>

              <h2 className="mt-4 text-[clamp(1.65rem,3vw,2.35rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-slate-950">
                {project.tagline}
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={project.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white transition hover:bg-[#DC4A20]"
                >
                  <span>Visit website</span>
                  <HugeiconsIcon
                    icon={ArrowRight02Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </a>

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#DC4A20]"
                >
                  <HugeiconsIcon
                    icon={ArrowLeft02Icon}
                    size={14}
                    strokeWidth={2}
                  />
                  <span>Back to work</span>
                </Link>
              </div>
            </div>

            {/* Right Project Story & Highlights Column */}
            <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
              {project.overview.map((paragraph, idx) => (
                <p key={`ov-${idx}`}>{paragraph}</p>
              ))}

              <h3 className="pt-2 text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-2xl">
                <BlurText
                  as="span"
                  text={project.highlightsTitle}
                  effect="blur"
                  animateBy="words"
                  direction="top"
                  staggerFrom="start"
                  trigger="view"
                  delay={80}
                  stepDuration={0.32}
                  blur={8}
                  distance={25}
                />
              </h3>

              <ul className="space-y-3 border-t border-dashed border-slate-200 pt-4">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-slate-700"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DC4A20]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="rounded-2xl bg-[#F6F7F9] p-5 text-sm leading-relaxed text-slate-700">
                {project.closingNote}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar />

      <Suspense fallback={<div className="min-h-[70vh] w-full bg-white" />}>
        <ProjectDetailContent params={params} />
      </Suspense>

      <div className="relative z-20">
        <FaqSection />
      </div>

      <Footer />
    </main>
  );
}
