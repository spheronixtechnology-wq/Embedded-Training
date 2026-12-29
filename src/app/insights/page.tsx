import PageBanner from "@/components/PageBanner";
import InsightsCatalog from "@/components/InsightsCatalog";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Insights",
  description:
    "Technical articles and firmware tutorials on STM32 architecture, FreeRTOS scheduling, UART/SPI/I2C protocols, HardFault debugging, and IoT.",
};

export default function InsightsPage() {
  return (
    <>
      <PageBanner
        label="Technical Journal"
        title="Engineering Insights & Firmware Tutorials"
        description="Practical, datasheet-grounded engineering guides written from the electronics bench."
        breadcrumbs={[{ label: "Engineering Insights" }]}
        image="/images/stm32-board.jpg"
      />
      <section className="bg-[#F5F8FC]">
        <InsightsCatalog />
      </section>
      <FinalCTASection />
    </>
  );
}

