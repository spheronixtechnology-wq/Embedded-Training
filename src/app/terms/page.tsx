import PageBanner from "@/components/PageBanner";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions governing use of Spheronix Embedded Academy.",
};

export default function TermsPage() {
  return (
    <>
      <PageBanner
        label="Legal"
        title="Terms and Conditions"
        description={`Usage guidelines and training terms for ${SITE_CONFIG.companyName}.`}
        breadcrumbs={[{ label: "Terms and Conditions" }]}
      />
      <section className="bg-white py-16">
        <div className="container-content max-w-3xl space-y-6 text-[15.5px] leading-[1.75] text-[#526174]">
          <p className="text-[13px] font-semibold text-[#005BFF]">
            Effective Date: December 2026
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">1. Educational Content</h2>
          <p>
            All curricula, lab exercises, diagrams, and technical articles published on this site are provided for educational reference by {SITE_CONFIG.companyName}.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">2. Third-Party Trademarks</h2>
          <p>
            Product and technology names such as STM32, ARM Cortex-M, Arduino, ESP32, FreeRTOS, Raspberry Pi, Zephyr, KiCad, ROS 2, and AWS IoT belong to their respective trademark holders and are referenced strictly for educational identification.
          </p>
          <h2 className="text-[22px] font-bold text-[#0B1B30]">3. Laboratory Safety</h2>
          <p>
            Learners participating in offline hardware cohorts agree to observe ESD and power-rail safety practices under instructor supervision.
          </p>
        </div>
      </section>
    </>
  );
}

