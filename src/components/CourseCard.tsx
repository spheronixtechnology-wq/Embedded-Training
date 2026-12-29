import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Signal } from "lucide-react";
import { Course } from "@/data/courses";

const LEVEL_STYLES: Record<Course["level"], string> = {
  Beginner: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Intermediate: "bg-blue-50 text-[#0045D8] border-blue-200",
  Advanced: "bg-slate-900 text-white border-slate-800",
};

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-xl hover:shadow-[#0B1B30]/8">
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-[16/9] w-full overflow-hidden bg-[#071829]"
      >
        <Image
          src={course.image}
          alt={course.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-[5px] bg-[#020D17]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white backdrop-blur-xs">
          {course.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
          <span
            className={`inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 ${LEVEL_STYLES[course.level]}`}
          >
            <Signal className="h-3 w-3" />
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1 text-[#526174]">
            <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
            {course.duration}
          </span>
        </div>

        <h3 className="mt-3 text-[19px] font-bold leading-[1.3] text-[#0B1B30] group-hover:text-[#005BFF] transition-colors">
          <Link href={`/courses/${course.slug}`}>{course.title}</Link>
        </h3>

        <p className="mt-2.5 text-[14.5px] leading-[1.58] text-[#526174] line-clamp-3">
          {course.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-[4px] bg-[#F5F8FC] border border-[#DFE6EF] px-2 py-0.5 text-[11.5px] font-medium text-[#0B1B30]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-5">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex h-[44px] w-full items-center justify-center gap-2 rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] text-[14px] font-semibold text-[#0B1B30] transition-all duration-200 group-hover:border-[#005BFF] group-hover:bg-[#005BFF] group-hover:text-white"
          >
            <span>View Course</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

