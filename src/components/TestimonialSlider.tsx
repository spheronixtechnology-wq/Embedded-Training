"use client";

import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight, Star, Quote, MessageSquarePlus, ShieldCheck, Cpu, Code2, FolderGit2 } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import ScrollReveal from "./ScrollReveal";

const LEARNING_STANDARDS = [
  {
    icon: Cpu,
    title: "Hands-On Hardware Practice",
    desc: "Every course connects code directly to real microcontrollers, sensors, and lab test tools.",
  },
  {
    icon: Code2,
    title: "Clear Code Reviews",
    desc: "Simple, step-by-step feedback helps learners write clean, bug-free embedded C and C++.",
  },
  {
    icon: FolderGit2,
    title: "Real Project Documentation",
    desc: "Finish each track with working hardware builds and clean GitHub-ready engineering notes.",
  },
];

export default function TestimonialSlider() {
  const swiperRef = useRef<SwiperType | null>(null);

  if (TESTIMONIALS.length === 0) {
    return (
      <section className="bg-[#F5F8FC] py-20 lg:py-[88px] border-t border-[#DFE6EF]">
        <div className="container-content">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              What Learners Can Expect
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px]">
              Clear Training Standards, Verified Reviews Only
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#526174]">
              We publish only genuine, approved student reviews. Here is what every learner receives inside Spheronix Embedded Academy.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEARNING_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-xs"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#EBF2FF] text-[#005BFF]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-[18px] font-bold text-[#0B1B30]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#526174]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[12px] border border-[#CFE0FF] bg-[#EBF2FF]/65 p-5 sm:flex-row sm:px-7">
            <p className="flex items-center gap-2.5 text-[14px] font-medium text-[#0B1B30]">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#005BFF]" />
              Completed a course or workshop? Share your honest feedback for verification.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#0045D8]"
              >
                <MessageSquarePlus className="h-4 w-4" />
                Share Feedback
              </Link>
              <Link
                href="/feedback"
                className="text-[13.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
              >
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F5F8FC] py-20 lg:py-[96px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
              Student Feedback
            </p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
              Trusted by Students and Engineering Professionals
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#DFE6EF] bg-white text-[#0B1B30] transition-all duration-200 hover:border-[#005BFF] hover:bg-[#005BFF] hover:text-white"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#DFE6EF] bg-white text-[#0B1B30] transition-all duration-200 hover:border-[#005BFF] hover:bg-[#005BFF] hover:text-white"
            >
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-10 testimonial-swiper">
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={1}
            loop={TESTIMONIALS.length > 3}
            autoplay={{ delay: 5500, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-12"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.id} className="!h-auto">
                <article className="flex h-full flex-col rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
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
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-bold text-[#0B1B30]">{t.name}</p>
                        <p className="truncate text-[12.5px] text-[#526174]">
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
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="mt-2 text-center">
          <Link
            href="/feedback"
            className="group inline-flex h-[50px] items-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white hover:bg-[#0045D8]"
          >
            <span>View All Student Feedback</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
