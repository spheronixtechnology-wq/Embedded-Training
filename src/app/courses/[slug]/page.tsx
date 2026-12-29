import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cpu,
  Laptop,
  MonitorPlay,
  Signal,
  UserCheck,
} from "lucide-react";
import { COURSES, getCourseBySlug, getRelatedCourses } from "@/data/courses";
import PageBanner from "@/components/PageBanner";
import CurriculumAccordion from "@/components/CurriculumAccordion";
import FAQAccordion from "@/components/FAQAccordion";
import CourseCard from "@/components/CourseCard";
import EnquiryForm from "@/components/EnquiryForm";
import PrintSyllabusButton from "@/components/PrintSyllabusButton";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.shortDescription,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const related = getRelatedCourses(course, 3);

  return (
    <>
      {/* Official Print-Only Brochure Header (visible only when saving PDF / printing) */}
      <div className="hidden print:block border-b-2 border-[#005BFF] pb-5 mb-6 px-4 pt-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
          Spheronix Technology Pvt. Ltd. • Spheronix Embedded Academy
        </p>
        <h1 className="mt-1 text-[28px] font-extrabold text-[#0B1B30]">
          {course.title} — Official Course Syllabus
        </h1>
        <p className="mt-1 text-[13px] text-[#526174]">
          {course.level} • {course.duration} • {course.mode.join(" / ")} • support@spheronixtechnology.in
        </p>
      </div>

      <div className="no-print">
      <PageBanner
        label={`${course.category} • Course ${course.number}`}
        title={course.title}
        description={course.shortDescription}
        breadcrumbs={[
          { label: "Learning", href: "/learning" },
          { label: "All Courses", href: "/courses" },
          { label: course.title },
        ]}
        image={course.image}
      >
        <div className="flex flex-wrap items-center gap-4 text-[14px] font-semibold text-[#E5ECF4]">
          <span className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#005BFF] px-3 py-1 text-white">
            <Signal className="h-3.5 w-3.5" />
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#147BFF]" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MonitorPlay className="h-4 w-4 text-[#147BFF]" />
            {course.mode.join(" / ")}
          </span>
        </div>
      </PageBanner>
      </div>

      <section className="bg-[#F5F8FC] py-12 lg:py-16 print:bg-white print:py-4">
        <div className="container-wide grid gap-10 lg:grid-cols-12 print:block">
          {/* Main Content */}
          <div className="space-y-10 lg:col-span-8 print:space-y-6">
            {/* Preview Image */}
            <div className="no-print relative aspect-[16/9] overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-[#071829] shadow-sm">
              <Image
                src={course.image}
                alt={course.title}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
                priority
              />
            </div>

            {/* Introduction */}
            <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 sm:p-8">
              <h2 className="text-[24px] font-bold text-[#0B1B30]">Course Overview</h2>
              <p className="mt-3 text-[16px] leading-[1.7] text-[#526174]">
                {course.fullDescription}
              </p>

              <div className="mt-6 rounded-[8px] border border-[#CFE0FF] bg-[#EBF2FF]/60 p-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#005BFF]">
                  Who Should Enroll
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.55] text-[#0B1B30]">
                  {course.level === "Beginner"
                    ? "Engineering students (ECE/EEE/CSE/Mech), recent graduates, and beginners looking to build practical hardware intuition from scratch."
                    : course.level === "Intermediate"
                      ? "Learners comfortable with foundational C programming who want hands-on datasheet, peripheral driver, and debugging fluency."
                      : "Graduates and practicing engineers targeting specialized R&D, automotive ECU, Linux BSP, Edge AI, or senior firmware roles."}
                </p>
              </div>

              <h3 className="mt-7 text-[19px] font-bold text-[#0B1B30]">
                Learning Outcomes
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2.5 text-[14.5px] text-[#0B1B30]">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#005BFF]" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prerequisites, Hardware & Software */}
            <div className="grid gap-5 md:grid-cols-3">
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-5">
                <UserCheck className="h-5 w-5 text-[#005BFF]" />
                <h3 className="mt-3 text-[16px] font-bold text-[#0B1B30]">Prerequisites</h3>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#526174]">
                  {course.prerequisites.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-5">
                <Cpu className="h-5 w-5 text-[#005BFF]" />
                <h3 className="mt-3 text-[16px] font-bold text-[#0B1B30]">Hardware Kit</h3>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#526174]">
                  {course.hardware.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-5">
                <Laptop className="h-5 w-5 text-[#005BFF]" />
                <h3 className="mt-3 text-[16px] font-bold text-[#0B1B30]">Software Tools</h3>
                <ul className="mt-3 space-y-2 text-[13.5px] text-[#526174]">
                  {course.software.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Curriculum Accordion */}
            <div>
              <h2 className="mb-4 text-[24px] font-bold text-[#0B1B30]">
                Expandable Curriculum
              </h2>
              <CurriculumAccordion modules={course.curriculum} />
            </div>

            {/* Practical Assignments & Final Project */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
                <h3 className="text-[19px] font-bold text-[#0B1B30]">
                  Practical Assignments
                </h3>
                <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#526174]">
                  {course.assignments.map((a) => (
                    <li key={a} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[12px] border border-[#005BFF]/30 bg-[#EBF2FF] p-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#005BFF]">
                  Capstone Build
                </p>
                <h3 className="mt-2 text-[19px] font-bold text-[#0B1B30]">
                  Final Hardware Project
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#0B1B30]">
                  {course.finalProject}
                </p>
              </div>
            </div>

            {/* Trainer + Certificate Preview */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#005BFF]">
                  Instruction
                </p>
                <h3 className="mt-2 text-[19px] font-bold text-[#0B1B30]">
                  {course.trainer.name}
                </h3>
                <p className="text-[13.5px] font-semibold text-[#526174]">
                  {course.trainer.role} • {course.trainer.experience}
                </p>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#526174]">
                  {course.trainer.bio}
                </p>
              </div>

              <div className="rounded-[12px] border border-[#1E3552] bg-[#071829] p-6 text-white">
                <div className="flex items-center gap-2 text-[#147BFF]">
                  <Award className="h-5 w-5" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.1em]">
                    Certificate Preview
                  </span>
                </div>
                <div className="mt-4 rounded-[8px] border border-[#147BFF]/40 bg-[#020D17] p-4 text-center">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#9FB7D6]">
                    Spheronix Embedded Academy
                  </p>
                  <p className="mt-1.5 text-[15px] font-bold text-white">
                    Certificate of Completion
                  </p>
                  <p className="mt-1 text-[12px] text-[#7AB4FF]">{course.title}</p>
                  <p className="mt-3 font-mono text-[10px] text-[#6E86A3]">
                    ID: SPH-2026-XX-{course.number} • Verifiable Online
                  </p>
                </div>
                <Link
                  href="/verify-certificate"
                  className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#7AB4FF] hover:text-white"
                >
                  Open Certificate Verification UI →
                </Link>
              </div>
            </div>

            {/* Course FAQs */}
            <div className="no-print">
              <h2 className="mb-4 text-[24px] font-bold text-[#0B1B30]">
                Frequently Asked Questions
              </h2>
              <FAQAccordion
                items={[
                  ...course.faqs,
                  {
                    question: "How do I receive the detailed syllabus PDF?",
                    answer:
                      "Click Download / Print Syllabus (PDF) in the sidebar to save a clean printable brochure directly from your browser.",
                  },
                ]}
              />
            </div>

            {/* Course Enquiry */}
            <div id="enquire" className="no-print">
              <EnquiryForm
                title={`Enquire About ${course.title}`}
                subtitle="Request batch schedules, hardware kit details, or syllabus copies."
                submitLabel="Request Batch Details"
                variant="course"
                defaultTopic={course.title}
              />
            </div>
          </div>

          {/* Sticky Information Sidebar */}
          <aside className="no-print lg:col-span-4">
            <div className="sticky top-[104px] space-y-6">
              <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#005BFF]">
                  Program Summary
                </p>
                <h2 className="mt-2 text-[22px] font-bold text-[#0B1B30]">
                  {course.title}
                </h2>

                <dl className="mt-5 divide-y divide-[#DFE6EF] text-[14px]">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#526174]">Duration</dt>
                    <dd className="font-semibold text-[#0B1B30]">{course.duration}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#526174]">Skill Level</dt>
                    <dd className="font-semibold text-[#0B1B30]">{course.level}</dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#526174]">Modules</dt>
                    <dd className="font-semibold text-[#0B1B30]">
                      {course.curriculum.length} Hands-On Modules
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#526174]">Delivery Mode</dt>
                    <dd className="font-semibold text-[#0B1B30] text-right">
                      {course.mode.join(", ")}
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#526174]">Certificate</dt>
                    <dd className="font-semibold text-[#0B1B30]">Included</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {course.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[5px] border border-[#DFE6EF] bg-[#F5F8FC] px-2.5 py-1 text-[12px] font-medium text-[#0B1B30]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 space-y-2.5">
                  <a
                    href="#enquire"
                    className="flex h-[50px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] text-[15px] font-semibold text-white transition-colors hover:bg-[#0045D8]"
                  >
                    Enrol Now
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <PrintSyllabusButton />
                </div>
                <p className="no-print mt-3 text-center text-[11.5px] text-[#526174]">
                  Opens browser Print / Save as PDF with clean syllabus formatting.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Courses */}
      <section className="no-print bg-white py-16 border-t border-[#DFE6EF]">
        <div className="container-content">
          <h2 className="text-[28px] font-extrabold text-[#0B1B30]">Related Courses</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <CourseCard key={c.slug} course={c} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

