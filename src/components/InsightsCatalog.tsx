"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import ArticleCard from "./ArticleCard";

const CATEGORIES = ["All", "Architecture", "RTOS", "Protocols", "Debugging", "IoT", "Tutorials"];

export default function InsightsCatalog() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("category");
  const validCat = catParam && CATEGORIES.includes(catParam) ? catParam : "All";

  const [lastCatParam, setLastCatParam] = useState(validCat);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(validCat);

  if (validCat !== lastCatParam) {
    setLastCatParam(validCat);
    setCategory(validCat);
  }

  const filtered = ARTICLES.filter((a) => {
    const matchCat = category === "All" || a.category === category;
    const matchQ =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <div className="container-content py-12 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#526174]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technical articles..."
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

      {filtered.length === 0 ? (
        <div className="rounded-[12px] border border-[#DFE6EF] bg-white p-12 text-center">
          <p className="text-[17px] font-bold text-[#0B1B30]">No articles found</p>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}

