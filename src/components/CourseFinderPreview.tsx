import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, GitBranch } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

export default function CourseFinderPreview() {
  return (
    <section className="bg-white py-20 lg:py-[96px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            Guided Selection
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
            Choose What to Learn Next
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#526174]">
            Not sure where to begin? Match your current background to a structured sequence or explore our full capability map.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {/* Card 1: Find Your Starting Point */}
          <ScrollReveal>
            <article className="group flex h-full flex-col rounded-[12px] border border-[#CFE0FF] bg-[#EBF2FF]/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/50 hover:shadow-xl hover:shadow-[#005BFF]/8 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#005BFF] text-white">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="text-[24px] font-bold text-[#0B1B30]">
                  Find Your Starting Point
                </h3>
              </div>

              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[#526174]">
                Answer a few questions about your experience and career goals to discover suitable training programmes.
              </p>

              {/* Crisp UI Assessment Preview */}
              <div className="mt-6 rounded-[10px] border border-[#DFE6EF] bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between text-[11.5px] font-semibold text-[#526174]">
                  <span>Step 2 of 6 • Programming Experience</span>
                  <span className="text-[#005BFF]">33%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EBF2FF]">
                  <div className="h-full w-1/3 rounded-full bg-[#005BFF]" />
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {[
                    { label: "New to C Programming", active: false },
                    { label: "Comfortable with C Pointers", active: true },
                    { label: "Hands-on with Arduino", active: false },
                    { label: "STM32 / RTOS Ready", active: false },
                  ].map((opt) => (
                    <div
                      key={opt.label}
                      className={`flex items-center justify-between rounded-[6px] border px-3 py-2 text-[12px] font-semibold ${
                        opt.active
                          ? "border-[#005BFF] bg-[#EBF2FF] text-[#0045D8]"
                          : "border-[#DFE6EF] bg-[#F5F8FC] text-[#526174]"
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {opt.active && (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#005BFF]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Link
                  href="/course-finder"
                  className="inline-flex h-[50px] items-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#0045D8]"
                >
                  <span>Find My Course</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </ScrollReveal>

          {/* Card 2: Explore the Embedded Skill Map */}
          <ScrollReveal delay={0.08}>
            <article className="group flex h-full flex-col rounded-[12px] border border-[#CFE0FF] bg-[#EBF2FF]/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/50 hover:shadow-xl hover:shadow-[#005BFF]/8 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#071829] text-[#147BFF]">
                  <GitBranch className="h-5 w-5" />
                </span>
                <h3 className="text-[24px] font-bold text-[#0B1B30]">
                  Explore the Embedded Skill Map
                </h3>
              </div>

              <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[#526174]">
                Explore engineering technologies and learning programmes according to your current skill level.
              </p>

              {/* Crisp Connected Skill Roadmap Visual */}
              <div className="mt-6 rounded-[10px] border border-[#DFE6EF] bg-white p-4 shadow-sm">
                <div className="grid grid-cols-4 gap-2 text-center text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#526174] mb-3">
                  <span>Found.</span>
                  <span>Begin.</span>
                  <span>Interm.</span>
                  <span>Adv.</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    ["C Basics", "Pointers", "Bare-Metal", "MISRA-C"],
                    ["GPIO", "Timers", "STM32 DMA", "Bootloader"],
                    ["UART", "SPI / I2C", "FreeRTOS", "Linux BSP"],
                  ].map((row, rIdx) => (
                    <div key={rIdx} className="relative grid grid-cols-4 gap-2 items-center">
                      <div className="pointer-events-none absolute inset-x-4 top-1/2 h-[2px] -translate-y-1/2 bg-[#CFE0FF]" />
                      {row.map((node, cIdx) => (
                        <div
                          key={node}
                          className={`relative z-10 rounded-[5px] border px-1.5 py-1.5 text-center text-[11px] font-semibold ${
                            cIdx === 2
                              ? "border-[#005BFF] bg-[#005BFF] text-white"
                              : cIdx === 3
                                ? "border-[#071829] bg-[#071829] text-white"
                                : "border-[#CFE0FF] bg-[#F5F8FC] text-[#0B1B30]"
                          }`}
                        >
                          {node}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Link
                  href="/skill-map"
                  className="inline-flex h-[50px] items-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#0045D8]"
                >
                  <span>Open Skill Map</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

