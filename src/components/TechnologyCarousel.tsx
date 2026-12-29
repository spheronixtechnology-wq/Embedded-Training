"use client";

import { CAROUSEL_TECHNOLOGIES } from "@/data/technologies";
import TechnologyAccordion from "./TechnologyAccordion";
import ScrollReveal from "./ScrollReveal";

export default function TechnologyCarousel() {
  const doubled = [...CAROUSEL_TECHNOLOGIES, ...CAROUSEL_TECHNOLOGIES];

  return (
    <section id="technologies" className="bg-white py-20 lg:py-[92px] border-b border-[#DFE6EF]">
      <div className="container-content text-center">
        <ScrollReveal>
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            Technologies Covered
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
            Technologies Across the Embedded Engineering Stack
          </h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[16.5px] leading-[1.6] text-[#526174] sm:text-[17.5px]">
            Explore the hardware platforms, development tools and communication protocols used in modern embedded systems.
          </p>
        </ScrollReveal>
      </div>

      {/* Smooth Horizontal Logo Carousel */}
      <div className="relative mt-12 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="tech-marquee-track py-2">
          {doubled.map((tech, idx) => (
            <div
              key={`${tech.id}-${idx}`}
              className="mx-2.5 flex h-[74px] w-[172px] shrink-0 items-center justify-center gap-3 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC]/70 px-4 transition-all duration-200 hover:border-[#005BFF]/45 hover:bg-white hover:shadow-md hover:shadow-[#005BFF]/8"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] font-mono text-[11px] font-bold tracking-tight text-white shadow-xs"
                style={{ backgroundColor: tech.accent }}
              >
                {tech.short}
              </span>
              <div className="min-w-0 text-left">
                <p className="truncate text-[13.5px] font-bold leading-tight text-[#0B1B30]">
                  {tech.name}
                </p>
                <p className="truncate text-[11px] font-medium text-[#526174]">
                  {tech.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-content">
        <TechnologyAccordion />
      </div>
    </section>
  );
}

