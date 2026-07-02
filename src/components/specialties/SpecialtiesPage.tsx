"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import gsap from "gsap";
import { homeContent, type Locale } from "@/content/home";
import {
  specialtiesContent,
  type DepartmentCard,
} from "@/content/specialties";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { GsapButton } from "@/components/motion/GsapHover";

type SpecialtiesPageProps = {
  locale: Locale;
};

export function SpecialtiesPage({ locale }: SpecialtiesPageProps) {
  const chrome = homeContent[locale];
  const content = specialtiesContent[locale];

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/specialties`}
      />
      <main className="mt-[-64px]">
        <SpecialtiesHero content={content} />
        <DepartmentList locale={locale} content={content} />
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function SpecialtiesHero({ content }: { content: typeof specialtiesContent.zh }) {
  return (
    <section className="bg-[linear-gradient(180deg,#edf6ff_0%,#f5faff_100%)]">
      <div className="mx-auto flex min-h-[450px] max-w-[900px] flex-col items-center justify-center px-6 pb-12 pt-32 text-center max-sm:min-h-[390px] max-sm:pt-24">
        <h1 className="reveal-item text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
          {content.title}
        </h1>
        <p className="reveal-item mt-7 max-w-[850px] text-[18px] font-semibold leading-[1.7] text-muted max-sm:text-[15px]">
          {content.intro}
        </p>
        <div className="reveal-item mt-10 flex h-[58px] w-full max-w-[672px] items-center rounded-2xl border border-line bg-white px-4 shadow-[0_4px_12px_rgba(16,24,40,0.06)] max-sm:h-auto max-sm:flex-col max-sm:items-stretch max-sm:gap-3 max-sm:p-3">
          <label className="flex min-w-0 flex-1 items-center gap-3 px-1 text-[14px] font-medium text-placeholder">
            <Search size={20} />
            <input
              aria-label={content.searchPlaceholder}
              placeholder={content.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-placeholder"
            />
          </label>
          <GsapButton variant="primary" className="max-sm:w-full">
            <button className="h-[42px] rounded-lg bg-medical-blue px-7 text-[14px] font-bold text-white shadow-blue-button max-sm:w-full">
              {content.searchButton}
            </button>
          </GsapButton>
        </div>
      </div>
    </section>
  );
}

function DepartmentList({
  locale,
  content,
}: {
  locale: Locale;
  content: typeof specialtiesContent.zh;
}) {
  return (
    <section className="scroll-reveal bg-white px-8 pb-24 pt-16 max-sm:px-5 max-sm:pb-14">
      <div className="mx-auto max-w-[1190px]">
        <div className="flex items-end justify-between gap-6 max-sm:block">
          <div>
            <h2 className="text-[31px] font-extrabold text-ink">{content.listTitle}</h2>
            <BlueRule className="mt-4" />
          </div>
          <p className="pb-3 text-[14px] font-semibold text-muted max-sm:mt-4 max-sm:pb-0">
            {content.totalText}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-x-10 gap-y-10 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {content.departments.map((department) => (
            <DepartmentCardView
              key={department.id}
              locale={locale}
              department={department}
              detailLabel={content.detailLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DepartmentCardView({
  locale,
  department,
  detailLabel,
}: {
  locale: Locale;
  department: DepartmentCard;
  detailLabel: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const buttonBgRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const onMouseEnter = () => {
    // 1. Card lift and border/shadow color change
    gsap.to(cardRef.current, {
      y: -8,
      boxShadow: "0 20px 32px rgba(16, 24, 40, 0.08)",
      borderColor: "#2491f2",
      duration: 0.3,
      ease: "power2.out",
    });

    // 2. Image scale zoom (from base 1.04 to 1.10)
    gsap.to(imageRef.current, {
      scale: 1.10,
      duration: 0.4,
      ease: "power2.out",
    });

    // 3. Slide button background mask (scaleX: 1)
    gsap.to(buttonBgRef.current, {
      scaleX: 1,
      duration: 0.3,
      ease: "power2.out",
    });

    // 4. Move arrow icon right
    gsap.to(arrowRef.current, {
      x: 6,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const onMouseLeave = () => {
    // 1. Reset card lift, shadow, and border color
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 2px 8px rgba(16, 24, 40, 0.04)",
      borderColor: "#dfe6ef", // matches border-line
      duration: 0.3,
      ease: "power2.out",
    });

    // 2. Reset image scale back to 1.04
    gsap.to(imageRef.current, {
      scale: 1.04,
      duration: 0.4,
      ease: "power2.out",
    });

    // 3. Reset button background mask (scaleX: 0)
    gsap.to(buttonBgRef.current, {
      scaleX: 0,
      duration: 0.3,
      ease: "power2.out",
    });

    // 4. Reset arrow icon
    gsap.to(arrowRef.current, {
      x: 0,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <Link
      href={`/${locale}/specialties/${department.id}`}
      className="block outline-none"
    >
      <article
        ref={cardRef}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)] cursor-pointer"
        style={{ willChange: "transform, box-shadow" }}
      >
        <div className="relative h-[207px] w-full overflow-hidden bg-section">
          <Image
            ref={imageRef}
            src={department.image}
            alt={department.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 370px"
            className="object-cover"
            style={{ transformOrigin: "center center", willChange: "transform", transform: "scale(1.04)" }}
          />
        </div>
        <div className="min-h-[160px] px-7 py-7">
          <h3 className="text-[22px] font-extrabold text-ink">{department.name}</h3>
          <p className="mt-4 min-h-[46px] text-[15px] font-medium leading-[1.65] text-muted">
            {department.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {department.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#f1f4f7] px-3 py-1 text-[11px] font-semibold text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div
          className="relative flex h-[68px] items-center justify-between border-t border-line px-10 text-[15px] font-extrabold text-medical-blue w-full overflow-hidden bg-white"
        >
          {/* Background sliding mask */}
          <span
            ref={buttonBgRef}
            className="absolute inset-0 bg-[#eaf5ff] origin-left"
            style={{ transform: "scaleX(0)", zIndex: 0 }}
          />
          {/* Text and arrow content */}
          <span className="relative z-10 flex w-full items-center justify-between pointer-events-none">
            <span>{detailLabel}</span>
            <span ref={arrowRef} className="inline-flex">
              <ArrowRight size={20} />
            </span>
          </span>
        </div>
      </article>
    </Link>
  );
}
