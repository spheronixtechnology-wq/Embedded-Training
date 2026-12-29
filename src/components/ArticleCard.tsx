import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { Article } from "@/data/articles";

interface ArticleCardProps {
  article: Article;
  variant?: "featured" | "horizontal" | "grid";
}

export default function ArticleCard({
  article,
  variant = "grid",
}: ArticleCardProps) {
  if (variant === "featured") {
    return (
      <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-xl hover:shadow-[#0B1B30]/8">
        <Link
          href={`/insights/${article.slug}`}
          className="relative block aspect-[16/10] w-full overflow-hidden bg-[#071829]"
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-4 left-4 rounded-[5px] bg-[#005BFF] px-3 py-1 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white">
            {article.category}
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-center gap-3 text-[13px] font-medium text-[#526174]">
            <span>{article.publishedDate}</span>
            <span className="h-1 w-1 rounded-full bg-[#B8C6D8]" />
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#005BFF]" />
              {article.readTime}
            </span>
          </div>
          <h3 className="mt-3 text-[24px] font-bold leading-[1.25] text-[#0B1B30] group-hover:text-[#005BFF] transition-colors sm:text-[26px]">
            <Link href={`/insights/${article.slug}`}>{article.title}</Link>
          </h3>
          <p className="mt-3 text-[15.5px] leading-[1.65] text-[#526174]">
            {article.excerpt}
          </p>
          <div className="mt-auto pt-6">
            <Link
              href={`/insights/${article.slug}`}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#005BFF] transition-colors hover:text-[#0045D8]"
            >
              Read Article
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "horizontal") {
    return (
      <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#005BFF]/40 hover:shadow-lg sm:flex-row">
        <Link
          href={`/insights/${article.slug}`}
          className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#071829] sm:aspect-auto sm:w-[44%]"
        >
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 100vw, 260px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2.5 text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#005BFF]">
            <span>{article.category}</span>
            <span className="h-1 w-1 rounded-full bg-[#B8C6D8]" />
            <span className="font-medium normal-case tracking-normal text-[#526174]">
              {article.readTime}
            </span>
          </div>
          <h3 className="mt-2.5 text-[19px] font-bold leading-[1.3] text-[#0B1B30] group-hover:text-[#005BFF] transition-colors">
            <Link href={`/insights/${article.slug}`}>{article.title}</Link>
          </h3>
          <p className="mt-2 text-[14px] leading-[1.58] text-[#526174] line-clamp-3">
            {article.excerpt}
          </p>
          <div className="mt-auto pt-4">
            <Link
              href={`/insights/${article.slug}`}
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
            >
              Read Article
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[12px] border border-[#DFE6EF] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#005BFF]/40 hover:shadow-xl hover:shadow-[#0B1B30]/8">
      <Link
        href={`/insights/${article.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#071829]"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 380px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-[4px] bg-[#020D17]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-white">
          {article.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[12.5px] text-[#526174]">
          <span>{article.publishedDate}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
        <h3 className="mt-2.5 text-[19px] font-bold leading-[1.3] text-[#0B1B30] group-hover:text-[#005BFF] transition-colors">
          <Link href={`/insights/${article.slug}`}>{article.title}</Link>
        </h3>
        <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#526174] line-clamp-3">
          {article.excerpt}
        </p>
        <div className="mt-auto pt-4">
          <Link
            href={`/insights/${article.slug}`}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
          >
            Read Article
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

