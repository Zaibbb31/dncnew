"use client";

import Image from "next/image";
import gsap from "gsap";
import { motion } from "motion/react";
import HeroShell, {
  HeroCard,
  HeroFan,
  HeroFloat,
  heroLineClass,
  heroWordClass,
  type PageHeroProps,
} from "./HeroShell";
import { PROJECTS_DATA } from "../lib/projects";

const FLOATING_PROJECTS = PROJECTS_DATA.slice(0, 4);
const PILL_PROJECTS = PROJECTS_DATA.slice(4, 8);

// Cycles project shots through the headline pill.
function animateWork(hero: HTMLElement) {
  const shots = gsap.utils.toArray<HTMLElement>(
    hero.querySelectorAll(".wh-shot"),
  );
  gsap.set(shots.slice(1), { yPercent: 100 });
  const cycle = gsap.timeline({ repeat: -1, delay: 2 });
  shots.forEach((shot, i) => {
    const next = shots[(i + 1) % shots.length];
    const at = i * 1.9;
    cycle
      .set(next, { yPercent: 100 }, at)
      .to(shot, { yPercent: -100, duration: 0.7, ease: "power3.inOut" }, at + 1.2)
      .to(next, { yPercent: 0, duration: 0.7, ease: "power3.inOut" }, at + 1.2);
  });
}

export default function WorkHero(props: PageHeroProps) {
  return (
    <HeroShell
      {...props}
      bg="#241643"
      accent="#D8E66B"
      glow="rgba(167,139,250,0.28)"
      eyebrow="Selected work"
      title="Projects built to be seen and remembered."
      description="A look at the stores, flagships, and brand experiences we've designed, built, and launched."
      cta="Explore all projects"
      deal="center"
      animate={animateWork}
      floating={FLOATING_PROJECTS.map((project, idx) => (
        <HeroFloat key={project.slug} slot={idx as 0 | 1 | 2 | 3}>
          <HeroCard href={`/work/${project.slug}`} label={project.title}>
            <Image
              src={project.image}
              alt=""
              fill
              sizes="200px"
              loading="eager"
              draggable={false}
              className="scale-150 object-cover transition-transform duration-500 group-hover:scale-[1.65]"
            />
          </HeroCard>
        </HeroFloat>
      ))}
      mobilePreview={
        <HeroFan
          items={FLOATING_PROJECTS.map((project) => ({
            href: `/work/${project.slug}`,
            label: project.title,
            node: (
              <Image
                src={project.image}
                alt=""
                fill
                sizes="150px"
                loading="eager"
                className="scale-150 object-cover"
              />
            ),
          }))}
        />
      }
      headline={
        <>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>Projects</span>
            <span className={heroWordClass}>built</span>
          </span>
          <span aria-hidden="true" className={heroLineClass}>
            <span className={heroWordClass}>to be</span>
            <span className="hero-pill relative inline-block h-[0.72em] w-[1.35em] shrink-0 overflow-hidden rounded-full bg-white/10">
              {PILL_PROJECTS.map((project, idx) => (
                <span
                  key={project.slug}
                  className={`wh-shot absolute inset-0 ${idx > 0 ? "motion-reduce:hidden" : "z-[1]"}`}
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="110px"
                    loading="eager"
                    className="scale-150 object-cover"
                  />
                </span>
              ))}
            </span>
            <span className={heroWordClass}>seen &</span>
          </span>
          <span aria-hidden="true" className="relative inline-block">
            <span className={heroLineClass}>
              <span className={`${heroWordClass} text-[#D8E66B]`}>
                Remembered.
              </span>
            </span>
            <span className="hero-underline absolute right-0 -bottom-1.5 left-0 h-[3px] rounded-full bg-[#D8E66B]/85" />
            <span className="hero-pop absolute top-[0.12em] -right-[1.1em] hidden h-[0.8em] w-[0.8em] sm:block">
              <motion.span
                whileHover={{ scale: 1.35 }}
                transition={{ type: "spring", stiffness: 320, damping: 12 }}
                className="block h-full w-full"
              >
                <svg viewBox="0 0 120 120" className="hero-spin h-full w-full">
                  {[0, 30, 60, 90, 120, 150].map((angle) => (
                    <rect
                      key={angle}
                      x="53"
                      y="8"
                      width="14"
                      height="104"
                      rx="7"
                      fill="#FF8A5B"
                      transform={`rotate(${angle} 60 60)`}
                    />
                  ))}
                  <circle cx="60" cy="60" r="20" fill="#241643" />
                </svg>
              </motion.span>
            </span>
          </span>
        </>
      }
    />
  );
}
