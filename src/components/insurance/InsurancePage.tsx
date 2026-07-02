"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import gsap from "gsap";
import { homeContent, type Locale } from "@/content/home";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { GsapButton } from "@/components/motion/GsapHover";

type InsurancePageProps = {
  locale: Locale;
};

const insuranceContent = {
  zh: {
    title: "商保服务",
    subtitle: "全面对接国内外主流商业保险，为您提供便捷的一站式结算服务",
    eyebrow: "保险公司",
    partnersTitle: "保险合作伙伴",
    partnersSubtitle: "支持多家主流商保直付，保障您的就医无忧",
    partners: [
      { name: "华美浩联", label: "HealthNow", tone: "blue" },
      { name: "MediLink", label: "Global", tone: "redGreen" },
      { name: "MSH CHINA", label: "万欣和", tone: "orange" },
      { name: "平安健康保险", label: "Ping An Health", tone: "orange" },
      { name: "商保通", label: "China Health Connect", tone: "cyan" },
      { name: "同方全球人寿", label: "Aegon THTF Life", tone: "blueRed" },
      { name: "泰康保险集团", label: "Taikang Insurance", tone: "green" },
      { name: "泰康人寿", label: "Taikang Life", tone: "green" },
      { name: "泰康养老", label: "Taikang Pension", tone: "green" },
      { name: "太平洋保险", label: "CPIC", tone: "deepBlue" },
      { name: "友邦保险", label: "AIA", tone: "red" },
      { name: "招商信诺", label: "Cigna Healthcare", tone: "navyGreen" },
      { name: "中意人寿", label: "Generali China", tone: "brownRed" },
      { name: "中宏保险", label: "Manulife-Sinochem", tone: "green" },
    ],
  },
  en: {
    title: "Insurance Services",
    subtitle: "Direct billing partnership with major global and domestic insurers for a seamless experience",
    eyebrow: "Insurers",
    partnersTitle: "Our Insurance Partners",
    partnersSubtitle: "Partnering with leading insurers to ensure worry-free medical care",
    partners: [
      { name: "HealthNow", label: "Healthcare Network", tone: "blue" },
      { name: "MediLink", label: "Global", tone: "redGreen" },
      { name: "MSH CHINA", label: "Insurance Services", tone: "orange" },
      { name: "Ping An Health", label: "Insurance", tone: "orange" },
      { name: "CHC", label: "China Health Connect", tone: "cyan" },
      { name: "Aegon THTF", label: "Life Insurance", tone: "blueRed" },
      { name: "Taikang Group", label: "Insurance", tone: "green" },
      { name: "Taikang Life", label: "Life Insurance", tone: "green" },
      { name: "Taikang Pension", label: "Pension", tone: "green" },
      { name: "CPIC", label: "Pacific Insurance", tone: "deepBlue" },
      { name: "AIA", label: "Insurance", tone: "red" },
      { name: "Cigna", label: "Healthcare", tone: "navyGreen" },
      { name: "Generali China", label: "Life Insurance", tone: "brownRed" },
      { name: "Manulife-Sinochem", label: "Life Insurance", tone: "green" },
    ],
  },
};

const partnerToneClass = {
  blue: "text-[#1c9fe8]",
  redGreen: "text-[#d9272e]",
  orange: "text-[#f05f2a]",
  cyan: "text-[#13a9d4]",
  blueRed: "text-[#1977bd]",
  green: "text-[#15997d]",
  deepBlue: "text-[#1165aa]",
  red: "text-[#df1742]",
  navyGreen: "text-[#1a487f]",
  brownRed: "text-[#9c312b]",
} as const;

const partnerBgClass = {
  blue: "bg-[#1c9fe8]",
  redGreen: "bg-[#d9272e]",
  orange: "bg-[#f05f2a]",
  cyan: "bg-[#13a9d4]",
  blueRed: "bg-[#1977bd]",
  green: "bg-[#15997d]",
  deepBlue: "bg-[#1165aa]",
  red: "bg-[#df1742]",
  navyGreen: "bg-[#1a487f]",
  brownRed: "bg-[#9c312b]",
} as const;


type PartnerType = typeof insuranceContent.zh.partners[number] & {
  tone: keyof typeof partnerToneClass;
};

export function InsurancePage({ locale }: InsurancePageProps) {
  const chrome = homeContent[locale];
  const t = insuranceContent[locale];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reveal-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className="min-h-screen bg-white text-ink"
      lang={chrome.lang}
      ref={containerRef}
    >
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/insurance`}
        theme="light"
      />

      <main className="mt-[-64px] overflow-hidden pb-20">
        {/* Hero Banner */}
        <section className="relative border-b border-line bg-[linear-gradient(180deg,#edf7ff_0%,#f7fbff_54%,#ffffff_100%)]">
          <div className="absolute left-1/2 top-24 h-[360px] w-[920px] -translate-x-1/2 rounded-full bg-white/50 blur-3xl" />
          <div className="relative mx-auto max-w-[1240px] px-8 pb-16 pt-32 text-center max-sm:px-5 max-sm:pb-12 max-sm:pt-24">
            <h1 className="reveal-item mt-4 text-[44px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
              {t.title}
            </h1>
            <p className="reveal-item mx-auto mt-5 max-w-[760px] text-[17px] font-semibold leading-[1.75] text-muted max-sm:text-[15px]">
              {t.subtitle}
            </p>
            <div className="reveal-item mt-7 flex justify-center">
              <BlueRule />
            </div>

            {/* Partners Grid */}
            <div className="reveal-item mx-auto mt-12 grid max-w-[1040px] grid-cols-5 gap-x-4 gap-y-4 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:mt-8 max-sm:grid-cols-2 max-sm:gap-3">
              {(t.partners as PartnerType[]).map((partner, index) => (
                <PartnerHexCard
                  key={`${partner.name}-${partner.label}`}
                  partner={partner}
                  shifted={index >= 5 && index <= 8}
                  rowBreak={index === 9}
                />
              ))}
            </div>
          </div>
        </section>

      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

type PartnerHexCardProps = {
  partner: PartnerType;
  shifted: boolean;
  rowBreak: boolean;
};

function PartnerHexCard({ partner, shifted, rowBreak }: PartnerHexCardProps) {
  const nameSizeClass =
    partner.name.length > 16
      ? "text-[15px]"
      : partner.name.length > 9
      ? "text-[18px]"
      : "text-[22px]";

  return (
    <article
      className={`group relative mx-auto flex aspect-[1.1/1] w-full max-w-[190px] items-center justify-center text-center perspective-1000 max-sm:max-w-none ${
        shifted ? "lg:translate-x-[50%]" : ""
      } ${rowBreak ? "lg:col-start-1" : ""}`}
    >
      <div className="relative w-full h-full preserve-3d transition-transform duration-500 hover:-translate-y-1 group-hover:[transform:rotateY(180deg)]">
        {/* Front Face (White Background, Brand Text) */}
        <div className="absolute inset-0 backface-hidden preserve-3d">
          <div className="absolute inset-0 bg-white shadow-[0_14px_28px_rgba(36,145,242,0.10)] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]" />
          <div className="absolute inset-[1px] bg-white [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
            <div className={`mx-auto flex items-center justify-center gap-2 font-extrabold leading-tight ${nameSizeClass} ${partnerToneClass[partner.tone]}`}>
              <Building2 size={24} strokeWidth={2.4} className="shrink-0 opacity-85" />
              <span className="break-words">{partner.name}</span>
            </div>
            <p className="mt-2 text-[11px] font-extrabold uppercase leading-tight tracking-[0.08em] text-muted">
              {partner.label}
            </p>
          </div>
        </div>

        {/* Back Face (Brand Background, White Text) */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 preserve-3d">
          <div className={`absolute inset-0 shadow-[0_14px_28px_rgba(36,145,242,0.10)] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)] ${partnerBgClass[partner.tone]}`} />
          <div className={`absolute inset-[1px] [clip-path:polygon(25%_6%,75%_6%,100%_50%,75%_94%,25%_94%,0_50%)] ${partnerBgClass[partner.tone]}`} />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-white">
            <div className={`mx-auto flex items-center justify-center gap-2 font-extrabold leading-tight ${nameSizeClass}`}>
              <Building2 size={24} strokeWidth={2.4} className="shrink-0 text-white" />
              <span className="break-words">{partner.name}</span>
            </div>
            <p className="mt-2 text-[11px] font-extrabold uppercase leading-tight tracking-[0.08em] text-white/85">
              {partner.label}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
