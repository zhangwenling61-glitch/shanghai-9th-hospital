"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ClipboardList,
  QrCode,
  ArrowRight,
} from "lucide-react";
import { appointmentContent, type AppointmentContent } from "@/content/appointment";
import { homeContent, type Locale } from "@/content/home";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type AppointmentPageProps = {
  locale: Locale;
};

export function AppointmentPage({ locale }: AppointmentPageProps) {
  const chrome = homeContent[locale];
  const content = appointmentContent[locale];

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/appointment`}
      />
      <main className="mt-[-64px] bg-[linear-gradient(180deg,#eaf5ff_0%,#ffffff_100%)]">
        <section className="mx-auto max-w-[1180px] px-8 pb-20 pt-28 max-sm:px-5 max-sm:pt-24">
          <div>
              <h1 className="mt-4 text-[42px] font-extrabold leading-tight text-ink max-sm:text-[32px]">
                {content.title}
              </h1>
              <p className="mt-5 max-w-[760px] text-[17px] font-semibold leading-[1.8] text-muted max-sm:text-[15px]">
                {content.subtitle}
              </p>
          </div>

          <MethodSelection content={content} locale={locale} />
        </section>
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function MethodSelection({
  content,
  locale,
}: {
  content: AppointmentContent;
  locale: Locale;
}) {
  // 中文版：手机自助预约在前；英文版：在线申请预约在前
  const onlineOrder = locale === "zh" ? "order-2" : "order-1";
  const mobileOrder = locale === "zh" ? "order-1" : "order-2";

  return (
    <div className="mt-10">
      <h2 className="text-[22px] font-extrabold text-ink max-sm:text-[19px]">
        {content.methodTitle}
      </h2>
      <div className="mt-6 grid grid-cols-2 items-stretch gap-6 max-md:grid-cols-1">
        {/* Online Request Card */}
        <Link
          href={`/${locale}/appointment/online`}
          className={`${onlineOrder} group flex items-start gap-6 rounded-2xl border-2 border-line bg-white p-7 shadow-subtle transition-all duration-200 max-sm:flex-col max-sm:items-start max-sm:p-6 hover:border-medical-blue/50 hover:-translate-y-0.5 hover:shadow-card`}
        >
          <div className="min-w-0 flex-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-blue text-medical-blue">
              <ClipboardList size={22} />
            </div>
            <h3 className="mt-4 text-[19px] font-extrabold text-ink max-sm:text-[17px]">
              {content.onlineMethod.title}
            </h3>
            <p className="mt-2 text-[14px] font-semibold leading-[1.7] text-body">
              {content.onlineMethod.desc}
            </p>
          </div>
          <span className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-soft-blue px-6 text-[15px] font-extrabold text-medical-blue transition duration-200 group-hover:bg-medical-blue group-hover:text-white">
            {content.onlineMethod.button}
            <ArrowRight size={16} />
          </span>
        </Link>

        {/* Mobile Self-Service Card */}
        <div className={`${mobileOrder} flex items-center gap-6 rounded-2xl border-2 border-line bg-white p-7 shadow-subtle max-sm:flex-col max-sm:items-start max-sm:p-6`}>
          <div className="min-w-0 flex-1">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ecfdf3] text-[#16a34a]">
              <QrCode size={22} />
            </div>
            <h3 className="mt-4 text-[19px] font-extrabold text-ink max-sm:text-[17px]">
              {content.mobileMethod.title}
            </h3>
            <p className="mt-2 text-[14px] font-semibold leading-[1.7] text-body">
              {content.mobileMethod.desc}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-center">
            <Image
              src="/61wling/shanghai_nine_hospital/assets/wechat-qr.png"
              alt={content.mobileMethod.qrLabel}
              width={110}
              height={110}
              className="rounded-lg"
            />
            <p className="mt-2 text-center text-[11px] font-semibold leading-[1.5] text-muted">
              {content.mobileMethod.qrLabel}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
