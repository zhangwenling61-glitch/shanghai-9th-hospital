"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Clock,
  HeartPulse,
  Search,
  ShieldCheck,
  Stethoscope,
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
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

function matchesKeyword(query: string, values: Array<string | undefined>) {
  if (!query) return true;

  return values.some((value) => value?.toLowerCase().includes(query));
}

export function DiseaseSearchPage({ locale }: { locale: Locale }) {
  const chrome = homeContent[locale];
  const content = useMemo(() => getSearchContent(locale), [locale]);
  const isZh = locale === "zh";
  const [query, setQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("");
  const [selectedDiseaseId, setSelectedDiseaseId] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q")?.trim() || "");
      setSelectedLetter(params.get("letter")?.trim().toUpperCase() || "");
      setSelectedDiseaseId(params.get("disease")?.trim() || "");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const selectedDisease = useMemo(
    () => content.diseases.find((disease) => disease.id === selectedDiseaseId),
    [content.diseases, selectedDiseaseId]
  );

  const filteredDiseases = useMemo(() => {
    return content.diseases.filter((disease) => {
      const matchesLetter = normalizedQuery || !selectedLetter ? true : disease.letter === selectedLetter;
      const matchesQuery =
        !normalizedQuery ||
        [disease.name, disease.letter, disease.specialty, disease.summary, ...disease.aliases].some(
          (value) => value.toLowerCase().includes(normalizedQuery)
        );

      return matchesLetter && matchesQuery;
    });
  }, [content.diseases, normalizedQuery, selectedLetter]);

  const doctorsById = useMemo(
    () => new Map(content.doctors.map((doctor) => [doctor.id, doctor])),
    [content.doctors]
  );

  const filteredDoctors = useMemo(() => {
    if (normalizedQuery) {
      return content.doctors.filter((doctor) =>
        matchesKeyword(normalizedQuery, [
          doctor.name,
          doctor.title,
          doctor.department,
          doctor.summary,
        ])
      );
    }

    if (selectedLetter) {
      const doctorIds = new Set(filteredDiseases.flatMap((disease) => disease.doctorIds));
      return content.doctors.filter((doctor) => doctorIds.has(doctor.id));
    }

    return content.doctors.slice(0, 4);
  }, [content.doctors, filteredDiseases, normalizedQuery, selectedLetter]);

  const resultTotal = filteredDiseases.length + filteredDoctors.length;

  const relatedDoctors = useMemo(() => {
    if (!selectedDisease) return [];

    return selectedDisease.doctorIds
      .map((doctorId) => doctorsById.get(doctorId))
      .filter((doctor): doctor is SearchDoctor => Boolean(doctor));
  }, [doctorsById, selectedDisease]);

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
    setSelectedDiseaseId("");
    replaceParams({
      q: query.trim() || null,
      disease: null,
      letter: query.trim() || !selectedLetter ? null : selectedLetter,
    });
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setSelectedDiseaseId("");
    if (value.trim()) {
      setSelectedLetter("");
    }
    if (!value.trim()) {
      replaceParams({ q: null });
    }
  };

  const handleClearSearch = () => {
    setQuery("");
    setSelectedDiseaseId("");
    replaceParams({ q: null, disease: null });
  };

  const handleResetAllFilters = () => {
    setQuery("");
    setSelectedLetter("");
    setSelectedDiseaseId("");
    replaceParams({ q: null, letter: null, disease: null });
  };

  const handleCommonSearchSelect = (value: string) => {
    setQuery(value);
    setSelectedLetter("");
    setSelectedDiseaseId("");
    replaceParams({
      q: value,
      letter: null,
      disease: null,
    });
  };

  const handleLetterSelect = (letter: string) => {
    setQuery("");
    setSelectedLetter(letter);
    setSelectedDiseaseId("");
    replaceParams({
      letter,
      q: null,
      disease: null,
    });
  };

  const handleClearLetter = () => {
    setSelectedLetter("");
    setSelectedDiseaseId("");
    replaceParams({
      letter: null,
      disease: null,
    });
  };

  const handleDiseaseSelect = (disease: SearchDisease) => {
    setQuery("");
    setSelectedLetter(disease.letter);
    setSelectedDiseaseId(disease.id);
    replaceParams({
      disease: disease.id,
      letter: disease.letter,
      q: null,
    });
  };

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/disease-search`}
      />

      <main className="mt-[-64px] bg-white">
        {!selectedDisease ? (
          <>
            {/* Hero Section */}
            <section className="overflow-hidden border-b border-line bg-[linear-gradient(135deg,#f3f9ff_0%,#ffffff_52%,#edf7ff_100%)] px-8 pb-16 pt-32 max-sm:px-5 max-sm:pb-12 max-sm:pt-24">
              <div className="mx-auto flex max-w-[900px] flex-col items-center justify-center text-center">
                <h1 className="text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
                  {isZh ? "疾病症状搜索" : "Disease & Symptom Search"}
                </h1>
                <p className="mt-4 text-[16px] font-semibold text-muted max-sm:text-[14px]">
                  {isZh
                    ? "输入疾病名称、症状关键词，或通过首字母快速定位"
                    : "Search by disease name, symptom, or browse by initial letter"}
                </p>

                {/* White card with search + alphabet grid */}
                <div className="mt-10 w-full max-w-[850px] rounded-3xl border border-medical-blue/15 bg-white p-8 shadow-[0_16px_48px_rgba(36,145,242,0.06)] max-sm:p-5">
                  <form
                    onSubmit={handleSearch}
                    className="flex h-[62px] w-full items-center gap-3 rounded-2xl border-2 border-medical-blue/25 bg-white px-5 shadow-[0_4px_20px_rgba(36,145,242,0.08)] transition focus-within:border-medical-blue focus-within:shadow-[0_4px_24px_rgba(36,145,242,0.15)] max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:border max-sm:p-3"
                  >
                    <label className="flex min-w-0 flex-1 items-center gap-3 text-[15px] font-medium text-placeholder">
                      <Search size={22} className="text-medical-blue/50 shrink-0" />
                      <span className="sr-only">{content.searchAria}</span>
                      <input
                        value={query}
                        onChange={(event) => handleQueryChange(event.target.value)}
                        placeholder={content.placeholder}
                        className="min-w-0 flex-1 bg-transparent text-[16px] font-semibold text-ink outline-none placeholder:text-placeholder"
                      />
                      {query.trim() ? (
                        <button
                          type="button"
                          onClick={handleClearSearch}
                          aria-label={content.clearSearch}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-section hover:text-ink focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15"
                        >
                          <X size={16} />
                        </button>
                      ) : null}
                    </label>
                    <button
                      type="submit"
                      className="flex h-[44px] cursor-pointer items-center justify-center rounded-xl bg-medical-blue px-8 text-[15px] font-bold text-white shadow-blue-button transition hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20 max-sm:h-[44px] max-sm:w-full"
                    >
                      {content.searchButton}
                    </button>
                  </form>

                  {/* Alphabet letter buttons — no title, flows directly below search */}
                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <button
                      type="button"
                      onClick={handleClearLetter}
                      className={`flex h-9 cursor-pointer items-center justify-center rounded-lg px-4 text-[13px] font-extrabold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15 ${
                        !selectedLetter
                          ? "bg-medical-blue text-white shadow-blue-button"
                          : "bg-section text-muted hover:bg-soft-blue hover:text-medical-blue"
                      }`}
                    >
                      {content.allLabel}
                    </button>
                    {content.letters.map((letter) => (
                      <button
                        key={letter}
                        type="button"
                        onClick={() => handleLetterSelect(letter)}
                        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[13px] font-extrabold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15 ${
                          selectedLetter === letter
                            ? "bg-medical-blue text-white shadow-blue-button"
                            : "bg-section text-muted hover:bg-soft-blue hover:text-medical-blue"
                        }`}
                      >
                        {letter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Results Section — only when query or letter selected */}
            {(query.trim() || selectedLetter) ? (
              <section className="bg-white px-8 pb-24 pt-10 max-sm:px-5">
                <div className="mx-auto max-w-[1180px]">
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
                    <div>
                      <p className="text-[13px] font-extrabold text-medical-blue">
                        {query.trim()
                          ? content.queryResultLabel
                          : selectedLetter
                            ? `${selectedLetter} ${content.letterResultLabel}`
                            : content.allDiseaseLabel}
                      </p>
                      <h2 className="mt-2 text-[34px] font-extrabold text-ink max-sm:text-[26px]">
                        {content.searchResultsTitle}
                      </h2>
                      <p className="mt-2 max-w-[760px] text-[14px] font-semibold leading-relaxed text-muted">
                        {content.resultHint}
                      </p>
                    </div>
                    <div className="rounded-full bg-section px-5 py-2.5 text-[14px] font-extrabold text-body">
                      {content.resultCount(resultTotal)}
                    </div>
                  </div>

                  {resultTotal > 0 ? (
                    <div className="mt-8 space-y-10">
                      {filteredDiseases.length > 0 ? (
                        <ResultGroup
                          title={content.diseaseListTitle}
                          count={content.resultCount(filteredDiseases.length)}
                        >
                          <div className="grid grid-cols-2 gap-5 max-xl:grid-cols-1">
                            {filteredDiseases.map((disease) => (
                              <DiseaseCard
                                key={disease.id}
                                disease={disease}
                                content={content}
                                onSelect={() => handleDiseaseSelect(disease)}
                              />
                            ))}
                          </div>
                        </ResultGroup>
                      ) : null}

                      {filteredDoctors.length > 0 ? (
                        <ResultGroup
                          title={content.doctorSectionTitle}
                          count={content.resultCount(filteredDoctors.length)}
                        >
                          <div className="grid grid-cols-2 gap-5 max-xl:grid-cols-1">
                            {filteredDoctors.map((doctor) => (
                              <DoctorQuickCard key={doctor.id} doctor={doctor} content={content} />
                            ))}
                          </div>
                        </ResultGroup>
                      ) : null}
                    </div>
                  ) : (
                    <EmptyState
                      title={content.noResultsTitle}
                      text={content.noResultsText}
                      onClear={handleResetAllFilters}
                      locale={locale}
                    />
                  )}
                </div>
              </section>
            ) : null}
          </>
        ) : (
          <DoctorResults
            content={content}
            disease={selectedDisease}
            doctors={relatedDoctors}
            locale={locale}
            onBack={() => {
              setSelectedDiseaseId("");
              replaceParams({ disease: null });
            }}
          />
        )}
      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

/* ─── Internal Components ─────────────────────────────────────────────── */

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

function DiseaseCard({
  disease,
  content,
  onSelect,
}: {
  disease: SearchDisease;
  content: ReturnType<typeof getSearchContent>;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="group relative grid min-h-[188px] w-full cursor-pointer grid-cols-[72px_minmax(0,1fr)] gap-5 overflow-hidden rounded-2xl border border-line bg-white px-6 py-5 text-left shadow-subtle transition duration-200 hover:-translate-y-0.5 hover:border-medical-blue/50 hover:shadow-card focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15 max-sm:grid-cols-1 max-sm:px-4"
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
        <span className="mt-4 flex flex-wrap gap-2">
          {disease.aliases.slice(0, 3).map((alias) => (
            <span
              key={alias}
              className="rounded-full bg-section px-3 py-1 text-[12px] font-bold text-muted"
            >
              {alias}
            </span>
          ))}
        </span>
        <span className="mt-5 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-extrabold text-body">
            <Stethoscope size={15} className="text-medical-blue" />
            {content.doctorCount(disease.doctorIds.length)}
          </span>
          <span className="inline-flex items-center gap-2 text-[13px] font-extrabold text-medical-blue">
            {content.viewDoctors}
            <ChevronRight size={17} />
          </span>
        </span>
      </span>
    </button>
  );
}

function DoctorResults({
  content,
  disease,
  doctors,
  onBack,
  locale,
}: {
  content: ReturnType<typeof getSearchContent>;
  disease: SearchDisease;
  doctors: SearchDoctor[];
  onBack: () => void;
  locale: Locale;
}) {
  return (
    <section className="bg-[linear-gradient(180deg,#f6f9fc_0%,#ffffff_42%)] px-8 pb-24 pt-12 max-sm:px-5">
      <div className="mx-auto max-w-[1180px]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-[15px] font-extrabold text-medical-blue transition hover:text-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15"
        >
          <ArrowLeft size={18} />
          {content.backToDiseases}
        </button>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_320px] gap-8 max-lg:grid-cols-1">
          <div>
            <p className="text-[13px] font-extrabold uppercase text-medical-blue">
              {content.resultEyebrow}
            </p>
            <h1 className="mt-3 text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
              {disease.name}
            </h1>
            <p className="mt-5 max-w-[760px] text-[17px] font-semibold leading-[1.8] text-body max-sm:text-[15px]">
              {content.resultSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {disease.aliases.map((alias) => (
                <span
                  key={alias}
                  className="rounded-full border border-line bg-white px-4 py-2 text-[13px] font-extrabold text-body"
                >
                  {alias}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-line bg-white p-6 shadow-subtle">
            <h2 className="flex items-center gap-2 text-[18px] font-extrabold text-ink">
              <BadgeCheck size={20} className="text-medical-blue" />
              {content.pathwayTitle}
            </h2>
            <div className="mt-5 space-y-4">
              {content.pathwayItems.map((item, index) => (
                <div key={item} className="flex items-center gap-3 text-[14px] font-bold text-body">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-soft-blue text-[12px] font-extrabold text-medical-blue">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-[13px] font-extrabold text-medical-blue">
              {content.relatedDoctorsTitle}
            </p>
            <h2 className="mt-2 text-[28px] font-extrabold text-ink max-sm:text-[24px]">
              {disease.specialty}
            </h2>
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-[13px] font-extrabold text-body shadow-subtle">
            {content.resultCount(doctors.length)}
          </div>
        </div>

        {doctors.length > 0 ? (
          <div className="mt-6 grid gap-5">
            {doctors.map((doctor) => (
              <DoctorResultCard key={doctor.id} doctor={doctor} content={content} />
            ))}
          </div>
        ) : (
          <EmptyState
            title={content.diseaseEmptyTitle}
            text={content.diseaseEmptyText}
            onClear={onBack}
            onClearText={locale === "zh" ? "返回疾病列表" : "Back to Diseases"}
            locale={locale}
          />
        )}
      </div>
    </section>
  );
}

function DoctorResultCard({
  doctor,
  content,
}: {
  doctor: SearchDoctor;
  content: ReturnType<typeof getSearchContent>;
}) {
  return (
    <article className="grid min-h-[168px] grid-cols-[112px_minmax(0,1fr)_190px] items-center gap-6 rounded-2xl border border-line bg-white px-7 py-6 shadow-subtle transition duration-200 hover:-translate-y-0.5 hover:border-medical-blue/50 hover:shadow-card max-lg:grid-cols-[96px_minmax(0,1fr)] max-sm:grid-cols-1 max-sm:px-5">
      <Link href={doctor.href} className="flex justify-center max-sm:justify-start">
        <Avatar src={doctor.avatar} alt={doctor.name} />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link
            href={doctor.href}
            className="text-[24px] font-extrabold text-ink transition hover:text-medical-blue max-sm:text-[21px]"
          >
            {doctor.name}
          </Link>
          <span className="rounded-full bg-soft-blue px-3 py-1 text-[12px] font-extrabold text-medical-blue">
            {doctor.title}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-body">
            <HeartPulse size={16} className="text-medical-blue" />
            {doctor.department}
          </span>
        </div>
        <p className="mt-4 line-clamp-2 text-[15px] font-semibold leading-[1.75] text-body">
          {doctor.summary}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-[12px] font-extrabold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-medical-blue" />
            {content.availableConsult}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-medical-blue" />
            {content.internationalCare}
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3 max-lg:col-span-2 max-lg:flex-row max-sm:col-span-1 max-sm:flex-col">
        <Link
          href={doctor.href}
          className="inline-flex h-11 items-center justify-center rounded-md border border-line px-4 text-[14px] font-extrabold text-body transition hover:border-medical-blue hover:text-medical-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/15"
        >
          <Stethoscope size={16} className="mr-2" />
          {content.doctorCardCta}
        </Link>
        <Link
          href={doctor.appointmentHref}
          className="inline-flex h-11 items-center justify-center rounded-md bg-medical-blue px-4 text-[14px] font-extrabold text-white shadow-blue-button transition hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-medical-blue/20"
        >
          <CalendarDays size={16} className="mr-2" />
          {content.appointmentCta}
        </Link>
      </div>
    </article>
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
  onClearText,
  locale,
}: {
  title: string;
  text: string;
  onClear?: () => void;
  onClearText?: string;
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
            {onClearText || (isZh ? "重置搜索条件" : "Reset Filters")}
          </button>
        )}
      </div>
    </div>
  );
}
