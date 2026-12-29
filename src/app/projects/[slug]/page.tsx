import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Cpu, Clock } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import PageBanner from "@/components/PageBanner";
import EnquiryForm from "@/components/EnquiryForm";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.summary };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageBanner
        label={`${project.category} Project`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        image={project.image}
      >
        <div className="flex flex-wrap items-center gap-4 text-[14px] font-semibold text-white">
          <span className="rounded bg-[#005BFF] px-2.5 py-1">{project.difficulty}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#147BFF]" />
            {project.duration}
          </span>
        </div>
      </PageBanner>

      <section className="bg-[#F5F8FC] py-12 lg:py-16">
        <div className="container-content grid gap-8 lg:grid-cols-12">
          <div className="space-y-7 lg:col-span-7">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[12px] border border-[#DFE6EF]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
                <h2 className="flex items-center gap-2 text-[18px] font-bold text-[#0B1B30]">
                  <Cpu className="h-5 w-5 text-[#005BFF]" /> Hardware Requirements
                </h2>
                <ul className="mt-4 space-y-2 text-[14.5px] text-[#526174]">
                  {project.hardware.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
                <h2 className="text-[18px] font-bold text-[#0B1B30]">Deliverables</h2>
                <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#0B1B30]">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link
              href="/projects"
              className="inline-block text-[14.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              ← Back to all projects
            </Link>
          </div>
          <div className="lg:col-span-5">
            <EnquiryForm
              title="Enquire About This Project"
              subtitle="Request BOM estimates, mentorship schedule, and batch slots."
              submitLabel="Request Project Guidance"
              defaultTopic="Internship / Projects"
            />
          </div>
        </div>
      </section>
    </>
  );
}

