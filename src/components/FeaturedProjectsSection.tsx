import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import ScrollReveal from "./ScrollReveal";

export default function FeaturedProjectsSection() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section className="bg-white py-20 lg:py-[92px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Hands-On Capstone Builds
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
              Real Hardware Projects Students Build
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#526174]">
              Graduate with GitHub-documented, oscilloscope-verified prototypes across EV automotive, Edge AI, and autonomous robotics.
            </p>
          </div>
          <Link
            href="/projects"
            className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-[6px] border border-[#005BFF] bg-white px-5 text-[14px] font-semibold text-[#005BFF] transition-colors hover:bg-[#005BFF] hover:text-white"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>

        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, idx) => (
            <ScrollReveal key={p.slug} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-xl">
                <Link
                  href={`/projects/${p.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-[#071829]"
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-[4px] bg-[#005BFF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
                    {p.category}
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#526174]">
                    <span>{p.difficulty}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                      {p.duration}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-[18.5px] font-bold leading-[1.3] text-[#0B1B30] group-hover:text-[#005BFF]">
                    <Link href={`/projects/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#526174] line-clamp-3">
                    {p.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-[4px] border border-[#DFE6EF] bg-[#F5F8FC] px-2 py-0.5 text-[11.5px] font-medium text-[#0B1B30]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
                    >
                      Inspect Project Specs
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

