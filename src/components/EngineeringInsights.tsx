import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";
import ArticleCard from "./ArticleCard";
import ScrollReveal from "./ScrollReveal";

export default function EngineeringInsights() {
  const featured = ARTICLES.filter((a) => a.featuredHomepage);
  const mainArticle = featured[0] ?? ARTICLES[0];
  const sideArticles = featured.slice(1, 3);

  return (
    <section className="bg-white py-20 lg:py-[96px] border-t border-[#DFE6EF]">
      <div className="container-content">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.14em] text-[#005BFF]">
            Engineering Insights
          </p>
          <h2 className="mt-3 text-[30px] font-extrabold leading-[1.18] tracking-[-0.02em] text-[#0B1B30] sm:text-[36px] lg:text-[40px]">
            Engineering Insights for Real-World Embedded Systems
          </h2>
          <p className="mt-4 text-[16.5px] leading-[1.6] text-[#526174]">
            Deep dives written from the workbench on microcontroller architecture, real-time scheduling, and hardware protocols.
          </p>
        </ScrollReveal>

        {/* Asymmetric 1 large left + 2 smaller stacked right */}
        <div className="mt-12 grid gap-7 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <ArticleCard article={mainArticle} variant="featured" />
          </ScrollReveal>

          <div className="flex flex-col gap-7 lg:col-span-6">
            {sideArticles.map((art, idx) => (
              <ScrollReveal key={art.slug} delay={0.08 * (idx + 1)} className="flex-1">
                <ArticleCard article={art} variant="horizontal" />
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-11 text-center">
          <Link
            href="/insights"
            className="group inline-flex h-[52px] items-center gap-2 rounded-[6px] border border-[#005BFF] bg-white px-7 text-[15px] font-semibold text-[#005BFF] transition-all duration-200 hover:bg-[#005BFF] hover:text-white"
          >
            <span>Explore Engineering Insights</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

