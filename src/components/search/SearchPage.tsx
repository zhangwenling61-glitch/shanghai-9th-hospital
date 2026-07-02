"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Search,
  X,
  SearchX,
  RotateCcw,
  PhoneCall,
} from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import {
  getSearchContent,
  type SearchDisease,
  type SearchDoctor,
} from "@/content/search";
import { healthInfoContent, type HealthArticle } from "@/content/healthInfo";
import { specialtiesContent, type DepartmentCard } from "@/content/specialties";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type SearchPageProps = {
  locale: Locale;
};

function matchesKeyword(query: string, values: Array<string | undefined>) {
  if (!query) return true;

  return values.some((value) => value?.toLowerCase().includes(query));
}

export function SearchPage({ locale }: SearchPageProps) {
  const chrome = homeContent[locale];
  const content = useMemo(() => getSearchContent(locale), [locale]);
  const departments = useMemo(() => specialtiesContent[locale].departments, [locale]);
  const articles = useMemo(() => healthInfoContent[locale].articles, [locale]);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q")?.trim() || "");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const filteredDiseases = useMemo(() => {
    if (!normalizedQuery) return [];

    return content.diseases.filter((disease) =>
      [disease.name, disease.letter, disease.specialty, disease.summary, ...disease.aliases].some(
        (value) => value.toLowerCase().includes(normalizedQuery)
      )
    );
  }, [content.diseases, normalizedQuery]);

  const filteredDoctors = useMemo(() => {
    if (!normalizedQuery) return [];

    return content.doctors.filter((doctor) =>
      matchesKeyword(normalizedQuery, [
        doctor.name,
        doctor.title,
        doctor.department,
        doctor.summary,
      ])
    );
  }, [content.doctors, normalizedQuery]);

  const filteredDepartments = useMemo(() => {
    if (!normalizedQuery) return [];

    return departments.filter((department) =>
      matchesKeyword(normalizedQuery, [
        department.name,
        department.description,
        ...department.tags,
      ])
    );
  }, [departments, normalizedQuery]);

  const filteredArticles = useMemo(() => {
    if (!normalizedQuery) return [];

    return articles.filter((article) =>
      matchesKeyword(normalizedQuery, [
        article.title,
        article.summary,
        article.category,
        ...article.tags,
      ])
    );
  }, [articles, normalizedQuery]);

  const resultTotal =
    filteredDiseases.length +
    filteredDoctors.length +
    filteredDepartments.length +
    filteredArticles.length;

  const replaceParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(window.location.search);

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    replaceParams({ q: query.trim() || null });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (!value.trim()) {
      replaceParams({ q: null });
    }
  };

  const handleClearSearch = () => {
    setQuery("");
    replaceParams({ q: null });
  };

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/search`}
      />

      <main className="mt-[-64px] bg-white">
        <SearchHero
          locale={locale}
          content={content}
          query={query}
          onQueryChange={handleQueryChange}
          onSearch={handleSearch}
          onClearSearch={handleClearSearch}
          diseases={filteredDiseases}
          doctors={filteredDoctors}
          departments={filteredDepartments}
          articles={filteredArticles}
          resultTotal={resultTotal}
        />
      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function SearchHero({
  locale,
  content,
  query,
  onQueryChange,
  onSearch,
  onClearSearch,
  diseases,
  doctors,
  departments,
  articles,
  resultTotal,
}: {
  locale: Locale;
  content: ReturnType<typeof getSearchContent>;
  query: string;
  onQueryChange: (value: string) => void;
  onSearch: (event: FormEvent<HTMLFormElement>) => void;
  onClearSearch: () => void;
  diseases: SearchDisease[];
  doctors: SearchDoctor[];
  departments: DepartmentCard[];
  articles: HealthArticle[];
  resultTotal: number;
}) {
  return (
    <>
      <section className="overflow-hidden border-b border-line bg-[linear-gradient(135deg,#f3f9ff_0%,#ffffff_52%,#edf7ff_100%)] px-8 pb-16 pt-32 max-sm:px-5 max-sm:pb-12 max-sm:pt-24">
        <div className="mx-auto flex max-w-[900px] flex-col items-center justify-center text-center">
          <h1 className="text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
            {content.searchTitle}
            <span className="mt-3 block text-[20px] font-extrabold text-medical-blue max-sm:text-[16px]">
              {content.searchLead}
            </span>
          </h1>
          <p className="mt-6 max-w-[850px] text-[16px] font-semibold leading-[1.7] text-muted max-sm:text-[14px]">
            {content.subtitle}
          </p>

          <form
              onSubmit={onSearch}
              className="mt-10 mx-auto flex h-[64px] w-full max-w-[720px] items-center rounded-full border border-medical-blue/20 bg-white px-5 shadow-[0_8px_32px_rgba(36,145,242,0.12),0_2px_8px_rgba(0,0,0,0.04)] transition focus-within:border-medical-blue focus-within:shadow-[0_8px_32px_rgba(36,145,242,0.2),0_2px_8px_rgba(0,0,0,0.06)] focus-within:ring-4 focus-within:ring-medical-blue/10 max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:rounded-2xl max-sm:p-4"
            >
              <label className="flex min-w-0 flex-1 items-center gap-3 px-1 text-[15px] font-medium text-placeholder">
                <Search size={22} className="text-medical-blue/40 shrink-0" />
                <span className="sr-only">{content.searchAria}</span>
                <input
                  value={query}
                  onChange={(event) => onQueryChange(event.target.value)}
                  placeholder={content.placeholder}
                  className="min-w-0 flex-1 bg-transparent text-[16px] font-semibold text-ink outline-none placeholder:text-placeholder"
                />
                {query.trim() ? (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    aria-label={content.clearSearch}
                    className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-section hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15"
                  >
                    <X size={16} />
                  </button>
                ) : null}
              </label>
              <button
                type="submit"
                className="flex h-[46px] cursor-pointer items-center justify-center rounded-full bg-medical-blue px-8 text-[15px] font-bold text-white shadow-blue-button transition hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20 max-sm:h-[46px] max-sm:w-full max-sm:rounded-xl"
              >
                {content.searchButton}
              </button>
            </form>
          </div>
        </section>

      {query.trim() ? (
      <section className="bg-white px-8 pb-24 pt-10 max-sm:px-5">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="text-[13px] font-extrabold text-medical-blue">{content.queryResultLabel}</p>
              <h2 className="mt-2 text-[34px] font-extrabold text-ink max-sm:text-[26px]">
                {content.searchResultsTitle}
              </h2>
            </div>
            <div className="rounded-full bg-section px-5 py-2.5 text-[14px] font-extrabold text-body">
              {content.resultCount(resultTotal)}
            </div>
          </div>

          {resultTotal > 0 ? (
            <div className="mt-8 space-y-10">
              {diseases.length > 0 ? (
                <ResultGroup
                  title={content.diseaseListTitle}
                  count={content.resultCount(diseases.length)}
                >
                  <div className="grid grid-cols-2 gap-5 max-xl:grid-cols-1">
                    {diseases.map((disease) => (
                      <Link
                        key={disease.id}
                        href={`/${locale}/disease-search?disease=${disease.id}&letter=${disease.letter}`}
                        className="group relative grid min-h-[140px] w-full grid-cols-[72px_minmax(0,1fr)] gap-5 overflow-hidden rounded-2xl border border-line bg-white px-6 py-5 text-left shadow-subtle transition duration-200 hover:-translate-y-0.5 hover:border-medical-blue/50 hover:shadow-card max-sm:grid-cols-1 max-sm:px-4"
                      >
                        <span className="absolute inset-y-0 left-0 w-1 bg-medical-blue/80 opacity-0 transition group-hover:opacity-100" />
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#eaf5ff_0%,#f7fbff_100%)] text-[25px] font-extrabold text-medical-blue shadow-[inset_0_0_0_1px_rgba(36,145,242,0.08)] max-sm:h-12 max-sm:w-12 max-sm:text-[20px]">
                          {disease.letter}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[24px] font-extrabold text-ink max-sm:text-[20px]">
                            {disease.name}
                          </span>
                          <span className="mt-2 block text-[13px] font-extrabold text-medical-blue">
                            {disease.specialty}
                          </span>
                          <span className="mt-3 line-clamp-2 block text-[14px] font-semibold leading-relaxed text-body">
                            {disease.summary}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </ResultGroup>
              ) : null}

              {doctors.length > 0 ? (
                <ResultGroup
                  title={content.doctorSectionTitle}
                  count={content.resultCount(doctors.length)}
                >
                  <div className="grid grid-cols-2 gap-5 max-xl:grid-cols-1">
                    {doctors.map((doctor) => (
                      <DoctorQuickCard key={doctor.id} doctor={doctor} content={content} />
                    ))}
                  </div>
                </ResultGroup>
              ) : null}

              {departments.length > 0 ? (
                <ResultGroup
                  title={content.departmentSectionTitle}
                  count={content.resultCount(departments.length)}
                >
                  <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
                    {departments.map((department) => (
                      <DepartmentQuickCard
                        key={department.id}
                        locale={locale}
                        department={department}
                        content={content}
                      />
                    ))}
                  </div>
                </ResultGroup>
              ) : null}

              {articles.length > 0 ? (
                <ResultGroup
                  title={content.articleSectionTitle}
                  count={content.resultCount(articles.length)}
                >
                  <div className="grid gap-5">
                    {articles.map((article) => (
                      <ArticleQuickCard
                        key={article.id}
                        locale={locale}
                        article={article}
                        content={content}
                      />
                    ))}
                  </div>
                </ResultGroup>
              ) : null}
            </div>
          ) : (
            <EmptyState
              title={content.noResultsTitle}
              text={content.noResultsText}
              onClear={onClearSearch}
              locale={locale}
            />
          )}
        </div>
      </section>
      ) : null}
    </>
  );
}

function ResultGroup({
  title,
  count,
  children,
}: {
  title: string;
  count: string;
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[24px] font-extrabold text-ink max-sm:text-[20px]">{title}</h3>
        <span className="rounded-full bg-soft-blue px-4 py-2 text-[13px] font-extrabold text-medical-blue">
          {count}
        </span>
      </div>
      {children}
    </section>
  );
}

function DoctorQuickCard({
  doctor,
  content,
}: {
  doctor: SearchDoctor;
  content: ReturnType<typeof getSearchContent>;
}) {
  return (
    <article className="grid min-h-[150px] grid-cols-[76px_minmax(0,1fr)] gap-5 rounded-2xl border border-line bg-white px-5 py-5 shadow-subtle transition hover:border-medical-blue/50 hover:shadow-card max-sm:grid-cols-1">
      <Link href={doctor.href} className="flex justify-center max-sm:justify-start">
        <Avatar src={doctor.avatar} alt={doctor.name} />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={doctor.href}
            className="text-[21px] font-extrabold text-ink transition hover:text-medical-blue"
          >
            {doctor.name}
          </Link>
          <span className="rounded-full bg-soft-blue px-3 py-1 text-[12px] font-extrabold text-medical-blue">
            {doctor.title}
          </span>
        </div>
        <p className="mt-2 text-[13px] font-extrabold text-body">{doctor.department}</p>
        <p className="mt-3 line-clamp-2 text-[14px] font-semibold leading-relaxed text-muted">
          {doctor.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={doctor.href}
            className="inline-flex h-10 items-center justify-center rounded-md border border-line px-4 text-[13px] font-extrabold text-body transition hover:border-medical-blue hover:text-medical-blue"
          >
            {content.doctorCardCta}
          </Link>
          <Link
            href={doctor.appointmentHref}
            className="inline-flex h-10 items-center justify-center rounded-md bg-medical-blue px-4 text-[13px] font-extrabold text-white shadow-blue-button transition hover:bg-blue-dark"
          >
            {content.appointmentCta}
          </Link>
        </div>
      </div>
    </article>
  );
}

function DepartmentQuickCard({
  locale,
  department,
  content,
}: {
  locale: Locale;
  department: DepartmentCard;
  content: ReturnType<typeof getSearchContent>;
}) {
  return (
    <Link
      href={`/${locale}/specialties/${department.id}`}
      className="group overflow-hidden rounded-2xl border border-line bg-white shadow-subtle transition hover:-translate-y-0.5 hover:border-medical-blue/50 hover:shadow-card"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-section">
        <Image
          src={department.image}
          alt={department.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </span>
      <span className="block p-5">
        <span className="block text-[20px] font-extrabold text-ink transition group-hover:text-medical-blue">
          {department.name}
        </span>
        <span className="mt-3 line-clamp-2 block text-[14px] font-semibold leading-relaxed text-muted">
          {department.description}
        </span>
        <span className="mt-4 flex flex-wrap gap-2">
          {department.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-section px-3 py-1 text-[12px] font-bold text-muted"
            >
              {tag}
            </span>
          ))}
        </span>
        <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-extrabold text-medical-blue">
          {content.departmentCta}
          <ChevronRight size={16} />
        </span>
      </span>
    </Link>
  );
}

function ArticleQuickCard({
  locale,
  article,
  content,
}: {
  locale: Locale;
  article: HealthArticle;
  content: ReturnType<typeof getSearchContent>;
}) {
  return (
    <Link
      href={`/${locale}/health-info/${article.id}`}
      className="group grid min-h-[172px] grid-cols-[220px_minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-white shadow-subtle transition hover:-translate-y-0.5 hover:border-medical-blue/50 hover:shadow-card max-md:grid-cols-1"
    >
      <span className="relative block min-h-[172px] bg-section">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 220px"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </span>
      <span className="block p-6 max-sm:p-5">
        <span className="block text-[21px] font-extrabold text-ink transition group-hover:text-medical-blue max-sm:text-[19px]">
          {article.title}
        </span>
        <span className="mt-3 line-clamp-2 block text-[14px] font-semibold leading-relaxed text-muted">
          {article.summary}
        </span>
        <span className="mt-4 flex flex-wrap items-center gap-3 text-[12px] font-extrabold text-muted">
          <span>{article.date}</span>
          <span>{article.readTime}</span>
        </span>
        <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-extrabold text-medical-blue">
          {content.articleCta}
          <ChevronRight size={16} />
        </span>
      </span>
    </Link>
  );
}




function Avatar({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="relative h-[88px] w-[88px] overflow-hidden rounded-full bg-[#f0f0f0] shadow-subtle">
      {src ? <Image src={src} alt={alt} fill sizes="88px" className="object-cover" /> : null}
    </div>
  );
}

function EmptyState({
  title,
  text,
  onClear,
  locale,
}: {
  title: string;
  text: string;
  onClear?: () => void;
  locale: Locale;
}) {
  const isZh = locale === "zh";
  return (
    <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-line/60 bg-[#fbfdff] px-8 py-16 text-center shadow-subtle max-sm:px-5 max-sm:py-10">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-soft-blue text-medical-blue transition-transform duration-300 hover:scale-105">
        <SearchX size={30} strokeWidth={1.8} />
      </div>
      <h3 className="mt-6 text-[20px] font-extrabold text-ink max-sm:text-[18px]">
        {title}
      </h3>
      <p className="mt-3 max-w-[420px] text-[14.5px] font-semibold leading-relaxed text-muted">
        {text}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 max-sm:w-full max-sm:flex-col">
        {onClear && (
          <button
            onClick={onClear}
            className="flex h-11 items-center justify-center gap-2 rounded-full bg-medical-blue px-6 text-[14px] font-bold text-white shadow-blue-button transition hover:bg-blue-dark active:scale-[0.98] max-sm:w-full"
          >
            <RotateCcw size={15} />
            {isZh ? "重置搜索条件" : "Reset Filters"}
          </button>
        )}
      </div>
    </div>
  );
}
