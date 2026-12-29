"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Cpu, Clock, Lightbulb, CheckCircle2, ChevronDown } from "lucide-react";
import { LAB_CHALLENGES, LAB_TRACKS } from "@/data/labs";
import CodeBlock from "./CodeBlock";

export default function PracticalLabsClient() {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");
  const validTrack = LAB_TRACKS.some((t) => t.id === trackParam) ? trackParam! : "all";

  const [lastTrackParam, setLastTrackParam] = useState(validTrack);
  const [activeTrack, setActiveTrack] = useState(validTrack);
  const [difficulty, setDifficulty] = useState("All");
  const [selectedId, setSelectedId] = useState(LAB_CHALLENGES[0].id);
  const [showHints, setShowHints] = useState(false);

  if (validTrack !== lastTrackParam) {
    setLastTrackParam(validTrack);
    setActiveTrack(validTrack);
    setShowHints(false);
  }

  const filtered = LAB_CHALLENGES.filter((c) => {
    const matchTrack = activeTrack === "all" || c.track === activeTrack;
    const matchDiff = difficulty === "All" || c.difficulty === difficulty;
    return matchTrack && matchDiff;
  });

  const current =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? LAB_CHALLENGES[0];

  return (
    <div id="challenges" className="container-wide py-12 lg:py-16">
      {/* Track & Difficulty Filters */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {LAB_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTrack(t.id);
                setShowHints(false);
              }}
              className={`rounded-[6px] border px-4 py-2 text-[13.5px] font-semibold transition-colors ${
                activeTrack === t.id
                  ? "border-[#005BFF] bg-[#005BFF] text-white"
                  : "border-[#DFE6EF] bg-white text-[#0B1B30] hover:border-[#005BFF]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter challenges by difficulty"
          className="h-10 rounded-[6px] border border-[#DFE6EF] bg-white px-3 text-[13.5px] font-semibold text-[#0B1B30] focus:border-[#005BFF] focus:outline-none"
        >
          <option value="All">All Difficulties</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="grid gap-7 lg:grid-cols-12">
        {/* Challenge List */}
        <div className="space-y-3.5 lg:col-span-5">
          {filtered.map((ch) => {
            const active = current.id === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setSelectedId(ch.id);
                  setShowHints(false);
                }}
                className={`block w-full rounded-[12px] border p-5 text-left transition-all duration-200 ${
                  active
                    ? "border-[#005BFF] bg-[#EBF2FF]/75 shadow-sm"
                    : "border-[#DFE6EF] bg-white hover:border-[#005BFF]/50"
                }`}
              >
                <div className="flex items-center justify-between text-[11.5px] font-bold">
                  <span className="uppercase tracking-[0.06em] text-[#005BFF]">
                    {ch.trackLabel}
                  </span>
                  <span className="rounded bg-[#071829] px-2 py-0.5 text-white">
                    {ch.difficulty}
                  </span>
                </div>
                <h3 className="mt-2 text-[17px] font-bold text-[#0B1B30]">{ch.title}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-[12px] text-[#526174]">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                    {ch.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Cpu className="h-3.5 w-3.5 text-[#005BFF]" />
                    {ch.tags.join(" • ")}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Lab Details & Sample Code Viewer */}
        <div className="lg:col-span-7">
          <div className="sticky top-[104px] rounded-[12px] border border-[#DFE6EF] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-[5px] bg-[#EBF2FF] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0045D8]">
                {current.trackLabel} • {current.difficulty}
              </span>
              <span className="text-[13px] font-medium text-[#526174]">
                Estimated time: {current.duration}
              </span>
            </div>

            <h2 className="mt-3 text-[24px] font-bold text-[#0B1B30]">{current.title}</h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#526174]">
              {current.objective}
            </p>

            <div className="mt-4 rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-3.5 text-[13.5px] text-[#0B1B30]">
              <strong className="font-semibold">Hardware Target:</strong> {current.hardware}
            </div>

            <div className="mt-5">
              <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#526174]">
                Sample Firmware Reference (Visual Lab Preview)
              </p>
              <CodeBlock
                code={current.codeSnippet}
                filename={current.filename}
                language={current.language}
              />
            </div>

            <div className="mt-5 rounded-[8px] border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="flex items-start gap-2 text-[13.5px] font-medium text-emerald-900">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  <strong>Expected Outcome:</strong> {current.expectedOutcome}
                </span>
              </p>
            </div>

            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowHints((s) => !s)}
                className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
              >
                <Lightbulb className="h-4 w-4" />
                {showHints ? "Hide Debugging Hints" : "Reveal Debugging Hints"}
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${showHints ? "rotate-180" : ""}`}
                />
              </button>
              {showHints && (
                <ul className="mt-3 space-y-2 rounded-[8px] border border-[#DFE6EF] bg-[#F5F8FC] p-4 text-[13.5px] text-[#526174]">
                  {current.hints.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

