import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { CircuitCornerAccent } from "./CircuitAccent";

const ACHIEVEMENTS = [
  "Improve firmware development",
  "Accelerate employee onboarding",
  "Strengthen debugging skills",
  "Develop real-time applications",
  "Build practical IoT solutions",
  "Improve hardware engineering skills",
];

export default function CorporateTrainingSection() {
  return (
    <section className="relative overflow-hidden bg-[#020D17] py-20 lg:py-[96px] text-white">
      {/* Subtle PCB texture & electric blue ambient accent */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14]"
        style={{ backgroundImage: "url(/images/stm32-board.jpg)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#020D17] via-[#071829]/92 to-[#0045D8]/30"
        aria-hidden="true"
      />
      <CircuitCornerAccent className="absolute top-0 right-0 w-[280px]" opacity={0.18} />

      <div className="container-content relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <ScrollReveal className="lg:col-span-6">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#147BFF]">
              Corporate &amp; Academic Solutions
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px] lg:text-[40px]">
              Upgrade Your Engineering Team&apos;s Embedded Skills
            </h2>
            <p className="mt-4 max-w-xl text-[16.5px] leading-[1.65] text-[#D1D5DB]">
              Customised embedded systems, firmware and IoT training for companies, colleges and engineering teams.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/corporate-training"
                className="group inline-flex h-[54px] items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#0045D8]"
              >
                <span>Discuss Your Training Requirements</span>
                <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-[12px] border border-white/15 bg-[#071829]/90 p-7 shadow-2xl sm:p-8">
              <h3 className="text-[21px] font-bold text-white">
                What We Help Engineering Teams Achieve
              </h3>
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {ACHIEVEMENTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[8px] border border-white/10 bg-[#020D17]/55 p-3.5"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#005BFF] text-white">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.8} />
                    </span>
                    <span className="text-[14.5px] font-medium leading-[1.4] text-[#E6EEF8]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

