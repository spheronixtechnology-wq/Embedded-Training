"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, CheckCircle2, Clock } from "lucide-react";
import { CurriculumModule } from "@/data/courses";

interface CurriculumAccordionProps {
  modules: CurriculumModule[];
}

export default function CurriculumAccordion({ modules }: CurriculumAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#DFE6EF] rounded-[12px] border border-[#DFE6EF] bg-white overflow-hidden">
      {modules.map((mod, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={mod.title}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F5F8FC] sm:px-6"
            >
              <div>
                <h3 className="text-[16px] font-bold text-[#0B1B30] sm:text-[17px]">
                  {mod.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#526174]">
                  <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                  {mod.duration} • {mod.topics.length} core topics
                </p>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#005BFF] transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-2.5 bg-[#F5F8FC] px-6 py-4 border-t border-[#DFE6EF]">
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-[14.5px] text-[#0B1B30]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#005BFF]" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

