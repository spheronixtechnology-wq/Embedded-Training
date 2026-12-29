import Link from "next/link";
import { ArrowRight, Cpu, Layers, Briefcase, Search } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import CourseCard from "@/components/CourseCard";
import ArticleCard from "@/components/ArticleCard";
import FinalCTASection from "@/components/FinalCTASection";
import { COURSES } from "@/data/courses";
import { LEARNING_PATHS } from "@/data/paths";
import { ARTICLES } from "@/data/articles";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Learning Hub",
  description:
    "Explore structured embedded systems training by technology, skill tier, or engineering career path.",
};

export default function LearningPage() {
  const featuredCourses = COURSES.filter((c) => c.featured).slice(0, 6);

  return (
    <>
      <PageBanner
        label="Spheronix Learning Hub"
        title="Structured Embedded Systems Education"
        description="Learn by technology, build progressive engineering capability, or follow role-aligned career roadmaps built around real hardware."
        breadcrumbs={[{ label: "Learning" }]}
        image="/images/path-training.jpg"
      >
        <form action="/courses" className="flex max-w-xl flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-[#6E86A3]" />
            <input
              name="q"
              type="search"
              placeholder="Search STM32, FreeRTOS, Embedded C..."
              className="h-12 w-full rounded-[6px] border border-white/20 bg-[#071829] pl-10 pr-4 text-[14.5px] text-white placeholder:text-[#7D95B2] focus:border-[#147BFF] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-6 text-[14.5px] font-semibold text-white hover:bg-[#0045D8] transition-colors cursor-pointer"
          >
            Search Courses
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </PageBanner>

      {/* Three Learning Modes */}
      <section className="bg-[#F5F8FC] py-16 lg:py-20 border-b border-[#DFE6EF]">
        <div className="container-content grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Cpu,
              title: "Technology-Based Learning",
              desc: "Jump directly into STM32, ESP32, ARM Cortex-M, FreeRTOS, Embedded Linux, CAN, or KiCad PCB design.",
              href: "/courses",
              cta: "Explore Technologies",
            },
            {
              icon: Layers,
              title: "Skill-Based Capability Map",
              desc: "Benchmark yourself from Foundation to Advanced across 11 core domains of embedded engineering.",
              href: "/skill-map",
              cta: "Open Skill Map",
            },
            {
              icon: Briefcase,
              title: "Career-Based Tracks",
              desc: "Follow curated course sequences built for Firmware Developer, IoT, Automotive, and Linux roles.",
              href: "/career-paths",
              cta: "View Career Paths",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="flex flex-col rounded-[12px] border border-[#DFE6EF] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-lg"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 text-[21px] font-bold text-[#0B1B30]">{card.title}</h2>
                <p className="mt-2.5 flex-1 text-[15px] leading-[1.6] text-[#526174]">
                  {card.desc}
                </p>
                <Link
                  href={card.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
                >
                  {card.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-content">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
                Featured Programs
              </p>
              <h2 className="mt-2 text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
                Core Hardware &amp; Firmware Courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              View all 20 courses <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Learning Pathways Snapshot */}
      <section className="bg-[#F5F8FC] py-16 lg:py-20 border-y border-[#DFE6EF]">
        <div className="container-content">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
                Guided Sequences
              </p>
              <h2 className="mt-2 text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
                Popular Learning Pathways
              </h2>
            </div>
            <Link
              href="/learning-paths"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              Explore all 9 roadmaps <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PATHS.slice(0, 6).map((p) => (
              <Link
                key={p.slug}
                href="/learning-paths"
                className="group rounded-[12px] border border-[#DFE6EF] bg-white p-6 transition-all hover:border-[#005BFF] hover:shadow-md"
              >
                <div className="flex items-center justify-between text-[12px] font-semibold">
                  <span className="text-[#005BFF]">{p.level}</span>
                  <span className="text-[#526174]">{p.duration}</span>
                </div>
                <h3 className="mt-2.5 text-[19px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#526174]">
                  {p.summary}
                </p>
                <p className="mt-4 text-[13px] font-semibold text-[#005BFF]">
                  {p.steps.length} courses →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Articles */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-content">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-[30px] font-extrabold text-[#0B1B30] sm:text-[36px]">
              Recommended Technical Reading
            </h2>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ARTICLES.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

