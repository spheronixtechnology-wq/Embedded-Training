"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpenCheck, Cpu, FolderGit2 } from "lucide-react";

const HIGHLIGHTS = [
  { label: "Structured Learning", icon: BookOpenCheck },
  { label: "Practical Hardware Training", icon: Cpu },
  { label: "Industry-Based Projects", icon: FolderGit2 },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#020D17] min-h-[540px] lg:min-h-[570px] flex items-center">
      {/* Right-blended full-bleed PCB macro photograph */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0.7, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-pcb.jpg"
          alt="Embedded systems microcontroller development board macro"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right lg:object-[78%_center]"
        />
        {/* Smooth dark navy gradient ensuring crystal-clear text legibility on left 55% */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020D17] via-[#020D17]/92 via-42% to-transparent" />
        {/* Mobile/tablet extra dark scrim for crisp stacked legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020D17]/75 via-[#020D17]/40 to-[#020D17]/90 lg:hidden" />
        {/* Subtle bottom edge anchor */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#020D17]/70 to-transparent" />
      </motion.div>

      <div className="container-wide relative z-10 py-14 sm:py-16 lg:py-[72px]">
        <div className="max-w-[660px]">
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-[6px] border border-[#147BFF]/35 bg-[#005BFF]/12 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7AB4FF]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#147BFF]" />
            Spheronix Technology Pvt. Ltd. • Bengaluru
          </motion.p>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[48px] md:text-[54px] lg:text-[60px]"
          >
            Build Your Future in
            <br />
            Embedded Systems Engineering<span className="text-[#147BFF]">.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-[580px] text-[17px] leading-[1.58] text-[#D1D5DB] sm:text-[19px] lg:text-[21px]"
          >
            Master embedded programming, microcontrollers, real-time operating systems and IoT through practical hardware training and industry-based projects.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <Link
              href="/courses"
              className="group inline-flex h-[54px] items-center justify-center gap-2.5 rounded-[6px] bg-[#005BFF] px-7 text-[15.5px] font-semibold text-white shadow-lg shadow-[#005BFF]/25 transition-all duration-200 hover:bg-[#0045D8]"
            >
              <span>Explore Training Programs</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/corporate-training"
              className="inline-flex h-[54px] items-center justify-center rounded-[6px] border border-[#147BFF] bg-transparent px-7 text-[15.5px] font-semibold text-white transition-all duration-200 hover:bg-[#005BFF]/20"
            >
              Train Your Team
            </Link>
          </motion.div>

          {/* 3 Horizontal Feature Highlights */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-0"
          >
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-2.5 ${
                    idx > 0
                      ? "sm:border-l sm:border-white/20 sm:pl-6 sm:ml-6"
                      : ""
                  }`}
                >
                  <Icon className="h-4.5 w-4.5 shrink-0 text-[#147BFF]" strokeWidth={1.8} />
                  <span className="text-[14px] font-medium text-[#E5ECF4]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

