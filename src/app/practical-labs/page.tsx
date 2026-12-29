import { Suspense } from "react";
import PageBanner from "@/components/PageBanner";
import PracticalLabsClient from "@/components/PracticalLabsClient";
import EmbeddedQuiz from "@/components/EmbeddedQuiz";
import FinalCTASection from "@/components/FinalCTASection";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { Cpu, Bug, Activity } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Practical Labs",
  description:
    "Explore hands-on Embedded C, Arduino, STM32, IoT, and Firmware Debugging practice challenges with sample firmware code.",
};

export default function PracticalLabsPage() {
  return (
    <>
      <PageBanner
        label="Hands-On Firmware Workbench"
        title="Practical Labs & Debugging Challenges"
        description="Strengthen low-level engineering instincts through structured coding exercises, hardware simulation previews, and real-world fault triage scenarios."
        breadcrumbs={[{ label: "Practical Labs" }]}
        image="/images/path-labs.jpg"
      />

      {/* Lab Highlights */}
      <section className="bg-white py-12 border-b border-[#DFE6EF]">
        <div className="container-wide grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: "Register-Level Practice",
              desc: "Inspect atomic bit masking, peripheral clock gating, and zero-copy DMA rings.",
            },
            {
              icon: Bug,
              title: "Fault Triage Exercises",
              desc: "Practice decoding Cortex-M HardFault frames, CFSR flags, and race conditions.",
            },
            {
              icon: Activity,
              title: "Waveform Verification",
              desc: "Pair firmware exercises directly with logic analyzer and oscilloscope checklists.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#005BFF] text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-[16.5px] font-bold text-[#0B1B30]">{item.title}</h2>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#526174]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#F5F8FC]">
        <Suspense
          fallback={
            <div className="container-wide py-12 space-y-4">
              <LoadingSkeleton className="h-12 w-full max-w-xl" />
              <LoadingSkeleton className="h-80 w-full" />
            </div>
          }
        >
          <PracticalLabsClient />
        </Suspense>
      </section>

      <section className="bg-white border-t border-[#DFE6EF]">
        <EmbeddedQuiz />
      </section>

      <FinalCTASection />
    </>
  );
}

