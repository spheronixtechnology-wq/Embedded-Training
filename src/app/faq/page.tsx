import PageBanner from "@/components/PageBanner";
import FAQAccordion from "@/components/FAQAccordion";
import FinalCTASection from "@/components/FinalCTASection";
import { GENERAL_FAQS } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about prerequisites, hardware kits, delivery modes, certificates, and corporate training.",
};

export default function FAQPage() {
  return (
    <>
      <PageBanner
        label="Help Center"
        title="Frequently Asked Questions"
        description="Straightforward answers on hardware prerequisites, lab equipment, online/offline cohorts, and certifications."
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="container-content max-w-3xl">
          <FAQAccordion items={GENERAL_FAQS} />
        </div>
      </section>
      <FinalCTASection />
    </>
  );
}

