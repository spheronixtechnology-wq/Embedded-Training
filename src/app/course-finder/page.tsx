import PageBanner from "@/components/PageBanner";
import CourseFinderWizard from "@/components/CourseFinderWizard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Course Finder",
  description:
    "Answer 6 quick questions about your experience and engineering goals to receive tailored embedded systems course recommendations.",
};

export default function CourseFinderPage() {
  return (
    <>
      <PageBanner
        label="Interactive Recommendation Tool"
        title="Find Your Ideal Starting Course"
        description="Complete our 6-step engineering background check to get matched with the most relevant courses and hardware tracks."
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "Course Finder" },
        ]}
        image="/images/sensors-chips.jpg"
      />
      <section className="bg-[#F5F8FC] min-h-[520px]">
        <CourseFinderWizard />
      </section>
    </>
  );
}

