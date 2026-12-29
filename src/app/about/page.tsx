import Image from "next/image";
import { Target, Eye, Cpu, ShieldCheck, Wrench, Users } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import TrainingProcessSection from "@/components/TrainingProcessSection";
import FinalCTASection from "@/components/FinalCTASection";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Spheronix Technology Pvt. Ltd. and our mission to cultivate practical embedded systems, robotics, and IoT engineers.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        label="About Spheronix Technology"
        title="Silicon-to-Cloud Engineering Education"
        description="Spheronix Embedded Academy is the dedicated training division of Spheronix Technology Pvt. Ltd., based in Electronic City, Bengaluru."
        breadcrumbs={[{ label: "About Us" }]}
        image="/images/hero-pcb.jpg"
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Who We Are
            </p>
            <h2 className="text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
              Bridging Academic Theory and Production Silicon
            </h2>
            <p className="text-[16px] leading-[1.7] text-[#526174]">
              {SITE_CONFIG.companyName} engineers systems across artificial intelligence, robotics, embedded hardware, IoT, and modern software. Spheronix Embedded Academy translates that active engineering practice into structured training programs for students, graduates, universities, and corporate R&amp;D teams.
            </p>
            <p className="text-[16px] leading-[1.7] text-[#526174]">
              Every cohort revolves around genuine hardware bring-up—datasheets, registers, oscilloscopes, logic analyzers, Git code reviews, and fault triage—rather than passive slide reading.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-[#DFE6EF] shadow-lg">
              <Image
                src="/images/path-labs.jpg"
                alt="Spheronix embedded systems lab bench"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] py-16 border-y border-[#DFE6EF]">
        <div className="container-content grid gap-6 md:grid-cols-2">
          <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#005BFF] text-white">
              <Target className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-[22px] font-bold text-[#0B1B30]">Our Mission</h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#526174]">
              To train self-reliant embedded engineers who read datasheets fluently, debug confidently on real hardware, and write clean, reliable firmware ready for commercial products.
            </p>
          </div>
          <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#071829] text-[#147BFF]">
              <Eye className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-[22px] font-bold text-[#0B1B30]">Our Vision</h3>
            <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[#526174]">
              To establish a rigorous, practitioner-led academy empowering India&apos;s next generation of embedded, EV automotive, robotics, and Edge AI hardware builders.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-content">
          <h2 className="text-center text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
            Our Engineering Methodology
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Cpu, title: "Hardware First", desc: "Real STM32, ESP32, Linux SBC, and lab probe exercises." },
              { icon: Wrench, title: "Datasheet Driven", desc: "Register-level clarity before leaning on abstraction layers." },
              { icon: ShieldCheck, title: "Defensive Coding", desc: "Static checks, fault handlers, and clean Git workflows." },
              { icon: Users, title: "Mentor Reviews", desc: "Direct architecture and debugging feedback each week." },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-6">
                  <Icon className="h-6 w-6 text-[#005BFF]" />
                  <h3 className="mt-3 text-[18px] font-bold text-[#0B1B30]">{v.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#526174]">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TrainingProcessSection />

      <FinalCTASection />
    </>
  );
}

