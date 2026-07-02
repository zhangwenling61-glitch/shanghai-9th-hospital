"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Navigation,
  PhoneCall,
} from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type ContactPageProps = {
  locale: Locale;
};

const contactPageContent = {
  zh: {
    eyebrow: "联系我们",
    title: "抵达上海九院国际医疗部",
    subtitle:
      "国际医疗部服务团队可协助您完成预约咨询、到院指引、诊前沟通与后续随访。",
    mapLabel: "浦东院区",
    mapTitle: "上海市浦东新区高科西路1908号",
    routeText: "到院交通指引",
    cards: {
      address: {
        title: "地址",
        value: "上海市浦东新区高科西路1908号",
        note: "建议提前确认就诊时间，并预留院区通行与候诊时间",
      },
      phone: {
        title: "电话",
        value: "+0086 021-53314069，021-50827131",
        note: "工作日 08:00-17:00（GMT+8）可致电咨询",
      },
      email: {
        title: "邮箱",
        value: "ninthintl@sh9hospital.org.cn",
        note: "可用于预约材料及病历资料沟通",
      },
    },
  },
  en: {
    eyebrow: "Contact Us",
    title: "Visit the International Medical Department",
    subtitle:
      "Our service team can assist with appointment inquiries, arrival guidance, pre-visit communication, and follow-up coordination.",
    mapLabel: "Pudong Campus",
    mapTitle: "No. 1908 Gaoke West Road, Pudong New Area, Shanghai",
    routeText: "Get directions",
    cards: {
      address: {
        title: "Address",
        value: "No. 1908 Gaoke West Road, Pudong New Area, Shanghai",
        note: "Please confirm your appointment time in advance and allow time for campus access.",
      },
      phone: {
        title: "Phone",
        value: "+0086 021-53314069, 021-50827131",
        note: "Available on working days, 08:00-17:00 (GMT+8).",
      },
      email: {
        title: "Email",
        value: "ninthintl@sh9hospital.org.cn",
        note: "Use email for appointment materials and medical records.",
      },
    },
  },
};

const baiduMapUrl =
  "https://map.baidu.com/search/%E4%B8%8A%E6%B5%B7%E5%B8%82%E6%B5%A6%E4%B8%9C%E6%96%B0%E5%8C%BA%E9%AB%98%E7%A7%91%E8%A5%BF%E8%B7%AF1908%E5%8F%B7";

const mapEmbedUrl =
  "https://www.openstreetmap.org/export/embed.html?bbox=121.5795%2C31.1785%2C121.6015%2C31.1945&layer=mapnik&marker=31.18666%2C121.59061";

export function ContactPage({ locale }: ContactPageProps) {
  const chrome = homeContent[locale];
  const t = contactPageContent[locale];
  const phoneHref = "tel:+862153314069";

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/contact`}
      />

      <main>
        <section className="bg-white px-8 py-14 max-sm:px-6 max-sm:py-10">
          <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)] gap-8 max-lg:grid-cols-1">
            <div className="reveal-stagger-item overflow-hidden rounded-xl border border-line bg-section shadow-news lg:h-full flex flex-col">
              <div className="relative flex-1 min-h-[420px] max-lg:h-[390px] max-sm:h-[360px]">
                <iframe
                  title={t.mapTitle}
                  src={mapEmbedUrl}
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#042b52]/80 to-transparent" />
                <div className="absolute bottom-6 left-6 max-w-[360px] rounded-xl bg-white/94 p-5 shadow-card backdrop-blur-md max-sm:bottom-4 max-sm:left-4 max-sm:right-4">
                  <div className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-medical-blue">
                    <MapPin size={15} />
                    {t.mapLabel}
                  </div>
                  <div className="mt-2 text-[16px] font-extrabold leading-snug text-ink">
                    {t.mapTitle}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <ContactCard
                icon={<MapPin size={20} />}
                title={t.cards.address.title}
                value={t.cards.address.value}
                note={t.cards.address.note}
                action={
                  <Link
                    href={baiduMapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-medical-blue px-4 text-[13px] font-extrabold text-medical-blue transition hover:bg-soft-blue"
                  >
                    {t.routeText}
                    <Navigation size={15} />
                  </Link>
                }
              />

              <ContactCard
                icon={<PhoneCall size={20} />}
                title={t.cards.phone.title}
                value={t.cards.phone.value}
                note={t.cards.phone.note}
              />

              <ContactCard
                icon={<Mail size={20} />}
                title={t.cards.email.title}
                value={t.cards.email.value}
                note={t.cards.email.note}
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function ContactCard({
  icon,
  title,
  value,
  note,
  action,
}: {
  icon: ReactNode;
  title: string;
  value: string;
  note: string;
  action?: ReactNode;
}) {
  return (
    <article className="reveal-stagger-item rounded-xl border border-line bg-white p-6 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-medical-blue/30 hover:shadow-card max-sm:p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-soft-blue text-medical-blue">
          {icon}
        </div>
        <div className="min-w-0">
          <h2 className="text-[18px] font-extrabold text-ink max-sm:text-[16px]">{title}</h2>
          <p className="mt-2 text-[15px] font-bold leading-relaxed text-body max-sm:text-[14px]">
            {value}
          </p>
          <p className="mt-2 text-[13px] font-medium leading-[1.7] text-muted">{note}</p>
          {action && <div className="mt-4">{action}</div>}
        </div>
      </div>
    </article>
  );
}
