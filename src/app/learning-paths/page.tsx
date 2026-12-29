import PageBanner from "@/components/PageBanner";
import LearningRoadmap from "@/components/LearningRoadmap";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Paths",
  description:
    "Follow 9 interactive vertical and horizontal embedded engineering roadmaps from beginner electronics to RTOS, Linux, and automotive ECU design.",
};

export default function LearningPathsPage() {
  return (
    <>
      <PageBanner
        label="Interactive Roadmaps"
        title="Structured Embedded Learning Paths"
        description="Switch between horizontal and vertical roadmaps across 9 specializations with connected course nodes and clear skill progression."
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "Learning Paths" },
        ]}
        image="/images/rtos-workstation.jpg"
      />
      <section className="bg-[#F5F8FC]">
        <LearningRoadmap />
      </section>
      <FinalCTASection />
    </>
  );
}

