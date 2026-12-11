"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WorkHero from "../components/WorkHero";
import { PROJECTS_DATA } from "../lib/projects";
import {
  fetchPublishedProjects,
  type FullProjectDetail,
} from "../lib/projects-service";

export default function WorkPage() {
  const gridRef = useRef<HTMLElement>(null);
  const [isLightBg, setIsLightBg] = useState(false);
  const [projects, setProjects] = useState<FullProjectDetail[]>(PROJECTS_DATA);

  useEffect(() => {
    let active = true;
    fetchPublishedProjects().then((live) => {
      if (active && live.length > 0) setProjects(live);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main id="top" className="min-h-screen w-full bg-white text-slate-950">
      <Navbar isLightBg={isLightBg} />

      <WorkHero
        onLightBgChange={setIsLightBg}
        onExplore={() =>
          gridRef.current?.scrollIntoView({ behavior: "smooth" })
        }
      />

      {/* Static 2-Column Staggered Projects Grid */}
      <section
        ref={gridRef}
        className="relative z-10 mb-[15px] bg-white px-4 pt-[80px] pb-12 sm:px-6 sm:pt-[95px] sm:pb-14 lg:px-10 lg:pt-[115px]"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:gap-x-12 lg:gap-y-14">
            {projects.map((project, idx) => (
              <article
                key={project.slug}
                className={idx % 2 === 1 ? "md:mt-10 lg:mt-12" : ""}
              >
                <div className="group">
                  <Link href={`/work/${project.slug}`} className="block">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-[6px] border-[#141619] bg-[#141619] shadow-[0_24px_60px_rgba(15,23,42,0.12)] sm:border-[8px]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        loading={idx < 2 ? "eager" : "lazy"}
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>

                    <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 transition-colors group-hover:text-[#DC4A20] sm:text-2xl">
                      {project.title}
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center border border-slate-300 px-2.5 py-1 text-[10px] font-semibold tracking-[0.08em] text-slate-700 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
