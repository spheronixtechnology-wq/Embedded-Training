"use client";

import { useState } from "react";
import { Star, Quote, Info } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export default function FeedbackClient() {
  const [minRating, setMinRating] = useState<number>(0);

  const filtered = TESTIMONIALS.filter((t) => t.rating >= minRating);

  return (
    <div className="container-content py-12 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 rounded-[10px] border border-[#CFE0FF] bg-[#EBF2FF]/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[13.5px] text-[#0B1B30]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
          <span>
            Demonstration feedback entries are shown here for frontend UI preview. Replace with approved student reviews prior to public launch.
          </span>
        </p>
        <div className="flex items-center gap-2 shrink-0">
          {[
            { label: "All Ratings", value: 0 },
            { label: "5 Stars", value: 5 },
            { label: "4+ Stars", value: 4 },
          ].map((f) => (
            <button
              key={f.label}
              type="button"
              onClick={() => setMinRating(f.value)}
              className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                minRating === f.value
                  ? "border-[#005BFF] bg-[#005BFF] text-white"
                  : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <article
            key={t.id}
            className="flex h-full flex-col rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < t.rating
                        ? "fill-amber-400 text-amber-400"
                        : "fill-[#E5ECF4] text-[#E5ECF4]"
                    }`}
                  />
                ))}
              </div>
              <Quote className="h-5 w-5 text-[#DFE6EF]" />
            </div>

            <p className="mt-4 flex-1 text-[15px] leading-[1.65] text-[#526174]">
              &ldquo;{t.feedback}&rdquo;
            </p>

            <div className="mt-5 border-t border-[#DFE6EF] pt-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white"
                  style={{ backgroundColor: t.avatarBg }}
                >
                  {t.initials}
                </span>
                <div>
                  <p className="text-[15px] font-bold text-[#0B1B30]">{t.name}</p>
                  <p className="text-[12.5px] text-[#526174]">
                    {t.role} • {t.organization}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-[6px] bg-[#F5F8FC] px-3 py-1.5 text-[11.5px]">
                <span className="truncate font-semibold text-[#005BFF]">{t.course}</span>
                <span className="shrink-0 text-[#526174]">{t.completionDate}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

