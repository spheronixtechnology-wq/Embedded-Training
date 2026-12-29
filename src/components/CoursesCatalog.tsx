"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from "lucide-react";
import { COURSES, ALL_COURSE_TECHNOLOGIES } from "@/data/courses";
import CourseCard from "./CourseCard";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"] as const;
const MODES = ["All", "Offline", "Live Online", "Hybrid"] as const;
const DURATIONS = [
  { id: "all", label: "Any Duration" },
  { id: "short", label: "4–5 Weeks" },
  { id: "medium", label: "6–8 Weeks" },
  { id: "long", label: "10+ Weeks" },
] as const;

const PER_PAGE = 9;

export default function CoursesCatalog() {
  const searchParams = useSearchParams();
  const qParam = searchParams.get("q") ?? "";

  const [lastQParam, setLastQParam] = useState(qParam);
  const [search, setSearch] = useState(qParam);
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [selectedMode, setSelectedMode] = useState<string>("All");
  const [selectedDuration, setSelectedDuration] = useState<string>("all");
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"default" | "shortest" | "longest" | "alpha">("default");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  if (qParam !== lastQParam) {
    setLastQParam(qParam);
    setSearch(qParam);
    setPage(1);
  }

  const toggleTech = (tech: string) => {
    setPage(1);
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setSelectedLevel("All");
    setSelectedMode("All");
    setSelectedDuration("all");
    setSelectedTechs([]);
    setSortBy("default");
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = [...COURSES];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.technologies.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedLevel !== "All") {
      list = list.filter((c) => c.level === selectedLevel);
    }

    if (selectedMode !== "All") {
      list = list.filter((c) => c.mode.includes(selectedMode as "Offline" | "Live Online" | "Hybrid"));
    }

    if (selectedDuration === "short") {
      list = list.filter((c) => c.durationWeeks <= 5);
    } else if (selectedDuration === "medium") {
      list = list.filter((c) => c.durationWeeks >= 6 && c.durationWeeks <= 8);
    } else if (selectedDuration === "long") {
      list = list.filter((c) => c.durationWeeks >= 10);
    }

    if (selectedTechs.length > 0) {
      list = list.filter((c) =>
        selectedTechs.some((t) => c.technologies.includes(t))
      );
    }

    if (sortBy === "shortest") list.sort((a, b) => a.durationWeeks - b.durationWeeks);
    else if (sortBy === "longest") list.sort((a, b) => b.durationWeeks - a.durationWeeks);
    else if (sortBy === "alpha") list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [search, selectedLevel, selectedMode, selectedDuration, selectedTechs, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[16px] font-bold text-[#0B1B30]">Filter Courses</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-[12.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
        >
          Reset all
        </button>
      </div>

      {/* Difficulty */}
      <div>
        <h3 className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#526174]">
          Difficulty
        </h3>
        <div className="space-y-1.5">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => {
                setSelectedLevel(lvl);
                setPage(1);
              }}
              className={`flex w-full items-center justify-between rounded-[6px] px-3 py-2 text-[14px] font-medium transition-colors ${
                selectedLevel === lvl
                  ? "bg-[#005BFF] text-white"
                  : "bg-[#F5F8FC] text-[#0B1B30] hover:bg-[#EBF2FF]"
              }`}
            >
              <span>{lvl}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Duration */}
      <div>
        <h3 className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#526174]">
          Duration
        </h3>
        <div className="space-y-1.5">
          {DURATIONS.map((d) => (
            <label
              key={d.id}
              className="flex cursor-pointer items-center gap-2.5 rounded-[6px] px-2 py-1.5 text-[14px] text-[#0B1B30] hover:bg-[#F5F8FC]"
            >
              <input
                type="radio"
                name="duration"
                checked={selectedDuration === d.id}
                onChange={() => {
                  setSelectedDuration(d.id);
                  setPage(1);
                }}
                className="h-4 w-4 accent-[#005BFF]"
              />
              <span>{d.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Training Mode */}
      <div>
        <h3 className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#526174]">
          Training Mode
        </h3>
        <div className="flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setSelectedMode(m);
                setPage(1);
              }}
              className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                selectedMode === m
                  ? "border-[#005BFF] bg-[#005BFF] text-white"
                  : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div>
        <h3 className="mb-2.5 text-[13px] font-bold uppercase tracking-[0.06em] text-[#526174]">
          Technologies
        </h3>
        <div className="flex flex-wrap gap-1.5 max-h-[240px] overflow-y-auto pr-1">
          {ALL_COURSE_TECHNOLOGIES.map((tech) => {
            const active = selectedTechs.includes(tech);
            return (
              <button
                key={tech}
                type="button"
                onClick={() => toggleTech(tech)}
                className={`rounded-[5px] border px-2.5 py-1 text-[12px] font-medium transition-colors ${
                  active
                    ? "border-[#005BFF] bg-[#EBF2FF] text-[#0045D8]"
                    : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]/50"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container-wide py-12 lg:py-16">
      {/* Search + Sort Bar */}
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-lg">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-[#526174]" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search courses, STM32, RTOS, protocols..."
            className="h-12 w-full rounded-[6px] border border-[#DFE6EF] bg-white pl-10 pr-4 text-[14.5px] text-[#0B1B30] focus:border-[#005BFF] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex h-12 items-center gap-2 rounded-[6px] border border-[#DFE6EF] bg-white px-4 text-[14px] font-semibold text-[#0B1B30] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#005BFF]" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label="Sort courses"
            className="h-12 rounded-[6px] border border-[#DFE6EF] bg-white px-3.5 text-[14px] font-medium text-[#0B1B30] focus:border-[#005BFF] focus:outline-none"
          >
            <option value="default">Sort: Recommended</option>
            <option value="shortest">Duration: Shortest first</option>
            <option value="longest">Duration: Longest first</option>
            <option value="alpha">Name: A – Z</option>
          </select>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-[104px] rounded-[12px] border border-[#DFE6EF] bg-white p-5">
            {FilterPanel}
          </div>
        </aside>

        {/* Course Grid */}
        <div className="lg:col-span-9">
          <div className="mb-5 flex items-center justify-between text-[14px] text-[#526174]">
            <span>
              Showing <strong className="text-[#0B1B30]">{visible.length}</strong> of{" "}
              <strong className="text-[#0B1B30]">{filtered.length}</strong> programs
            </span>
          </div>

          {visible.length === 0 ? (
            <div className="rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-12 text-center">
              <p className="text-[18px] font-bold text-[#0B1B30]">
                No courses match your current filters
              </p>
              <p className="mt-2 text-[14.5px] text-[#526174]">
                Try removing a technology tag or widening your search keywords.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 h-11 rounded-[6px] bg-[#005BFF] px-6 text-[14px] font-semibold text-white hover:bg-[#0045D8]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((course) => (
                <CourseCard key={course.slug} course={course} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#DFE6EF] bg-white text-[#0B1B30] disabled:opacity-40 hover:border-[#005BFF]"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPage(idx + 1)}
                  className={`h-10 w-10 rounded-[6px] text-[14px] font-semibold transition-colors ${
                    currentPage === idx + 1
                      ? "bg-[#005BFF] text-white"
                      : "border border-[#DFE6EF] bg-white text-[#0B1B30] hover:border-[#005BFF]"
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#DFE6EF] bg-white text-[#0B1B30] disabled:opacity-40 hover:border-[#005BFF]"
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#020D17]/75"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute top-0 right-0 bottom-0 w-full max-w-[330px] overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#DFE6EF] pb-3">
              <span className="text-[16px] font-bold text-[#0B1B30]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="text-[#526174]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 h-11 w-full rounded-[6px] bg-[#005BFF] text-[14px] font-semibold text-white"
            >
              Show {filtered.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

