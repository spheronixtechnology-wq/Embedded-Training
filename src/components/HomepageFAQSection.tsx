import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GENERAL_FAQS } from "@/data/site";
import FAQAccordion from "./FAQAccordion";
import ScrollReveal from "./ScrollReveal";

export default function HomepageFAQSection() {
  return (
    <section className="bg-white py-20 lg:py-[88px] border-t border-[#DFE6EF]">
      <div className="container-content max-w-4xl">
        <ScrollReveal className="text-center mb-10">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            Common Questions
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[16px] text-[#526174]">
            Quick clarity on hardware kits, prerequisites, online/offline batches, and certificates.
          </p>
        </ScrollReveal>

        <FAQAccordion items={GENERAL_FAQS.slice(0, 4)} />

        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
          >
            View all FAQs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

