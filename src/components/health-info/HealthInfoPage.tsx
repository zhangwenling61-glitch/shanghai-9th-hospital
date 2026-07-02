"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import { healthInfoContent, type HealthArticle } from "@/content/healthInfo";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type HealthInfoPageProps = {
  locale: Locale;
};

const ITEMS_PER_PAGE = 6;

export function HealthInfoPage({ locale }: HealthInfoPageProps) {
  const chrome = homeContent[locale];
  const content = healthInfoContent[locale];

  const [currentPage, setCurrentPage] = useState(1);

  const filteredArticles = content.articles;

  // Pagination calculations
  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE) || 1;
  const paginatedArticles = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredArticles, currentPage]);

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/health-info`}
      />
      <main className="mt-[-64px]">
        {/* Centered Hero Page Banner */}
        <section className="border-b border-line bg-[linear-gradient(180deg,#edf6ff_0%,#f5faff_100%)]">
          <div className="mx-auto flex min-h-[320px] max-w-[960px] flex-col items-center justify-center px-6 pb-14 pt-32 text-center max-sm:min-h-[260px] max-sm:pt-24">
            <h1 className="reveal-item text-[40px] font-extrabold leading-tight text-ink max-lg:text-[32px] max-sm:text-[20px] w-full">
              {content.title}
            </h1>
            <p className="reveal-item mt-6 max-w-[720px] text-[18px] font-semibold leading-[1.7] text-muted max-sm:text-[15px]">
              {content.intro}
            </p>
          </div>
        </section>

        {/* List Content Section */}
        <section className="bg-white px-8 pb-24 pt-8 max-sm:px-5 max-sm:pb-14">
          <div className="mx-auto max-w-[1190px]">

            {/* Empty State */}
            {filteredArticles.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-[16px] font-medium text-muted">
                  {locale === "zh" ? "没有找到符合条件的资讯，请尝试其他关键词。" : "No articles found matching your criteria. Please try other keywords."}
                </p>
              </div>
            )}

            {/* Articles Grid Stack */}
            {paginatedArticles.length > 0 && (
              <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1">
                {paginatedArticles.map((article) => (
                  <ArticleGridRowCard
                    key={article.id}
                    locale={locale}
                    article={article}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-3">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white transition hover:border-medical-blue hover:text-medical-blue disabled:pointer-events-none disabled:opacity-40"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>
                {Array.from({ length: totalPages }).map((_, i) => {
                  const pageNum = i + 1;
                  const isSelected = currentPage === pageNum;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg text-[14px] font-bold transition ${
                        isSelected
                          ? "bg-medical-blue text-white shadow-blue-button"
                          : "border border-line bg-white text-body hover:border-medical-blue hover:text-medical-blue"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-white transition hover:border-medical-blue hover:text-medical-blue disabled:pointer-events-none disabled:opacity-40"
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}


          </div>
        </section>
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

export function ArticleGridRowCard({
  locale,
  article,
  compact = false,
}: {
  locale: Locale;
  article: HealthArticle;
  compact?: boolean;
}) {
  return (
    <Link href={`/${locale}/health-info/${article.id}`} className="block outline-none">
      <div
        className={`group flex overflow-hidden rounded-xl border border-line bg-white shadow-[0_2px_8px_rgba(16,24,40,0.02)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-medical-blue hover:shadow-[0_12px_30px_rgba(16,24,40,0.06)] cursor-pointer ${
          compact ? "h-[130px]" : "h-[180px]"
        }`}
        style={{ willChange: "transform, box-shadow, border-color" }}
      >
        {/* Left Side: Thumbnail Image */}
        <div className="relative w-[40%] shrink-0 overflow-hidden bg-section">
          <Image
            src={article.image}
            alt={article.title}
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover transition-transform duration-500 ease-out scale-[1.02] group-hover:scale-105"
            style={{ transformOrigin: "center center", willChange: "transform" }}
          />
        </div>

        {/* Right Side: Content Details */}
        <div className={`flex flex-1 flex-col min-w-0 ${compact ? "p-4 justify-between" : "p-5"}`}>
          <h3 className={`font-extrabold leading-snug text-ink group-hover:text-medical-blue transition-colors duration-300 ${
            compact ? "text-[15px] line-clamp-2" : "text-[17px] line-clamp-1"
          }`}>
            {article.title}
          </h3>

          {!compact && (
            <p className="mt-2 text-[13.5px] font-medium leading-[1.6] text-muted line-clamp-2">
              {article.summary}
            </p>
          )}

          <div className={`flex items-center text-placeholder ${compact ? "text-[11px] font-semibold" : "mt-auto pt-3 text-[12px] font-semibold"}`}>
            <span className="flex items-center gap-1">
              <CalendarDays size={compact ? 12 : 13} />
              {article.date}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
