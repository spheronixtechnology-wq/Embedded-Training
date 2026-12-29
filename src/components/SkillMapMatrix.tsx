"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { SKILL_LEVELS, SKILL_MAP_ROWS, SkillLevel, SkillCell } from "@/data/skillMap";

const STATUS_STYLE: Record<SkillCell["status"], { badge: string; label: string; cellBg: string }> = {
  core: {
    badge: "bg-[#005BFF]/12 text-[#0045D8]",
    label: "Core Foundation",
    cellBg: "hover:border-[#005BFF] hover:bg-[#EBF2FF]/70",
  },
  recommended: {
    badge: "bg-emerald-50 text-emerald-700",
    label: "Recommended Next",
    cellBg: "hover:border-emerald-500 hover:bg-emerald-50/70",
  },
  specialist: {
    badge: "bg-[#071829] text-white",
    label: "Specialist Track",
    cellBg: "hover:border-[#071829] hover:bg-[#071829]/5",
  },
};

export default function SkillMapMatrix() {
  const [filterDomain, setFilterDomain] = useState<string>("All");
  const [selected, setSelected] = useState<{
    domain: string;
    level: SkillLevel;
    cell: SkillCell;
  } | null>({
    domain: SKILL_MAP_ROWS[2].domain,
    level: "Intermediate",
    cell: SKILL_MAP_ROWS[2].cells.Intermediate,
  });

  const rows =
    filterDomain === "All"
      ? SKILL_MAP_ROWS
      : SKILL_MAP_ROWS.filter((r) => r.domain === filterDomain);

  return (
    <div className="container-wide py-12 lg:py-16">
      {/* Legend + Domain Filter */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterDomain("All")}
            className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
              filterDomain === "All"
                ? "border-[#005BFF] bg-[#005BFF] text-white"
                : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
            }`}
          >
            All Domains
          </button>
          {SKILL_MAP_ROWS.map((r) => (
            <button
              key={r.domain}
              type="button"
              onClick={() => setFilterDomain(r.domain)}
              className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                filterDomain === r.domain
                  ? "border-[#005BFF] bg-[#005BFF] text-white"
                  : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
              }`}
            >
              {r.domain}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[#526174] shrink-0">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#005BFF]" /> Core
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Recommended
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#071829]" /> Specialist
          </span>
        </div>
      </div>

      <div className="grid gap-7 xl:grid-cols-12">
        {/* Matrix Grid */}
        <div className="xl:col-span-9 overflow-x-auto rounded-[12px] border border-[#DFE6EF] bg-white shadow-xs">
          <table className="w-full min-w-[780px] border-collapse">
            <thead>
              <tr className="bg-[#071829] text-white">
                <th className="w-[210px] px-4 py-4 text-left text-[13px] font-bold uppercase tracking-[0.06em]">
                  Engineering Domain
                </th>
                {SKILL_LEVELS.map((lvl) => (
                  <th
                    key={lvl}
                    className="px-4 py-4 text-left text-[13px] font-bold uppercase tracking-[0.06em]"
                  >
                    {lvl}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE6EF]">
              {rows.map((row) => (
                <tr key={row.domain} className="align-top">
                  <td className="bg-[#F5F8FC] px-4 py-4 border-r border-[#DFE6EF]">
                    <p className="text-[14.5px] font-bold text-[#0B1B30]">{row.domain}</p>
                    <p className="mt-1 text-[12px] leading-[1.45] text-[#526174]">
                      {row.shortDesc}
                    </p>
                  </td>
                  {SKILL_LEVELS.map((lvl) => {
                    const cell = row.cells[lvl];
                    const isSelected =
                      selected?.domain === row.domain && selected?.level === lvl;
                    const st = STATUS_STYLE[cell.status];
                    return (
                      <td key={lvl} className="p-2.5">
                        <button
                          type="button"
                          onClick={() => setSelected({ domain: row.domain, level: lvl, cell })}
                          className={`flex h-full min-h-[96px] w-full flex-col justify-between rounded-[8px] border p-3 text-left transition-all duration-200 ${
                            isSelected
                              ? "border-[#005BFF] bg-[#EBF2FF] ring-2 ring-[#005BFF]/20"
                              : `border-[#DFE6EF] bg-white ${st.cellBg}`
                          }`}
                        >
                          <div className="flex flex-wrap gap-1">
                            {cell.topics.map((t) => (
                              <span
                                key={t}
                                className="rounded bg-[#F5F8FC] px-1.5 py-0.5 text-[11px] font-medium text-[#0B1B30]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <span className="mt-2 block text-[11.5px] font-semibold text-[#005BFF]">
                            {cell.courseTitle.split(" ").slice(0, 3).join(" ")} →
                          </span>
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detail Side Panel */}
        <aside className="xl:col-span-3">
          <div className="sticky top-[104px] rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm">
            {selected ? (
              <>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`rounded-[5px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] ${
                      STATUS_STYLE[selected.cell.status].badge
                    }`}
                  >
                    {STATUS_STYLE[selected.cell.status].label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Clear selection"
                    className="text-[#9FB0C4] hover:text-[#0B1B30]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-4 text-[20px] font-bold text-[#0B1B30]">
                  {selected.domain}
                </h3>
                <p className="mt-1 text-[13.5px] font-semibold text-[#005BFF]">
                  {selected.level} Capability Tier
                </p>

                <div className="mt-5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#526174]">
                    Key Topics Covered
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {selected.cell.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-center gap-2 text-[14px] font-medium text-[#0B1B30]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#005BFF]" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-4">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#526174]">
                    Recommended Course
                  </p>
                  <p className="mt-1 text-[15.5px] font-bold text-[#0B1B30]">
                    {selected.cell.courseTitle}
                  </p>
                  <Link
                    href={`/courses/${selected.cell.courseSlug}`}
                    className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[6px] bg-[#005BFF] text-[13.5px] font-semibold text-white hover:bg-[#0045D8]"
                  >
                    View Course Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-[14.5px] text-[#526174]">
                Click any capability cell in the matrix to inspect topics and the matching training program.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

