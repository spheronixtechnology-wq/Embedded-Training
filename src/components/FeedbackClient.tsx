"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Quote, MessageSquarePlus, ShieldCheck, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SITE_CONFIG } from "@/data/site";

export default function FeedbackClient() {
  const [minRating, setMinRating] = useState<number>(0);

  if (TESTIMONIALS.length === 0) {
    return (
      <div className="container-content py-16 lg:py-20">
        <div className="mx-auto max-w-2xl rounded-[12px] border border-[#DFE6EF] bg-white p-8 text-center shadow-xs sm:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-[12px] bg-[#EBF2FF] text-[#005BFF]">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <h2 className="mt-5 text-[26px] font-extrabold text-[#0B1B30]">
            Verified Learner Reviews Coming Soon
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#526174]">
            We intentionally do not publish fictional testimonials or placeholder names. Approved reviews from {SITE_CONFIG.companyName} graduates, college workshops, and corporate training teams will appear here once submitted and verified.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-6 text-[14.5px] font-semibold text-white hover:bg-[#0045D8]"
            >
              <MessageSquarePlus className="h-4 w-4" />
              Submit Feedback
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Spheronix%20Embedded%20Academy%20Feedback`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] border border-[#DFE6EF] bg-[#F5F8FC] px-6 text-[14.5px] font-semibold text-[#0B1B30] hover:border-[#005BFF]"
            >
              Email {SITE_CONFIG.email}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  const filtered = TESTIMONIALS.filter((t) => t.rating >= minRating);

  return (
    <div className="container-content py-12 lg:py-16 space-y-10">
      <div className="flex flex-wrap items-center justify-end gap-2">
        {[
          { label: "All Ratings", value: 0 },
          { label: "5 Stars", value: 5 },
          { label: "4+ Stars", value: 4 },
        ].map((f) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setMinRating(f.value)}
            className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
              minRating === f.value
                ? "border-[#005BFF] bg-[#005BFF] text-white"
                : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
            }`}
          >
            {f.label}
          </button>
        ))}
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
