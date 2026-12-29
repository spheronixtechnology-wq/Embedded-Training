import PageBanner from "@/components/PageBanner";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Final-Year Projects",
  description:
    "Explore hardware-verified embedded systems, IoT, robotics, automotive, Edge AI, and Linux final-year engineering projects.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner
        label="Capstone & Final-Year Builds"
        title="Industry-Grade Embedded Engineering Projects"
        description="Search and filter practical hardware projects complete with component lists, firmware architectures, and deliverables."
        breadcrumbs={[{ label: "Projects" }]}
        image="/images/robotics-arm.jpg"
      />
      <section className="bg-[#F5F8FC]">
        <ProjectsCatalog />
      </section>
      <FinalCTASection />
    </>
  );
}

