import { Award, CheckCircle2, Clock, Cpu } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Project-based embedded systems, IoT, STM32, and robotics internships at Spheronix Technology Pvt. Ltd., Bengaluru.",
};

const INTERNSHIP_TRACKS = [
  {
    title: "Embedded Systems & STM32 Internship",
    duration: "6 / 8 Weeks",
    techs: ["Embedded C", "STM32", "UART/SPI/I2C", "Debugging"],
    project: "Multi-sensor DMA data logger with OLED status panel.",
  },
  {
    title: "IoT & ESP32 Connected Devices Internship",
    duration: "6 / 8 Weeks",
    techs: ["ESP32", "Wi-Fi", "BLE", "MQTT"],
    project: "Low-power wireless telemetry node with cloud alert pipeline.",
  },
  {
    title: "Robotics & Motor Control Internship",
    duration: "8 Weeks",
    techs: ["STM32", "PID", "ROS 2", "Python"],
    project: "Encoder-feedback differential-drive mobile robot demo.",
  },
];

export default function InternshipsPage() {
  return (
    <>
      <PageBanner
        label="Student Engineering Programs"
        title="Hands-On Embedded Systems Internships"
        description="Build, debug, and document real working prototypes inside guided engineering sprints rather than theory-only certificate programs."
        breadcrumbs={[
          { label: "Training", href: "/corporate-training" },
          { label: "Internships" },
        ]}
        image="/images/path-training.jpg"
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="container-content">
          <div className="grid gap-6 md:grid-cols-3">
            {INTERNSHIP_TRACKS.map((tr) => (
              <div
                key={tr.title}
                className="flex flex-col rounded-[12px] border border-[#DFE6EF] bg-white p-6"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-[4px] bg-[#EBF2FF] px-2.5 py-1 text-[12px] font-bold text-[#0045D8]">
                  <Clock className="h-3.5 w-3.5" />
                  {tr.duration}
                </span>
                <h2 className="mt-3 text-[20px] font-bold text-[#0B1B30]">{tr.title}</h2>
                <p className="mt-2.5 text-[14.5px] text-[#526174]">
                  <strong>Sample Project:</strong> {tr.project}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tr.techs.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-[#F5F8FC] border border-[#DFE6EF] px-2 py-0.5 text-[12px] font-medium text-[#0B1B30]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              { icon: Cpu, title: "Hardware Workbench", desc: "Real MCUs, sensors, multimeters, and debuggers." },
              { icon: CheckCircle2, title: "Git Code Reviews", desc: "Weekly sprint check-offs mirroring product teams." },
              { icon: Award, title: "Verified Certificate", desc: "Formal offer/completion letters for college credits." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-[10px] border border-[#DFE6EF] bg-white p-5"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#005BFF]" />
                  <div>
                    <h3 className="text-[16px] font-bold text-[#0B1B30]">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] text-[#526174]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20 border-t border-[#DFE6EF]">
        <div className="container-content max-w-3xl">
          <EnquiryForm
            title="Internship Application (Frontend Preview)"
            subtitle="Share your college, semester, and preferred hardware track."
            submitLabel="Submit Application"
            variant="internship"
            defaultTopic="Internship / Projects"
          />
        </div>
      </section>
    </>
  );
}

