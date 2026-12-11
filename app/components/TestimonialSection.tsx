"use client";

import Image from "next/image";
import { motion } from "motion/react";
import BlurText from "./BlurText";

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}

export interface TestimonialStat {
  figure: string;
  suffix: string;
  label: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "They translated years of physical craftsmanship into a living digital flagship.",
    author: "Jonas Lindqvist",
    role: "Atelier Nord",
    image: "/pexels-marek-piwnicki-3907296-13327776.jpg",
  },
  {
    quote:
      "DesignnCode doesn't just think in terms of designs or individual functions.",
    author: "Robin & Laura",
    role: "Periton Film",
    image: "/hero.jpg",
  },
  {
    quote:
      "Every scroll interaction feels intentional—and our launch conversion doubled overnight.",
    author: "Elena Vance",
    role: "Kove Studios",
    image: "/herobg.jpg",
  },
];

const DEFAULT_STATS: TestimonialStat[] = [
  { figure: "100", suffix: "+", label: "Projects Delivered" },
  { figure: "50", suffix: "+", label: "Brands Trust Us" },
  { figure: "5.0", suffix: "★", label: "Google Rating" },
];

// Fan layout (md and up): left card tucks under the center, right card sits on top.
const CARD_LAYOUT = [
  {
    outer: "z-[1] md:mt-10 md:-mr-4 lg:-mr-2",
    inner: "md:-rotate-[13deg]",
    enterX: 90,
  },
  { outer: "z-[2]", inner: "", enterX: 0 },
  {
    outer: "z-[3] md:mt-6 md:-ml-4 lg:-ml-2",
    inner: "md:rotate-[9deg]",
    enterX: -90,
  },
];

const LINE_OPACITIES = [0.08, 0.18, 0.3, 0.42, 0.55, 0.65, 0.55, 0.42, 0.3, 0.18, 0.08];

interface TestimonialSectionProps {
  titleLines?: string[];
  testimonials?: Testimonial[];
  stats?: TestimonialStat[];
}

export default function TestimonialSection({
  titleLines = ["Where ambitious brands", "build their digital future"],
  testimonials = DEFAULT_TESTIMONIALS,
  stats = DEFAULT_STATS,
}: TestimonialSectionProps) {
  return (
    <section
      aria-label="Client testimonials"
      className="relative w-full overflow-hidden bg-[#FFFFFF] py-16 text-slate-950 sm:py-20"
    >
      <h2 className="px-4 text-center text-[clamp(2rem,4vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.035em]">
        {titleLines.map((line) => (
          <BlurText
            key={line}
            as="span"
            text={line}
            effect="blur"
            animateBy="words"
            direction="top"
            staggerFrom="start"
            trigger="view"
            delay={70}
            stepDuration={0.35}
            blur={8}
            distance={26}
            className="justify-center"
          />
        ))}
      </h2>

      <div className="relative mt-6 md:mt-4">
        {/* Accent lines running behind the cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-[7px]"
        >
          {LINE_OPACITIES.map((opacity, idx) => (
            <span
              key={idx}
              className="block h-px w-full bg-[#DC4A20]"
              style={{ opacity }}
            />
          ))}
        </div>

        {/* Cards: swipeable row on phones, fanned out from md up */}
        <div className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-140px)] py-8 [scrollbar-width:none] md:snap-none md:items-start md:justify-center md:gap-0 md:overflow-visible md:px-0 md:py-14 [&::-webkit-scrollbar]:hidden">
          {testimonials.slice(0, 3).map((item, idx) => {
            const layout = CARD_LAYOUT[idx];
            return (
              <motion.div
                key={item.author}
                initial={{ opacity: 0, x: layout.enterX, y: 40 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.8,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative w-[280px] shrink-0 snap-center hover:z-10 md:w-[230px] lg:w-[300px] ${layout.outer}`}
              >
                <figure
                  className={`relative flex h-[440px] flex-col items-center overflow-hidden rounded-[20px] border-[3px] border-white bg-[#141619] px-6 pt-11 pb-7 text-center text-white shadow-[0_14px_40px_rgba(15,23,42,0.14)] transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:rotate-0 md:h-[400px] md:px-5 md:pt-8 lg:h-[460px] lg:px-7 lg:pt-12 ${layout.inner}`}
                >
                  {/* Blurred backdrop of the same picture */}
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="300px"
                    className="scale-125 object-cover blur-xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#141619]/60 via-[#141619]/75 to-[#141619]/95" />

                  <div className="relative h-[180px] w-[180px] shrink-0 overflow-hidden rounded-full ring-1 ring-white/20 md:h-[140px] md:w-[140px] lg:h-[190px] lg:w-[190px]">
                    <Image
                      src={item.image}
                      alt={item.author}
                      fill
                      sizes="190px"
                      className="object-cover"
                    />
                  </div>

                  <blockquote className="relative my-auto text-[17px] leading-[1.3] font-medium tracking-[-0.02em] md:text-[15px] lg:text-lg">
                    “{item.quote}”
                  </blockquote>

                  <figcaption className="relative w-full border-t border-white/15 pt-4">
                    <p className="text-sm font-semibold">{item.author}</p>
                    <p className="mt-1 text-xs text-white/70">{item.role}</p>
                  </figcaption>
                </figure>
              </motion.div>
            );
          })}
        </div>
      </div>

      <dl className="mx-auto mt-4 flex max-w-[640px] items-start justify-center divide-x divide-slate-950/10 px-4 text-center">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-1 flex-col-reverse px-2 sm:px-6">
            <dt className="mt-1 text-xs text-slate-600 sm:text-sm">
              {stat.label}
            </dt>
            <dd className="text-3xl font-semibold tracking-[-0.03em] sm:text-[42px] sm:leading-none">
              {stat.figure}
              <span className="ml-0.5 text-[0.55em] text-[#DC4A20]">
                {stat.suffix}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
