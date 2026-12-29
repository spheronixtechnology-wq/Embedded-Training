import Image from "next/image";
import { CheckCircle2, Building2, Users, Wrench, Target } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import FAQAccordion from "@/components/FAQAccordion";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Training",
  description:
    "Customised embedded systems, STM32 firmware, FreeRTOS, Embedded Linux, IoT, and automotive workshops for engineering teams.",
};

const BENEFITS = [
  "Accelerate onboarding for junior and lateral firmware hires",
  "Standardize coding discipline (MISRA-C, Git CI, unit mocking)",
  "Align curriculum directly to your product MCU and RTOS stack",
  "Improve lab bring-up and HardFault debugging turnaround time",
  "Delivered on-site, live online, or inside Bengaluru hardware labs",
  "Measurable hands-on capstone evaluations for every cohort",
];

const TRACKS = [
  {
    title: "STM32 & Bare-Metal Firmware Bootcamp",
    duration: "5 Days • Intensive",
    desc: "Clock trees, timers, DMA, UART/SPI/I2C drivers, NVIC preemption, and SWD debugging.",
  },
  {
    title: "FreeRTOS & Deterministic Architecture",
    duration: "4 Days • Intermediate",
    desc: "Scheduling internals, mutex inheritance, IPC buffers, stack safety, and timing trace analysis.",
  },
  {
    title: "Embedded Linux & BSP Engineering",
    duration: "5–10 Days • Advanced",
    desc: "U-Boot, Device Trees, Buildroot/Yocto basics, kernel modules, and systemd services.",
  },
  {
    title: "Automotive CAN-FD & UDS Diagnostics",
    duration: "4 Days • Specialist",
    desc: "DBC signal packing, CAN error handling, ISO-TP, UDS services, and bootloader fundamentals.",
  },
];

export default function CorporateTrainingPage() {
  return (
    <>
      <PageBanner
        label="Enterprise Upskilling"
        title="Customised Embedded Training for Engineering Teams"
        description="Equip R&D, firmware, hardware, and QA teams with practical hands-on mastery tailored to your silicon platforms and shipping timelines."
        breadcrumbs={[{ label: "Corporate Training" }]}
        image="/images/path-corporate.jpg"
      />

      {/* Benefits + Image */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Why Spheronix
            </p>
            <h2 className="mt-2.5 text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
              Built by Engineers Who Ship Hardware
            </h2>
            <p className="mt-3 text-[16px] leading-[1.65] text-[#526174]">
              Rather than generic slide decks, our corporate cohorts execute live bring-up, debugging, and code-review exercises modelled directly on real product challenges.
            </p>
            <ul className="mt-6 space-y-3">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[15px] text-[#0B1B30]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#005BFF]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[12px] border border-[#DFE6EF] shadow-lg">
              <Image
                src="/images/path-corporate.jpg"
                alt="Corporate embedded systems workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Workshops & Custom Programs */}
      <section id="workshops" className="bg-[#F5F8FC] py-16 lg:py-20 border-y border-[#DFE6EF]">
        <div className="container-content">
          <h2 className="text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
            Popular Corporate &amp; Technical Workshops
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {TRACKS.map((tr) => (
              <div
                key={tr.title}
                className="rounded-[12px] border border-[#DFE6EF] bg-white p-6"
              >
                <span className="inline-block rounded-[4px] bg-[#EBF2FF] px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#0045D8]">
                  {tr.duration}
                </span>
                <h3 className="mt-3 text-[20px] font-bold text-[#0B1B30]">{tr.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#526174]">{tr.desc}</p>
              </div>
            ))}
          </div>

          {/* 4-Step Delivery Process */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, step: "01", title: "Skill Discovery", desc: "Assess current team proficiency and target MCU/RTOS stack." },
              { icon: Wrench, step: "02", title: "Syllabus Design", desc: "Tailor labs, code exercises, and hardware kits to your domain." },
              { icon: Users, step: "03", title: "Live Delivery", desc: "Instructor-led classroom, online, or hybrid hardware sprints." },
              { icon: Building2, step: "04", title: "Evaluation", desc: "Capstone review and structured competency feedback report." },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.step}
                  className="rounded-[12px] border border-[#DFE6EF] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#005BFF]" />
                    <span className="font-mono text-[13px] font-bold text-[#005BFF]">
                      {p.step}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold text-[#0B1B30]">{p.title}</h3>
                  <p className="mt-1.5 text-[14px] text-[#526174]">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Form + FAQ */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-content grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm
              title="Request a Corporate Training Proposal"
              subtitle="Share your team size, target technologies, and preferred schedule."
              submitLabel="Submit Team Request"
              variant="corporate"
              defaultTopic="Corporate Upskilling"
            />
          </div>
          <div className="lg:col-span-5">
            <h3 className="mb-4 text-[22px] font-bold text-[#0B1B30]">
              Corporate FAQs
            </h3>
            <FAQAccordion
              items={[
                {
                  question: "What is the minimum cohort size?",
                  answer: "We run bespoke corporate batches starting from 8 engineers up to multi-team tracks of 60+ participants.",
                },
                {
                  question: "Can sessions use our own hardware boards?",
                  answer: "Yes. We routinely adapt lab exercises to your proprietary boards or STM32/ESP32/TI/NXP reference kits.",
                },
                {
                  question: "Do you sign NDAs for product-specific training?",
                  answer: "Yes, standard mutual NDAs can be executed prior to sharing architecture context.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}

