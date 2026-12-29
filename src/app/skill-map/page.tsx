import PageBanner from "@/components/PageBanner";
import SkillMapMatrix from "@/components/SkillMapMatrix";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Embedded Skill Map",
  description:
    "Interactive 11-domain capability matrix mapping embedded engineering skills from Foundation to Advanced.",
};

export default function SkillMapPage() {
  return (
    <>
      <PageBanner
        label="Capability Matrix"
        title="Interactive Embedded Engineering Skill Map"
        description="Click any capability cell to inspect specific engineering topics and jump straight into the recommended hands-on training course."
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "Skill Map" },
        ]}
        image="/images/pcb-design.jpg"
      />
      <section className="bg-[#F5F8FC]">
        <SkillMapMatrix />
      </section>
      <FinalCTASection />
    </>
  );
}

