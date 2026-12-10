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
import { SERVICES_DATA, getServiceBySlug } from "../../lib/services";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-[1180px] px-4 pt-28 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-10">
      {/* Wide Rounded Cover Image */}
      <div className="relative aspect-[16/8.5] w-full overflow-hidden rounded-2xl bg-slate-100 sm:aspect-[25/9]">
        <Image
          src={service.image}
          alt={service.title}
          fill
          preload
          sizes="(max-width: 1200px) 100vw, 1180px"
          className="object-cover object-center"
        />
      </div>

      {/* 2-Column Editorial Layout Below Image */}
      <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Header Column */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <span className="inline-flex items-center rounded-md bg-[#F3F1EC] px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-slate-700 uppercase">
            {service.num} · {service.timeline}
          </span>

          <h1 className="mt-4 text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-[#263BBF] uppercase">
            <BlurText
              as="span"
              text={service.title}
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

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {service.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {service.capabilities.map((cap) => (
              <span
                key={cap}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {cap.replace(/,$/, "")}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#141619] px-5 py-2.5 text-xs font-semibold tracking-tight text-white transition hover:bg-black"
            >
              <span>Start this service</span>
              <HugeiconsIcon
                icon={ArrowRight02Icon}
                size={14}
                strokeWidth={2}
              />
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-slate-950 uppercase transition-colors hover:text-[#263BBF]"
            >
              <HugeiconsIcon
                icon={ArrowLeft02Icon}
                size={14}
                strokeWidth={2}
              />
              <span>All services</span>
            </Link>
          </div>
        </div>

        {/* Right Detail Body Column */}
        <div className="space-y-6 text-[15px] leading-[1.75] text-slate-800 sm:text-base lg:col-span-7">
          {service.overview.map((paragraph, idx) => (
            <p key={`ov-${idx}`}>{paragraph}</p>
          ))}

          <h2 className="pt-3 text-xl font-semibold tracking-[-0.02em] text-slate-950 uppercase sm:text-2xl">
            <BlurText
              as="span"
              text={service.deliverablesTitle}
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
          </h2>

          <ul className="space-y-3 border-t border-dashed border-slate-200 pt-4">
            {service.deliverables.map((item) => (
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
            {service.closingNote}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg />

      <Suspense fallback={<div className="min-h-[70vh] w-full bg-white" />}>
        <ServiceDetailContent params={params} />
      </Suspense>

      <FaqSection />
      <Footer />
    </main>
  );
}
