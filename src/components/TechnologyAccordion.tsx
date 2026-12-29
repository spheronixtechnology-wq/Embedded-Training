"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Minus,
  Cpu,
  Code2,
  Layers,
  Network,
  Wifi,
  Wrench,
  CircuitBoard,
  Bug,
  Bot,
  Cloud,
  Car,
  Sparkles,
} from "lucide-react";
import { TECHNOLOGY_CATEGORIES } from "@/data/technologies";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  code: Code2,
  layers: Layers,
  network: Network,
  wifi: Wifi,
  wrench: Wrench,
  "circuit-board": CircuitBoard,
  bug: Bug,
  bot: Bot,
  cloud: Cloud,
  car: Car,
  sparkles: Sparkles,
};

export default function TechnologyAccordion() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-10 text-center">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex h-[48px] items-center gap-2 rounded-[6px] border border-[#005BFF] bg-white px-6 text-[14.5px] font-semibold text-[#005BFF] transition-all duration-200 hover:bg-[#005BFF] hover:text-white"
      >
        <span>{expanded ? "Hide Technology Categories" : "Explore All Technologies"}</span>
        {expanded ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden text-left"
          >
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TECHNOLOGY_CATEGORIES.map((cat) => {
                const Icon = ICON_MAP[cat.icon] ?? Cpu;
                return (
                  <div
                    key={cat.id}
                    className="rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-5 transition-all duration-200 hover:border-[#005BFF]/40 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#005BFF]/10 text-[#005BFF]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="text-[16px] font-bold leading-snug text-[#0B1B30]">
                        {cat.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[1.55] text-[#526174]">
                      {cat.description}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-[5px] border border-[#DFE6EF] bg-white px-2.5 py-1 text-[12px] font-medium text-[#0B1B30]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

