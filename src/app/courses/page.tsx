import PageBanner from "@/components/PageBanner";
import CoursesCatalog from "@/components/CoursesCatalog";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Courses",
  description:
    "Browse 20 hands-on embedded systems, microcontroller, RTOS, IoT, Linux, PCB design, and internship courses at Spheronix Embedded Academy.",
};

export default function CoursesPage() {
  return (
    <>
      <PageBanner
        label="Course Catalog"
        title="All Embedded Engineering Courses"
        description="Filter 20 practical programs by technology, difficulty level, duration, and delivery mode to find the exact skill track you need."
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "All Courses" },
        ]}
        image="/images/stm32-board.jpg"
      />
      <section className="bg-[#F5F8FC] min-h-[500px]">
        <CoursesCatalog />
      </section>
      <FinalCTASection />
    </>
  );
}

