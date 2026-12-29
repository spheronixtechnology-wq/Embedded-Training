import Link from "next/link";
import { ArrowRight, Cpu } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#020D17] px-5 py-24 text-center text-white">
      <div className="max-w-lg">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[12px] border border-[#147BFF]/40 bg-[#071829] text-[#147BFF]">
          <Cpu className="h-8 w-8" />
        </div>
        <p className="mt-6 font-mono text-[14px] font-bold uppercase tracking-[0.16em] text-[#147BFF]">
          Error 0x404 • Address Unmapped
        </p>
        <h1 className="mt-3 text-[36px] font-extrabold leading-tight sm:text-[46px]">
          Page Not Found
        </h1>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#D1D5DB]">
          The route you requested does not exist in our memory map. Return to the homepage or browse our embedded engineering courses.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-[#005BFF] px-7 text-[15px] font-semibold text-white hover:bg-[#0045D8]"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/courses"
            className="inline-flex h-12 items-center justify-center rounded-[6px] border border-[#147BFF] px-7 text-[15px] font-semibold text-white hover:bg-[#005BFF]/20"
          >
            Browse Courses
          </Link>
        </div>
      </div>
    </section>
  );
}

