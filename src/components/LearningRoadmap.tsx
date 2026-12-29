"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { LEARNING_PATHS } from "@/data/paths";

export default function LearningRoadmap() {
  const [activeSlug, setActiveSlug] = useState(LEARNING_PATHS[1].slug);
  const [viewMode, setViewMode] = useState<"horizontal" | "vertical">("horizontal");

  const active = LEARNING_PATHS.find((p) => p.slug === activeSlug) ?? LEARNING_PATHS[0];

  return (
    <div className="container-wide py-12 lg:py-16">
      {/* Track selector pills */}
      <div className="flex flex-wrap gap-2">
        {LEARNING_PATHS.map((path) => (
          <button
            key={path.slug}
            type="button"
            onClick={() => setActiveSlug(path.slug)}
            className={`rounded-[6px] border px-4 py-2 text-[13.5px] font-semibold transition-all duration-200 ${
              path.slug === active.slug
                ? "border-[#005BFF] bg-[#005BFF] text-white shadow-sm"
                : "border-[#DFE6EF] bg-white text-[#0B1B30] hover:border-[#005BFF]"
            }`}
          >
            {path.title}
          </button>
        ))}
      </div>

      {/* Selected Roadmap Panel */}
      <div className="mt-8 rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DFE6EF] pb-6 md:flex-row md:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-bold">
              <span className="rounded-[4px] bg-[#EBF2FF] px-2.5 py-1 uppercase tracking-[0.06em] text-[#0045D8]">
                {active.level}
              </span>
              <span className="inline-flex items-center gap-1 text-[#526174]">
                <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                {active.duration}
              </span>
              <span className="inline-flex items-center gap-1 text-[#526174]">
                <Layers className="h-3.5 w-3.5 text-[#005BFF]" />
                {active.steps.length} Sequential Courses
              </span>
            </div>
            <h2 className="mt-3 text-[26px] font-extrabold text-[#0B1B30] sm:text-[32px]">
              {active.title} Roadmap
            </h2>
            <p className="mt-2 max-w-2xl text-[15.5px] text-[#526174]">
              {active.summary}
            </p>
          </div>

          <div className="inline-flex shrink-0 rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] p-1">
            <button
              type="button"
              onClick={() => setViewMode("horizontal")}
              className={`rounded-[4px] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                viewMode === "horizontal"
                  ? "bg-white text-[#005BFF] shadow-xs"
                  : "text-[#526174]"
              }`}
            >
              Horizontal
            </button>
            <button
              type="button"
              onClick={() => setViewMode("vertical")}
              className={`rounded-[4px] px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors ${
                viewMode === "vertical"
                  ? "bg-white text-[#005BFF] shadow-xs"
                  : "text-[#526174]"
              }`}
            >
              Vertical
            </button>
          </div>
        </div>

        {/* Connected nodes */}
        {viewMode === "horizontal" ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4 relative">
            {active.steps.map((step, idx) => (
              <div key={step.courseSlug} className="relative flex flex-col">
                {idx < active.steps.length - 1 && (
                  <div
                    className="pointer-events-none hidden lg:block absolute top-6 -right-3 z-0 h-[2px] w-6 bg-[#005BFF]/40"
                    aria-hidden="true"
                  />
                )}
                <Link
                  href={`/courses/${step.courseSlug}`}
                  className="group relative z-10 flex h-full flex-col rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#005BFF] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#005BFF] text-[14px] font-bold text-white">
                      {step.step}
                    </span>
                    <span className="text-[12px] font-semibold text-[#526174]">
                      {step.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[17.5px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[#526174]">
                    {step.focus}
                  </p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#005BFF]">
                    Open Course
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-4 max-w-3xl">
            {active.steps.map((step, idx) => (
              <div key={step.courseSlug} className="relative flex gap-5">
                <div className="flex flex-col items-center">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#005BFF] text-[14px] font-bold text-white">
                    {step.step}
                  </span>
                  {idx < active.steps.length - 1 && (
                    <span className="mt-2 h-full w-[2px] bg-[#CFE0FF]" />
                  )}
                </div>
                <Link
                  href={`/courses/${step.courseSlug}`}
                  className="group mb-2 flex flex-1 flex-col justify-between gap-3 rounded-[10px] border border-[#DFE6EF] bg-[#F5F8FC] p-5 transition-all duration-200 hover:border-[#005BFF] hover:bg-white sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#005BFF]">
                      Stage {step.step} • {step.duration}
                    </p>
                    <h3 className="mt-1 text-[18px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[14px] text-[#526174]">{step.focus}</p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-semibold text-[#005BFF]">
                    View Course
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All 9 Roadmaps Overview Grid */}
      <div className="mt-14">
        <h3 className="text-[24px] font-bold text-[#0B1B30]">
          All 9 Structured Learning Paths
        </h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_PATHS.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => {
                setActiveSlug(p.slug);
                window.scrollTo({ top: 280, behavior: "smooth" });
              }}
              className={`flex flex-col rounded-[12px] border p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                p.slug === active.slug
                  ? "border-[#005BFF] bg-[#EBF2FF]/60"
                  : "border-[#DFE6EF] bg-white hover:border-[#005BFF]/50"
              }`}
            >
              <div className="flex items-center justify-between w-full text-[12px] font-semibold">
                <span className="text-[#005BFF]">{p.level}</span>
                <span className="text-[#526174]">{p.duration}</span>
              </div>
              <h4 className="mt-2.5 text-[19px] font-bold text-[#0B1B30]">{p.title}</h4>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#526174]">
                {p.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[#F5F8FC] border border-[#DFE6EF] px-2 py-0.5 text-[11.5px] font-medium text-[#0B1B30]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

