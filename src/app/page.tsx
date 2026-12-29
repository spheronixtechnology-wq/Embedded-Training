import HeroSection from "@/components/HeroSection";
import StatisticsSection from "@/components/StatisticsSection";
import TechnologyCarousel from "@/components/TechnologyCarousel";
import HardwareShowcaseSection from "@/components/HardwareShowcaseSection";
import LearningPathCard from "@/components/LearningPathCard";
import TrainingProcessSection from "@/components/TrainingProcessSection";
import WhatToLearnGuide from "@/components/WhatToLearnGuide";
import FeaturedProjectsSection from "@/components/FeaturedProjectsSection";
import EngineeringInsights from "@/components/EngineeringInsights";
import TestimonialSlider from "@/components/TestimonialSlider";
import CourseFinderPreview from "@/components/CourseFinderPreview";
import CorporateTrainingSection from "@/components/CorporateTrainingSection";
import HomepageFAQSection from "@/components/HomepageFAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import ScrollReveal from "@/components/ScrollReveal";

const LEARNING_PATH_CARDS = [
  {
    title: "Embedded Systems Training",
    image: "/images/path-training.jpg",
    imageAlt: "Embedded engineer working on a microcontroller circuit board in an electronics laboratory",
    description:
      "Develop practical embedded engineering skills through structured courses and hardware-based projects.",
    features: [
      "Embedded C programming",
      "Microcontroller development",
      "Real-time applications",
    ],
    buttonLabel: "Explore Learning",
    href: "/learning",
    iconType: "learning" as const,
  },
  {
    title: "Practical Firmware Engineering",
    image: "/images/path-labs.jpg",
    imageAlt: "Two engineers collaborating on firmware debugging and logic analyzer measurements",
    description:
      "Practise real-world firmware development, debugging, testing and problem-solving challenges.",
    features: [
      "Coding challenges",
      "Hardware simulation",
      "Firmware debugging",
    ],
    buttonLabel: "Explore Practical Labs",
    href: "/practical-labs",
    iconType: "labs" as const,
  },
  {
    title: "Corporate and College Training",
    image: "/images/path-corporate.jpg",
    imageAlt: "Technical trainer explaining embedded systems concepts during a workshop",
    description:
      "Develop industry-relevant embedded engineering skills through customised technical training programmes.",
    features: [
      "Corporate workshops",
      "Faculty development",
      "College training",
    ],
    buttonLabel: "Explore Team Training",
    href: "/corporate-training",
    iconType: "corporate" as const,
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 02 — HERO BANNER */}
      <HeroSection />

      {/* SECTION 03 — STATISTICS SECTION */}
      <StatisticsSection />

      {/* SECTION 04 — TECHNOLOGIES COVERED */}
      <TechnologyCarousel />

      {/* HARDWARE ECOSYSTEM — MICROCHIPS, SENSORS & BOARDS */}
      <HardwareShowcaseSection />

      {/* SECTION 05 — CHOOSE YOUR PATH */}
      <section className="bg-[#F5F8FC] py-20 lg:py-[96px]">
        <div className="container-content">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Training Programs
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
              Choose Your Learning Path
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.6] text-[#526174]">
              Start with structured courses, sharpen skills inside our debugging labs, or train your entire engineering organization.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PATH_CARDS.map((card, idx) => (
              <ScrollReveal key={card.title} delay={idx * 0.08} className="h-full">
                <LearningPathCard {...card} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINING PROCESS — 6-STAGE ENGINEERING METHODOLOGY */}
      <TrainingProcessSection />

      {/* WHAT YOU SHOULD LEARN FIRST — BRANCH-WISE GUIDE */}
      <WhatToLearnGuide />

      {/* FEATURED HARDWARE PROJECTS */}
      <FeaturedProjectsSection />

      {/* SECTION 06 — ENGINEERING INSIGHTS */}
      <EngineeringInsights />

      {/* SECTION 07 — STUDENT TESTIMONIALS */}
      <TestimonialSlider />

      {/* SECTION 08 — COURSE FINDER & SKILL MAP */}
      <CourseFinderPreview />

      {/* SECTION 09 — CORPORATE TRAINING */}
      <CorporateTrainingSection />

      {/* COMMON QUESTIONS PREVIEW */}
      <HomepageFAQSection />

      {/* SECTION 10 — FINAL CALL TO ACTION */}
      <FinalCTASection />
    </>
  );
}
