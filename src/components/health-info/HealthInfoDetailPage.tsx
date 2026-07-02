"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import { healthInfoContent, type HealthArticle } from "@/content/healthInfo";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type HealthInfoDetailPageProps = {
  locale: Locale;
  article: HealthArticle;
};

export function HealthInfoDetailPage({ locale, article }: HealthInfoDetailPageProps) {
  const chrome = homeContent[locale];
  const content = healthInfoContent[locale];



  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/health-info/${article.id}`}
      />

      <main className="bg-white pb-20 pt-16">
        <div className="mx-auto max-w-[880px] px-6">
          
          {/* Article Title */}
          <h1 className="text-center text-[30px] md:text-[36px] font-extrabold leading-tight text-ink tracking-tight">
            {article.title}
          </h1>

          {/* Centered Metadata Bar (matches Reference Layout) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 border-b border-line pb-6 text-[13px] font-bold text-muted">
            <span className="flex items-center gap-1.5">
              <CalendarDays size={14} className="text-muted/80" />
              <span>{article.date}</span>
            </span>
          </div>

          {/* Main Content Body */}
          <article className="mt-10">
            {/* Banner/Hero Image inside the body */}
            <div className="relative mb-10 aspect-[21/9] w-full overflow-hidden rounded-xl bg-section max-md:aspect-video shadow-sm border border-line/40">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 1024px) 100vw, 880px"
                className="object-cover"
                priority
              />
            </div>

            {/* HTML Prose Styling */}
            <div
              className="prose prose-slate max-w-none text-[16.5px] font-medium leading-[1.85] text-body
                prose-headings:text-ink prose-headings:font-extrabold
                prose-h3:text-[20px] prose-h3:mt-8 prose-h3:mb-4 prose-h3:text-medical-blue
                prose-p:mb-6 prose-p:text-body prose-p:text-justify
                prose-ul:list-disc prose-ul:pl-6 prose-ul:mb-6 prose-ul:space-y-2
                prose-ol:list-decimal prose-ol:pl-6 prose-ol:mb-6 prose-ol:space-y-2
                prose-strong:font-extrabold prose-strong:text-ink
                prose-img:rounded-xl prose-img:border prose-img:border-line/60"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>

          <div className="mt-12 border-t border-line pt-6">
            <Link
              href={`/${locale}/health-info`}
              className="inline-flex items-center gap-2 text-[14px] font-bold text-medical-blue transition hover:text-blue-dark leading-none"
            >
              <ArrowLeft size={16} className="shrink-0" />
              <span>{content.backToList}</span>
            </Link>
          </div>

        </div>
      </main>



      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}
