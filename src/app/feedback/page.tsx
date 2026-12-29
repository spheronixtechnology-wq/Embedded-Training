import PageBanner from "@/components/PageBanner";
import FeedbackClient from "@/components/FeedbackClient";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Feedback",
  description:
    "Explore learner stories, course reviews, and engineering outcomes from Spheronix Embedded Academy cohorts.",
};

export default function FeedbackPage() {
  return (
    <>
      <PageBanner
        label="Learner Outcomes"
        title="Student & Engineering Feedback"
        description="See how hands-on hardware training, debugging labs, and structured firmware tracks help learners build real engineering confidence."
        breadcrumbs={[{ label: "Student Feedback" }]}
        image="/images/path-training.jpg"
      />
      <section className="bg-[#F5F8FC]">
        <FeedbackClient />
      </section>
      <FinalCTASection />
    </>
  );
}

