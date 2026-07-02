"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChevronDown,
  Funnel,
  GraduationCap,
  ImageIcon,
  Search,
  Stethoscope,
  UserRound,
  X,
  ArrowRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeContent, type Locale } from "@/content/home";
import { expertTeamContent, type ExpertListItem } from "@/content/expertTeam";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { GsapButton, GsapText } from "@/components/motion/GsapHover";

gsap.registerPlugin(ScrollTrigger);

type ExpertTeamPageProps = {
  locale: Locale;
};

export function ExpertTeamPage({ locale }: ExpertTeamPageProps) {
  const chrome = homeContent[locale];
  const content = expertTeamContent[locale];

  // State management for filters and search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDeps, setSelectedDeps] = useState<string[]>([]);
  const [selectedTitles, setSelectedTitles] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const listSectionRef = useRef<HTMLElement>(null);

  // Initial load instant top-to-bottom entrance & Scroll Parallax setup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Instantaneous top-to-bottom entrance animation across all elements (0ms delay)
      const targets = [
        ...(headerRef.current?.querySelectorAll(".page-header-reveal") || []),
        sidebarRef.current,
        listSectionRef.current,
      ].filter(Boolean);

      if (targets.length > 0) {
        gsap.fromTo(
          targets,
          { opacity: 0, y: -18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            stagger: 0.03, // Micro 30ms stagger so they appear instantly together from top to bottom
            ease: "power2.out",
            clearProps: "opacity,transform",
          }
        );
      }

      // 2. Scroll Parallax with Scrub/Inertia setup
      if (containerRef.current) {
        if (sidebarRef.current) {
          gsap.to(sidebarRef.current, {
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1, // Inertia scrub tracking for sidebar
            },
          });
        }

        if (listSectionRef.current) {
          gsap.to(listSectionRef.current, {
            y: -45,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4, // Differential inertia tracking for cards list
            },
          });
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Helper to reset pagination when filters change
  const handleFilterChange = () => {
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchQuery("");
    setSelectedDeps([]);
    setSelectedTitles([]);
    setCurrentPage(1);
  };

  // Perform dynamic filtering based on search query and selected filters
  const filteredExperts = useMemo(() => {
    return content.experts.filter((expert) => {
      // 1. Search Query filter (match name, title, department, or summary)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = expert.name.toLowerCase().includes(query);
        const matchesTitle = expert.title.toLowerCase().includes(query);
        const matchesDept = expert.department.toLowerCase().includes(query);
        const matchesSummary = expert.summary.toLowerCase().includes(query);
        if (!matchesName && !matchesTitle && !matchesDept && !matchesSummary) {
          return false;
        }
      }

      // 2. Department filter (OR match for multiple checkboxes, using substring search for robustness)
      if (selectedDeps.length > 0) {
        const matchesAnyDept = selectedDeps.some((dep) =>
          expert.department.toLowerCase().includes(dep.toLowerCase())
        );
        if (!matchesAnyDept) return false;
      }

      // 3. Title filter (OR match for multiple checkboxes, using substring search)
      if (selectedTitles.length > 0) {
        const matchesAnyTitle = selectedTitles.some((title) =>
          expert.title.toLowerCase().includes(title.toLowerCase())
        );
        if (!matchesAnyTitle) return false;
      }

      return true;
    });
  }, [content.experts, searchQuery, selectedDeps, selectedTitles]);

  // Pagination calculations (show 3 experts per page to easily demo pagination)
  const pageSize = 3;
  const totalPages = Math.max(1, Math.ceil(filteredExperts.length / pageSize));
  const activePage = Math.min(currentPage, totalPages);

  const currentExperts = useMemo(() => {
    const start = (activePage - 1) * pageSize;
    return filteredExperts.slice(start, start + pageSize);
  }, [filteredExperts, activePage, pageSize]);

  // Construct dynamic localized count text
  const dynamicFoundText = locale === "zh"
    ? `共找到 ${filteredExperts.length} 位专家`
    : `${filteredExperts.length} expert${filteredExperts.length === 1 ? "" : "s"} found`;

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/experts`}
      />
      <main className="bg-white overflow-hidden mt-[-64px]">
        {/* Centered Header Section with Premium Solid Background */}
        <section className="overflow-hidden bg-[linear-gradient(180deg,#edf6ff_0%,#f8fafd_100%)] px-8 pb-16 pt-32 max-sm:px-5 max-sm:pb-12 max-sm:pt-24">
          <div ref={headerRef} className="mx-auto flex max-w-[900px] flex-col items-center justify-center text-center">
            <h1 className="page-header-reveal text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
              {content.title}
            </h1>
            <p className="page-header-reveal mt-6 max-w-[850px] text-[16px] font-semibold leading-[1.7] text-muted max-sm:text-[14px] mx-auto">
              {content.subtitle}
            </p>
          </div>
        </section>

        {/* Content Section with filters and cards */}
        <section className="mx-auto max-w-[1244px] px-8 pb-20 pt-10 max-sm:px-6">
          <div className="grid grid-cols-[292px_1fr] gap-12 max-lg:grid-cols-1 w-full text-left">
            <div ref={sidebarRef} style={{ willChange: "transform" }}>
              <ExpertFilters
                locale={locale}
                searchQuery={searchQuery}
                setSearchQuery={(q) => {
                  setSearchQuery(q);
                  handleFilterChange();
                }}
                selectedDeps={selectedDeps}
                setSelectedDeps={(deps) => {
                  setSelectedDeps(deps);
                  handleFilterChange();
                }}
                selectedTitles={selectedTitles}
                setSelectedTitles={(titles) => {
                  setSelectedTitles(titles);
                  handleFilterChange();
                }}
                onReset={handleReset}
              />
            </div>

            <section ref={listSectionRef} className="min-w-0" style={{ willChange: "transform" }}>
              <div className="border-b border-line pt-2.5 pb-6 text-[16px] font-semibold text-body transition-colors">
                {dynamicFoundText}
              </div>

              {filteredExperts.length > 0 ? (
                <>
                  <div className="mt-6 space-y-6">
                    {currentExperts.map((expert) => (
                      <ExpertCard key={expert.id} locale={locale} expert={expert} />
                    ))}
                  </div>
                  {totalPages > 1 && (
                    <Pagination
                      currentPage={activePage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                      prevText={content.pagination.prev}
                      nextText={content.pagination.next}
                    />
                  )}
                </>
              ) : (
                <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-line py-16 text-center bg-[#fafafa]/50">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-muted shadow-subtle border border-line/40">
                    <UserRound size={30} />
                  </div>
                  <h3 className="mt-4 text-[17px] font-extrabold text-ink">
                    {locale === "zh" ? "没有找到符合条件的专家" : "No matching experts found"}
                  </h3>
                  <p className="mt-2 text-[14px] font-semibold text-muted max-w-[320px] px-4 leading-relaxed">
                    {locale === "zh"
                      ? "请尝试调整您的筛选条件或清除搜索内容。"
                      : "Please try adjusting your filter options or clearing the search box."}
                  </p>
                  <button
                    onClick={handleReset}
                    className="mt-6 rounded-md bg-medical-blue/10 px-5 py-2 text-[13px] font-extrabold text-medical-blue hover:bg-medical-blue/20 transition-all cursor-pointer"
                  >
                    {content.reset}
                  </button>
                </div>
              )}
            </section>
          </div>
        </section>
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function ExpertFilters({
  locale,
  searchQuery,
  setSearchQuery,
  selectedDeps,
  setSelectedDeps,
  selectedTitles,
  setSelectedTitles,
  onReset,
}: {
  locale: Locale;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDeps: string[];
  setSelectedDeps: (deps: string[]) => void;
  selectedTitles: string[];
  setSelectedTitles: (titles: string[]) => void;
  onReset: () => void;
}) {
  const content = expertTeamContent[locale];

  // Collapsible section state (accordion)
  const [openGroups, setOpenGroups] = useState<Record<number, boolean>>({
    0: true, // Department category open by default
    1: true, // Title category open by default
  });

  const toggleGroup = (index: number) => {
    setOpenGroups((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const hasActiveFilters = searchQuery || selectedDeps.length > 0 || selectedTitles.length > 0;

  return (
    <aside className="scroll-reveal h-fit rounded-2xl border border-line bg-white px-6 py-6 shadow-subtle max-lg:max-w-none">
      {/* Search Input Box */}
      <label className="flex h-11 items-center gap-3 rounded-md border border-line bg-white px-3 text-[13px] font-semibold text-placeholder focus-within:border-medical-blue focus-within:ring-1 focus-within:ring-medical-blue transition-all cursor-text">
        <Search size={17} className="text-body" />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label={content.searchPlaceholder}
          placeholder={content.searchPlaceholder}
          className="w-full bg-transparent outline-none text-ink placeholder:text-placeholder"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="flex items-center justify-center rounded-full p-1 text-muted hover:bg-slate-100 hover:text-ink transition-colors cursor-pointer"
            title="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </label>

      {/* Filter Categories Accordion */}
      <div className="mt-7 space-y-6">
        {content.filters.map((group, groupIndex) => {
          const isOpen = openGroups[groupIndex] !== false;
          return (
            <section key={group.title} className="border-b border-line pb-5 last:border-0 last:pb-0">
              <button
                type="button"
                onClick={() => toggleGroup(groupIndex)}
                className="flex w-full items-center justify-between py-1 text-left focus:outline-none cursor-pointer"
              >
                <h2 className="flex items-center gap-3 text-[15px] font-extrabold text-ink">
                  {groupIndex === 0 ? (
                    <Funnel size={17} className="text-medical-blue" />
                  ) : (
                    <GraduationCap size={18} className="text-medical-blue" />
                  )}
                  {group.title}
                </h2>
                <ChevronDown
                  size={16}
                  className={`text-body transition-transform duration-300 ${
                    isOpen ? "rotate-0" : "-rotate-90"
                  }`}
                />
              </button>
              
              <div
                className={`mt-4 space-y-2.5 overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                {group.items.map((item) => {
                  const isChecked = groupIndex === 0
                    ? selectedDeps.includes(item)
                    : selectedTitles.includes(item);
                  return (
                    <label
                      key={item}
                      className="flex cursor-pointer items-center gap-3 text-[14px] font-semibold text-ink hover:text-medical-blue transition-colors py-0.5"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          if (groupIndex === 0) {
                            if (checked) {
                              setSelectedDeps([...selectedDeps, item]);
                            } else {
                              setSelectedDeps(selectedDeps.filter((d) => d !== item));
                            }
                          } else {
                            if (checked) {
                              setSelectedTitles([...selectedTitles, item]);
                            } else {
                              setSelectedTitles(selectedTitles.filter((t) => t !== item));
                            }
                          }
                        }}
                        className="h-4 w-4 rounded border-line accent-medical-blue cursor-pointer"
                        aria-label={item}
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Reset Button */}
      <button
        onClick={onReset}
        disabled={!hasActiveFilters}
        className={`mx-auto mt-10 block text-[13px] font-semibold transition-all ${
          hasActiveFilters
            ? "text-medical-blue hover:text-blue-dark cursor-pointer font-bold scale-105"
            : "text-placeholder cursor-not-allowed opacity-50"
        }`}
      >
        <GsapText>{content.reset}</GsapText>
      </button>
    </aside>
  );
}

function ExpertCard({ locale, expert }: { locale: Locale; expert: ExpertListItem }) {
  const content = expertTeamContent[locale];
  const mask1Ref = useRef<HTMLSpanElement>(null);
  const arrow1Ref = useRef<HTMLSpanElement>(null);
  const mask2Ref = useRef<HTMLSpanElement>(null);
  const arrow2Ref = useRef<HTMLSpanElement>(null);

  const onBtn1Enter = () => {
    if (mask1Ref.current) {
      gsap.to(mask1Ref.current, { xPercent: -50, duration: 0.25, ease: "power3.out" });
    }
    if (arrow1Ref.current) {
      gsap.to(arrow1Ref.current, { x: 5, duration: 0.25, ease: "power3.out" });
    }
  };

  const onBtn1Leave = () => {
    if (mask1Ref.current) {
      gsap.to(mask1Ref.current, { xPercent: -100, duration: 0.25, ease: "power2.out" });
    }
    if (arrow1Ref.current) {
      gsap.to(arrow1Ref.current, { x: 0, duration: 0.25, ease: "power2.out" });
    }
  };

  const onBtn2Enter = () => {
    if (mask2Ref.current) {
      gsap.to(mask2Ref.current, { xPercent: -50, duration: 0.25, ease: "power3.out" });
    }
    if (arrow2Ref.current) {
      gsap.to(arrow2Ref.current, { x: 5, duration: 0.25, ease: "power3.out" });
    }
  };

  const onBtn2Leave = () => {
    if (mask2Ref.current) {
      gsap.to(mask2Ref.current, { xPercent: -100, duration: 0.25, ease: "power2.out" });
    }
    if (arrow2Ref.current) {
      gsap.to(arrow2Ref.current, { x: 0, duration: 0.25, ease: "power2.out" });
    }
  };

  return (
    <article className="grid min-h-[204px] grid-cols-[120px_1fr_164px] items-center gap-7 rounded-2xl border border-line bg-white px-6 py-6 shadow-subtle hover:shadow-card hover:border-medical-blue/40 transition-all duration-300 max-md:grid-cols-[96px_1fr] max-sm:grid-cols-1 max-sm:text-center">
      <Avatar expert={expert} />

      <div className="min-w-0 max-sm:flex max-sm:flex-col max-sm:items-center">
        <h2 className="text-[23px] font-extrabold leading-tight text-ink">
          {expert.name}
        </h2>
        <div className="mt-2 flex items-center gap-2 text-[15px] font-extrabold text-medical-blue max-sm:justify-center">
          <UserRound size={16} />
          <span>{expert.title}</span>
        </div>
        <div className="mt-3 flex items-center gap-2 text-[15px] font-extrabold text-body max-sm:justify-center">
          <Stethoscope size={17} className="text-medical-blue" />
          <span>{expert.department}</span>
        </div>
        <p className="mt-5 max-w-[600px] text-[15px] font-semibold italic leading-[1.75] text-muted">
          {expert.summary}
        </p>
      </div>

      <div className="flex flex-col gap-3 max-md:col-span-2 max-md:flex-row max-sm:col-span-1 max-sm:flex-col">
        {/* View Details Button with Double-width Mask Slide-in & Arrow Slide-right */}
        <Link
          href={`/${locale}/experts/${expert.detailId}`}
          onMouseEnter={onBtn1Enter}
          onMouseLeave={onBtn1Leave}
          className="relative flex h-10 min-w-[150px] items-center justify-between rounded-md bg-medical-blue px-5 text-[14px] font-extrabold text-white shadow-blue-button overflow-hidden max-sm:w-full"
        >
          <span
            ref={mask1Ref}
            className="absolute top-0 bottom-0 left-0 w-[200%] bg-blue-dark pointer-events-none"
            style={{ transform: "translateX(-100%)", zIndex: 0 }}
          />
          <span className="relative z-10 flex w-full items-center justify-between pointer-events-none">
            <span>{content.viewDetail}</span>
            <span ref={arrow1Ref} className="inline-flex">
              <ArrowRight size={16} />
            </span>
          </span>
        </Link>

        {/* Book Now Button with Double-width Mask Slide-in & Arrow Slide-right */}
        <Link
          href={`/${locale}/appointment`}
          prefetch={false}
          onMouseEnter={onBtn2Enter}
          onMouseLeave={onBtn2Leave}
          className="relative flex h-10 min-w-[150px] items-center justify-between gap-2 rounded-md border border-medical-blue bg-white px-5 text-[14px] font-extrabold text-medical-blue overflow-hidden max-sm:w-full"
        >
          <span
            ref={mask2Ref}
            className="absolute top-0 bottom-0 left-0 w-[200%] bg-[#eaf5ff] pointer-events-none"
            style={{ transform: "translateX(-100%)", zIndex: 0 }}
          />
          <span className="relative z-10 flex w-full items-center justify-between pointer-events-none">
            <span className="flex items-center gap-2">
              <CalendarDays size={16} />
              {content.bookNow}
            </span>
            <span ref={arrow2Ref} className="inline-flex">
              <ArrowRight size={16} />
            </span>
          </span>
        </Link>
      </div>
    </article>
  );
}

function Avatar({ expert }: { expert: ExpertListItem }) {
  if (!expert.avatar) {
    return (
      <div className="flex h-[122px] w-[122px] items-center justify-center rounded-full bg-[#ededf5] text-[#aaa8bd] border border-line/40 max-md:h-24 max-md:w-24 max-sm:mx-auto">
        <ImageIcon size={46} strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <div className="relative h-[122px] w-[122px] overflow-hidden rounded-full border border-line/40 shadow-subtle max-md:h-24 max-md:w-24 max-sm:mx-auto">
      <Image
        src={expert.avatar}
        alt={expert.name}
        fill
        sizes="(max-width: 768px) 96px, 122px"
        className="object-cover"
      />
    </div>
  );
}

function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  prevText,
  nextText,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  prevText: string;
  nextText: string;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="Expert pagination"
      className="mt-14 flex items-center justify-center gap-2 text-[14px] font-semibold"
    >
      <GsapButton variant="ghost">
        <button
          onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`h-9 rounded-md border border-line px-4 font-semibold transition-colors cursor-pointer ${
            currentPage === 1
              ? "bg-[#fafafa] text-placeholder cursor-not-allowed border-line/50"
              : "bg-white text-ink hover:bg-slate-50"
          }`}
        >
          {prevText}
        </button>
      </GsapButton>
      
      {pages.map((page) => (
        <GsapButton key={page} variant={page === currentPage ? "primary" : "ghost"}>
          <button
            onClick={() => onPageChange(page)}
            className={
              page === currentPage
                ? "h-9 min-w-9 rounded-md bg-medical-blue px-3 text-white font-extrabold shadow-blue-button cursor-pointer"
                : "h-9 min-w-9 rounded-md border border-line bg-white px-3 text-ink font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
            }
          >
            {page}
          </button>
        </GsapButton>
      ))}

      <GsapButton variant="outline">
        <button
          onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className={`h-9 rounded-md border border-line px-4 font-semibold transition-colors cursor-pointer ${
            currentPage === totalPages
              ? "bg-[#fafafa] text-placeholder cursor-not-allowed border-line/50"
              : "bg-white text-ink hover:bg-slate-50"
          }`}
        >
          {nextText}
        </button>
      </GsapButton>
    </nav>
  );
}

