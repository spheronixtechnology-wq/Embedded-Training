import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, Info, User } from "lucide-react";
import { ARTICLES, getArticleBySlug, getRelatedArticles } from "@/data/articles";
import PageBanner from "@/components/PageBanner";
import CodeBlock from "@/components/CodeBlock";
import ArticleCard from "@/components/ArticleCard";
import BusTimingDiagram from "@/components/BusTimingDiagram";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article, 3);

  return (
    <>
      <PageBanner
        label={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Engineering Insights", href: "/insights" },
          { label: article.category },
        ]}
        image={article.image}
      >
        <div className="flex flex-wrap items-center gap-5 text-[13.5px] font-medium text-[#E5ECF4]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-[#147BFF]" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#147BFF]" />
            {article.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#147BFF]" />
            {article.readTime}
          </span>
        </div>
      </PageBanner>

      <article className="bg-white py-12 lg:py-16">
        <div className="container-content grid gap-10 lg:grid-cols-12">
          {/* TOC Sidebar */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-[104px] rounded-[12px] border border-[#DFE6EF] bg-[#F5F8FC] p-5">
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#005BFF]">
                Table of Contents
              </p>
              <ul className="mt-3 space-y-2.5 text-[13.5px]">
                {article.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-[#526174] hover:text-[#005BFF] transition-colors"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Body */}
          <div className="space-y-8 lg:col-span-9">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[12px] border border-[#DFE6EF]">
              <Image
                src={article.image}
                alt={article.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {article.slug === "uart-spi-and-i2c-communication-explained" && (
              <BusTimingDiagram />
            )}

            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-28 space-y-4">
                <h2 className="text-[24px] font-bold text-[#0B1B30] sm:text-[27px]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-[16.5px] leading-[1.75] text-[#526174]">
                    {p}
                  </p>
                ))}
                {sec.code && (
                  <div className="pt-2">
                    <CodeBlock
                      code={sec.code.content}
                      filename={sec.code.filename}
                      language={sec.code.language}
                    />
                  </div>
                )}
                {sec.callout && (
                  <div className="flex items-start gap-3 rounded-[10px] border border-[#CFE0FF] bg-[#EBF2FF] p-4 text-[14.5px] text-[#0B1B30]">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#005BFF]" />
                    <span>{sec.callout}</span>
                  </div>
                )}
              </section>
            ))}

            <div className="border-t border-[#DFE6EF] pt-6">
              <Link
                href="/insights"
                className="text-[14.5px] font-semibold text-[#005BFF] hover:text-[#0045D8]"
              >
                ← Back to Engineering Insights
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="bg-[#F5F8FC] py-16 border-t border-[#DFE6EF]">
        <div className="container-content">
          <h2 className="text-[26px] font-extrabold text-[#0B1B30]">Related Articles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

