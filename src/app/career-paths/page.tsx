import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import FinalCTASection from "@/components/FinalCTASection";
import { CAREER_PATHS } from "@/data/paths";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Paths",
  description:
    "Explore 8 role-aligned embedded engineering career tracks with required skills, technologies, course sequences, and hardware projects.",
};

export default function CareerPathsPage() {
  return (
    <>
      <PageBanner
        label="Role-Based Tracks"
        title="Embedded Engineering Career Paths"
        description="Align your training directly with target engineering roles across firmware, IoT, robotics, automotive, testing, PCB design, and Linux."
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "Career Paths" },
        ]}
        image="/images/path-labs.jpg"
      />

      <section className="bg-[#F5F8FC] py-16 lg:py-20">
        <div className="container-content grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {CAREER_PATHS.map((career) => (
            <article
              key={career.slug}
              className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-xl"
            >
              <Link
                href={`/career-paths/${career.slug}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-[#071829]"
              >
                <Image
                  src={career.image}
                  alt={career.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-[4px] bg-[#005BFF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
                  {career.demandTag}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#526174]">
                  <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                  Typical timeline: {career.averageTimeline}
                </div>
                <h2 className="mt-2.5 text-[21px] font-bold text-[#0B1B30] group-hover:text-[#005BFF] transition-colors">
                  <Link href={`/career-paths/${career.slug}`}>{career.title}</Link>
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#526174]">
                  {career.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {career.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[4px] border border-[#DFE6EF] bg-[#F5F8FC] px-2 py-0.5 text-[11.5px] font-medium text-[#0B1B30]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <Link
                    href={`/career-paths/${career.slug}`}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[6px] border border-[#005BFF] text-[14px] font-semibold text-[#005BFF] transition-colors group-hover:bg-[#005BFF] group-hover:text-white"
                  >
                    Explore Career Roadmap
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

