import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, FolderGit2 } from "lucide-react";
import { CAREER_PATHS, getCareerPathBySlug } from "@/data/paths";
import PageBanner from "@/components/PageBanner";
import FinalCTASection from "@/components/FinalCTASection";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return CAREER_PATHS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const career = getCareerPathBySlug(slug);
  if (!career) return { title: "Career Path Not Found" };
  return {
    title: `${career.title} Career Path`,
    description: career.summary,
  };
}

export default async function CareerPathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const career = getCareerPathBySlug(slug);
  if (!career) notFound();

  return (
    <>
      <PageBanner
        label={career.demandTag}
        title={career.title}
        description={career.summary}
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "Career Paths", href: "/career-paths" },
          { label: career.title },
        ]}
        image={career.image}
      >
        <p className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-white">
          <Clock className="h-4 w-4 text-[#147BFF]" />
          Recommended Timeline: {career.averageTimeline}
        </p>
      </PageBanner>

      <section className="bg-[#F5F8FC] py-14 lg:py-20">
        <div className="container-content grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 sm:p-8">
              <h2 className="text-[24px] font-bold text-[#0B1B30]">
                Recommended Learning Sequence
              </h2>
              <div className="mt-6 space-y-4">
                {career.courseSequence.map((item, idx) => (
                  <Link
                    key={item.slug}
                    href={`/courses/${item.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-5 transition-all hover:border-[#005BFF] hover:bg-white"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#005BFF] text-[14px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-[16.5px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                          {item.title}
                        </p>
                        <p className="text-[13px] text-[#526174]">{item.duration}</p>
                      </div>
                    </div>
                    <ArrowRight className="h-4.5 w-4.5 shrink-0 text-[#005BFF]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 sm:p-8">
              <h2 className="text-[22px] font-bold text-[#0B1B30]">
                Portfolio Projects You Will Build
              </h2>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {career.projects.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-4 text-[14.5px] font-medium text-[#0B1B30]"
                  >
                    <FolderGit2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#005BFF]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <h3 className="text-[18px] font-bold text-[#0B1B30]">Required Core Skills</h3>
              <ul className="mt-4 space-y-2.5">
                {career.skills.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-[14.5px] text-[#0B1B30]">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#005BFF]" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
              <h3 className="text-[18px] font-bold text-[#0B1B30]">Technologies Covered</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {career.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-[5px] border border-[#DFE6EF] bg-[#F5F8FC] px-3 py-1 text-[13px] font-semibold text-[#0B1B30]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] text-[14px] font-semibold text-white hover:bg-[#0045D8]"
              >
                Speak With an Advisor
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <FinalCTASection />
    </>
  );
}

