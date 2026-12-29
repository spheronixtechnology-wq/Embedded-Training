"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  BookOpen,
  FileText,
  Terminal,
  FolderGit2,
  Briefcase,
  Route,
  ArrowRight,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import { ARTICLES } from "@/data/articles";
import { LAB_CHALLENGES } from "@/data/labs";
import { PROJECTS } from "@/data/projects";
import { CAREER_PATHS, LEARNING_PATHS } from "@/data/paths";

interface SearchEntry {
  type: "Course" | "Article" | "Lab" | "Project" | "Career" | "Roadmap";
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

const ALL_ENTRIES: SearchEntry[] = [
  ...COURSES.map((c) => ({
    type: "Course" as const,
    title: c.title,
    subtitle: `${c.level} • ${c.duration} • ${c.category}`,
    href: `/courses/${c.slug}`,
    keywords: `${c.title} ${c.shortDescription} ${c.technologies.join(" ")}`,
  })),
  ...LEARNING_PATHS.map((p) => ({
    type: "Roadmap" as const,
    title: p.title,
    subtitle: `${p.level} • ${p.steps.length} courses • ${p.duration}`,
    href: "/learning-paths",
    keywords: `${p.title} ${p.summary} ${p.technologies.join(" ")}`,
  })),
  ...CAREER_PATHS.map((c) => ({
    type: "Career" as const,
    title: c.title,
    subtitle: `${c.demandTag} • ${c.averageTimeline}`,
    href: `/career-paths/${c.slug}`,
    keywords: `${c.title} ${c.summary} ${c.technologies.join(" ")}`,
  })),
  ...ARTICLES.map((a) => ({
    type: "Article" as const,
    title: a.title,
    subtitle: `${a.category} • ${a.readTime}`,
    href: `/insights/${a.slug}`,
    keywords: `${a.title} ${a.excerpt} ${a.category}`,
  })),
  ...LAB_CHALLENGES.map((l) => ({
    type: "Lab" as const,
    title: l.title,
    subtitle: `${l.trackLabel} • ${l.difficulty}`,
    href: `/practical-labs?track=${l.track}`,
    keywords: `${l.title} ${l.tags.join(" ")} ${l.trackLabel}`,
  })),
  ...PROJECTS.map((p) => ({
    type: "Project" as const,
    title: p.title,
    subtitle: `${p.category} • ${p.duration}`,
    href: `/projects/${p.slug}`,
    keywords: `${p.title} ${p.summary} ${p.technologies.join(" ")}`,
  })),
];

const TYPE_ICON: Record<SearchEntry["type"], React.ComponentType<{ className?: string }>> = {
  Course: BookOpen,
  Article: FileText,
  Lab: Terminal,
  Project: FolderGit2,
  Career: Briefcase,
  Roadmap: Route,
};

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const closeSearch = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          if (prev) setQuery("");
          return !prev;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ENTRIES.slice(0, 8);
    return ALL_ENTRIES.filter((entry) => entry.keywords.toLowerCase().includes(q)).slice(0, 12);
  }, [query]);

  const go = (href: string) => {
    closeSearch();
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search courses, labs, and articles (Ctrl+K)"
        className="inline-flex h-10 items-center gap-2 rounded-[6px] border border-white/15 bg-[#071829] px-3 text-[13px] font-medium text-[#B8C9DF] transition-colors hover:border-[#147BFF] hover:text-white shrink-0"
      >
        <Search className="h-4 w-4 text-[#147BFF]" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden xl:inline rounded border border-white/15 bg-[#020D17] px-1.5 py-0.5 font-mono text-[10px] text-[#8FA5C1]">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#020D17]/80 px-4 pt-20 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
          onClick={closeSearch}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-[12px] border border-[#1E3552] bg-[#071829] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-[#147BFF]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, STM32, FreeRTOS, labs, articles, projects..."
                className="flex-1 bg-transparent text-[15px] text-white placeholder:text-[#7D95B2] focus:outline-none"
              />
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="rounded-[5px] border border-white/15 p-1 text-[#9FB7D6] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[390px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <p className="py-10 text-center text-[14px] text-[#9FB7D6]">
                  No results found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((item) => {
                    const Icon = TYPE_ICON[item.type];
                    return (
                      <li key={`${item.type}-${item.href}-${item.title}`}>
                        <button
                          type="button"
                          onClick={() => go(item.href)}
                          className="group flex w-full items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-left transition-colors hover:bg-[#0E2845]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#005BFF]/15 text-[#147BFF] group-hover:bg-[#005BFF] group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-semibold text-white">
                                {item.title}
                              </p>
                              <p className="truncate text-[12px] text-[#9FB7D6]">
                                {item.type} • {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#4D6A8F] group-hover:text-[#147BFF]" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-[#020D17] px-4 py-2 text-[11.5px] text-[#7D95B2]">
              <span>Instant search across 55+ courses, labs, paths &amp; articles</span>
              <span>ESC to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

