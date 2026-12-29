"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Search } from "lucide-react";
import { PROJECTS } from "@/data/projects";

const CATEGORIES = ["All", "Automotive", "Edge AI", "Robotics", "IoT", "STM32", "Embedded Linux"];

export default function ProjectsCatalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = PROJECTS.filter((p) => {
    const matchCat = category === "All" || p.category === category;
    const matchQ =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchQ;
  });

  return (
    <div className="container-content py-12 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#526174]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or technologies..."
            className="h-11 w-full rounded-[6px] border border-[#DFE6EF] bg-white pl-10 pr-4 text-[14px] text-[#0B1B30] focus:border-[#005BFF] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                category === c
                  ? "border-[#005BFF] bg-[#005BFF] text-white"
                  : "border-[#DFE6EF] bg-white text-[#526174] hover:border-[#005BFF]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p.slug}
            className="group flex flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-lg"
          >
            <Link
              href={`/projects/${p.slug}`}
              className="relative block aspect-[16/9] overflow-hidden bg-[#071829]"
            >
              <Image
                src={p.image}
                alt={p.title}
                fill
                sizes="(max-width: 768px) 100vw, 380px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded bg-[#005BFF] px-2.5 py-1 text-[11px] font-bold uppercase text-white">
                {p.category}
              </span>
            </Link>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between text-[12px] font-semibold text-[#526174]">
                <span>{p.difficulty}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
                  {p.duration}
                </span>
              </div>
              <h2 className="mt-2.5 text-[18.5px] font-bold text-[#0B1B30] group-hover:text-[#005BFF]">
                <Link href={`/projects/${p.slug}`}>{p.title}</Link>
              </h2>
              <p className="mt-2 text-[14px] leading-[1.55] text-[#526174] line-clamp-3">
                {p.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-[#DFE6EF] bg-[#F5F8FC] px-2 py-0.5 text-[11.5px] font-medium text-[#0B1B30]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-auto pt-5">
                <Link
                  href={`/projects/${p.slug}`}
                  className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[6px] border border-[#005BFF] text-[13.5px] font-semibold text-[#005BFF] group-hover:bg-[#005BFF] group-hover:text-white transition-colors"
                >
                  View Project Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

