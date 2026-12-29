import Image from "next/image";
import { GraduationCap, Presentation, Bot, Cpu, CheckCircle2 } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "College Training & FDP",
  description:
    "Industry-aligned embedded systems campus training, faculty development programs, robotics labs, and final-year project mentorship.",
};

export default function CollegeTrainingPage() {
  return (
    <>
      <PageBanner
        label="Academic Partnerships"
        title="College Training, Robotics Labs & Faculty Development"
        description="Bridge the gap between university syllabus and core embedded industry expectations through structured semester labs and hands-on workshops."
        breadcrumbs={[
          { label: "Training", href: "/corporate-training" },
          { label: "College Training" },
        ]}
        image="/images/arduino-board.jpg"
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="container-content grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Cpu, title: "Embedded Tracks", desc: "Multi-day campus bootcamps on C, Arduino, ESP32, STM32 & IoT." },
            { icon: Presentation, title: "Faculty Development", desc: "Hands-on FDPs equipping professors with modern CubeIDE & ROS 2 labs." },
            { icon: Bot, title: "Robotics Labs", desc: "Guidance on setting up practical microcontroller & automation benches." },
            { icon: GraduationCap, title: "Final-Year Projects", desc: "End-to-end mentorship from schematic design through live demo day." },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.title}
                className="rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#005BFF] text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[19px] font-bold text-[#0B1B30]">{c.title}</h2>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#526174]">{c.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="fdp" className="bg-[#F5F8FC] py-16 lg:py-20 border-y border-[#DFE6EF]">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-[#DFE6EF] shadow-lg">
              <Image
                src="/images/robotics-arm.jpg"
                alt="Robotics and embedded lab setup"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Faculty Development Programmes
            </p>
            <h2 className="mt-2.5 text-[30px] font-extrabold text-[#0B1B30] sm:text-[34px]">
              Empowering Educators With Current Industry Toolchains
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#526174]">
              Our FDPs modernize laboratory coursework across ECE, EEE, CSE, and Mechatronics departments with reproducible experiment manuals and open-source toolchains.
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] text-[#0B1B30]">
              {[
                "3-day and 5-day certified FDP modules",
                "Ready-to-use lab experiment sheets & sample firmware repos",
                "ARM Cortex-M, ESP32 IoT, KiCad PCB & ROS 2 tracks",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#005BFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-content max-w-3xl">
          <EnquiryForm
            title="Campus Partnership Enquiry"
            subtitle="Coordinate student workshops, semester tracks, FDPs, or lab setups."
            submitLabel="Submit College Enquiry"
            variant="college"
            defaultTopic="College / FDP"
          />
        </div>
      </section>
    </>
  );
}

