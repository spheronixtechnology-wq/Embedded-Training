"use client";

import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/pagination";
import { ArrowLeft, ArrowRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import ScrollReveal from "./ScrollReveal";

export default function TestimonialSlider() {
  const swiperRef = useRef<SwiperType | null>(null);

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
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#526174]">
              Representative learner stories showcasing how practical hardware training translates to real engineering roles.
            </p>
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
            loop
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
                <article className="flex h-full flex-col rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#005BFF]/35 hover:shadow-md">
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
                        aria-hidden="true"
                      >
                        {t.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[15px] font-bold text-[#0B1B30]">
                          {t.name}
                        </p>
                        <p className="truncate text-[12.5px] text-[#526174]">
                          {t.role} • {t.organization}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 rounded-[6px] bg-[#F5F8FC] px-3 py-1.5 text-[11.5px]">
                      <span className="truncate font-semibold text-[#005BFF]">
                        {t.course}
                      </span>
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
            className="group inline-flex h-[50px] items-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white transition-all duration-200 hover:bg-[#0045D8]"
          >
            <span>View All Student Feedback</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

