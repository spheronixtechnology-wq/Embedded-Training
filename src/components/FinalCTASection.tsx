import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface FinalCTASectionProps {
  heading?: string;
  description?: string;
}

export default function FinalCTASection({
  heading = "Start Your Embedded Engineering Journey Today.",
  description = "Develop practical skills through structured learning, hardware laboratories and real-world engineering projects.",
}: FinalCTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#020D17] via-[#0045D8] to-[#005BFF] py-20 lg:py-[88px] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
        aria-hidden="true"
      />
      <div className="container-content relative z-10 text-center">
        <h2 className="mx-auto max-w-3xl text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[44px]">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-[1.6] text-white/90 sm:text-[18px]">
          {description}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Link
            href="/courses"
            className="group inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[6px] bg-white px-8 text-[15.5px] font-bold text-[#0045D8] shadow-lg transition-all duration-200 hover:bg-[#F5F8FC] sm:w-auto"
          >
            <span>Explore Training Programs</span>
            <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/corporate-training"
            className="inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[6px] border border-white/60 bg-transparent px-8 text-[15.5px] font-semibold text-white transition-all duration-200 hover:border-white hover:bg-white/12 sm:w-auto"
          >
            <span>Train Your Team</span>
            <ArrowRight className="h-4.5 w-4.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

