import Image from "next/image";
import Link from "next/link";
import {
  Award,
  BookOpen,
  BriefcaseMedical,
  CalendarDays,
  ChevronRight,
  Clock,
  GraduationCap,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import type { DoctorDetail } from "@/content/doctors";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { GsapButton } from "@/components/motion/GsapHover";

type DoctorDetailPageProps = {
  locale: Locale;
  doctor: DoctorDetail;
};

export function DoctorDetailPage({ locale, doctor }: DoctorDetailPageProps) {
  const chrome = homeContent[locale];

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/experts/${doctor.id}`}
      />
      <main className="mt-[-64px]">
        <DoctorHero locale={locale} doctor={doctor} />
        <DoctorBody locale={locale} doctor={doctor} />
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function DoctorHero({ locale, doctor }: { locale: Locale; doctor: DoctorDetail }) {
  const appointmentHref = getAppointmentHref(locale, doctor);

  return (
    <section className="bg-[linear-gradient(180deg,#eaf5ff_0%,#ffffff_100%)]">
      <div className="mx-auto grid min-h-[390px] max-w-[1200px] grid-cols-[260px_1fr] items-center gap-[70px] px-8 pb-12 pt-28 max-md:grid-cols-1 max-md:gap-8 max-sm:px-6 max-sm:pt-24">
        <Image
          src={doctor.avatar}
          alt={doctor.name}
          width={260}
          height={260}
          priority
          className="h-[260px] w-[260px] rounded-full object-cover shadow-card max-md:mx-auto"
        />
        <div className="max-md:text-center">
          <h1 className="text-[42px] font-extrabold leading-tight text-ink max-sm:text-[34px]">
            {doctor.name}
          </h1>
          <p className="mt-4 text-[22px] font-extrabold text-medical-blue">
            {doctor.title}
          </p>
          <p className="mt-6 inline-flex items-center gap-3 text-[17px] font-semibold text-body">
            <Stethoscope size={19} />
            {doctor.department}
          </p>
          <div>
            <GsapButton variant="primary" className="mt-12">
              <Link
                href={appointmentHref}
                prefetch={false}
                className="inline-flex h-12 min-w-[180px] items-center justify-center rounded-md bg-medical-blue px-8 text-[17px] font-extrabold text-white shadow-blue-button"
              >
                {doctor.cta}
              </Link>
            </GsapButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function DoctorBody({ locale, doctor }: { locale: Locale; doctor: DoctorDetail }) {
  return (
    <section className="bg-white px-8 py-12 max-sm:px-6">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_370px] gap-12 max-lg:grid-cols-1">
        <div className="space-y-12">
          <InfoSection
            icon={BriefcaseMedical}
            title={doctor.sections.specialty.title}
          >
            <p className="text-[17px] font-semibold leading-[1.85] text-body">
              {doctor.sections.specialty.body}
            </p>
          </InfoSection>

          <InfoSection icon={Award} title={doctor.sections.associations.title}>
            <ul className="space-y-5">
              {doctor.sections.associations.items.map((item) => (
                <li
                  key={item}
                  className="flex gap-4 text-[16px] font-semibold leading-relaxed text-body"
                >
                  <ChevronRight size={18} className="mt-1 shrink-0 text-medical-blue" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </InfoSection>

          <InfoSection icon={GraduationCap} title={doctor.sections.education.title}>
            <div className="space-y-10">
              {doctor.sections.education.items.map((item) => (
                <div
                  key={item.period}
                  className="grid grid-cols-[145px_28px_1fr] items-start gap-4 max-sm:grid-cols-[1fr] max-sm:gap-2"
                >
                  <div className="text-[17px] font-extrabold text-medical-blue">
                    {item.period}
                  </div>
                  <div className="relative flex justify-center pt-1 max-sm:hidden">
                    <span className="h-3 w-3 rounded-full bg-medical-blue" />
                  </div>
                  <div className="text-[17px] font-extrabold leading-relaxed text-ink">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </InfoSection>

          <InfoSection icon={BookOpen} title={doctor.sections.publications.title}>
            <div className="space-y-4">
              {doctor.sections.publications.items.map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-line bg-[#fbfcfe] px-6 py-5 text-[16px] font-bold italic leading-relaxed text-muted"
                >
                  {item}
                </div>
              ))}
            </div>
          </InfoSection>
        </div>

        <div className="space-y-6">
          <ScheduleCard locale={locale} doctor={doctor} />
        </div>
      </div>
    </section>
  );
}

function InfoSection({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof BriefcaseMedical;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center gap-4 border-b border-line pb-4">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-soft-blue text-medical-blue">
          <Icon size={22} strokeWidth={2.1} />
        </span>
        <h2 className="text-[26px] font-extrabold text-ink">{title}</h2>
      </div>
      <div className="mt-7">{children}</div>
    </section>
  );
}

function ScheduleCard({ locale, doctor }: { locale: Locale; doctor: DoctorDetail }) {
  const appointmentHref = getAppointmentHref(locale, doctor);

  return (
    <aside className="h-fit rounded-lg bg-white shadow-news max-lg:max-w-[420px]">
      <div className="rounded-t-lg bg-medical-blue px-7 py-7 text-white">
        <h2 className="flex items-center gap-3 text-[22px] font-extrabold">
          <CalendarDays size={24} />
          {doctor.schedule.title}
        </h2>
      </div>
      <div className="px-7 py-6">
        {doctor.schedule.items.map((item, index) => (
          <div key={item.time} className="border-b border-line py-5 first:pt-0">
            <div className="flex items-center justify-between gap-4">
              <div className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[16px] font-extrabold text-ink">
                <Clock size={17} className="text-medical-blue" />
                {item.time}
              </div>
              <span className="whitespace-nowrap rounded-full bg-[#f3f5f8] px-3 py-1 text-[11px] font-extrabold text-body">
                {item.clinic}
              </span>
            </div>
            <div className="mt-4 flex items-center gap-3 text-[14px] font-semibold text-muted">
              <MapPin size={17} className="text-[#f36b6b]" />
              {item.location}
            </div>
            {index === doctor.schedule.items.length - 1 ? null : null}
          </div>
        ))}
        <GsapButton variant="primary" className="mt-8 block">
          <Link
            href={appointmentHref}
            prefetch={false}
            className="flex h-12 items-center justify-center rounded-md bg-medical-blue px-5 text-[17px] font-extrabold text-white shadow-blue-button"
          >
            {doctor.schedule.button}
          </Link>
        </GsapButton>
      </div>
    </aside>
  );
}

function getAppointmentHref(locale: Locale, doctor: DoctorDetail) {
  const primaryDepartment = doctor.department.split("·")[0]?.trim() || doctor.department;
  const params = new URLSearchParams({
    doctor: doctor.name,
    department: primaryDepartment,
  });

  return `/${locale}/appointment/online?${params.toString()}`;
}
