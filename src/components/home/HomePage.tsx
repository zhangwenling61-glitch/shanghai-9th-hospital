"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CalendarDays, Volume2, VolumeX, Search } from "lucide-react";
import { homeContent, type HomeContent, type Locale } from "@/content/home";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { AdvantageCard } from "@/components/home/AdvantageCard";
import { GsapButton, GsapText } from "@/components/motion/GsapHover";
import { GsapCounter } from "@/components/motion/GsapCounter";

type HomePageProps = {
  locale: Locale;
};

export function HomePage({ locale }: HomePageProps) {
  const content = homeContent[locale];

  return (
    <div className="min-h-screen bg-white text-ink" lang={content.lang}>
      <SiteHeader content={content} locale={locale} />
      <main>
        <Hero content={content} locale={locale} />
        <CoreAdvantages content={content} locale={locale} />
        <SpecialtyFeature content={content} />
        <SymptomSearch content={content} locale={locale} />
        <LatestNews content={content} locale={locale} />
        <GlobalResources content={content} locale={locale} />
      </main>
      <SiteFooter content={content} locale={locale} />
    </div>
  );
}

function Hero({ content, locale }: { content: HomeContent; locale: Locale }) {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn("Autoplay failed or was prevented:", err);
      });
    }
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-[1fr_480px] items-center gap-12 pb-16 pt-[72px] max-xl:grid-cols-[1.3fr_1fr] max-xl:px-8 max-lg:grid-cols-1 max-lg:px-6 max-lg:pt-8">
        <div className="reveal-item relative aspect-video w-full overflow-hidden rounded-xl bg-soft-blue shadow-subtle">
          <video
            ref={videoRef}
            src="/61wling/shanghai_nine_hospital/assets/index_video.mp4?v=1"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Floating glassmorphic sound control button */}
          <button
            onClick={toggleMute}
            className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md transition-all hover:bg-black/60 hover:scale-105 active:scale-95"
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? (
              <VolumeX size={18} className="text-white/90" />
            ) : (
              <Volume2 size={18} className="text-white" />
            )}
          </button>
        </div>

        <div className="max-w-[480px] max-lg:max-w-none">
          <h1 className="reveal-item text-[30px] font-extrabold leading-[1.4] tracking-normal text-ink max-sm:text-[28px]">
            {content.hero.title}
            <span className="block text-medical-blue">{content.hero.highlight}</span>
          </h1>
          <p className="reveal-item mt-5 text-[16px] font-medium leading-[1.85] text-body">
            {content.hero.body}
          </p>
          <GsapButton variant="primary" className="reveal-item">
            <Link
              href={`/${locale}/appointment`}
              prefetch={false}
              className="mt-6 inline-flex h-14 min-w-[255px] items-center justify-center rounded-md bg-medical-blue px-9 text-[16px] font-bold text-white shadow-blue-button max-sm:min-w-0 max-sm:w-full"
            >
              {content.hero.cta}
            </Link>
          </GsapButton>
        </div>
      </div>
    </section>
  );
}

function CoreAdvantages({ content, locale }: { content: HomeContent; locale: Locale }) {
  return (
    <section className="scroll-reveal bg-white pb-7 pt-8">
      <SectionTitle title={content.advantages.title} subtitle={content.advantages.subtitle} />
      <div className="mx-auto mt-7 grid max-w-[1180px] grid-cols-4 gap-8 px-8 max-lg:grid-cols-2 max-sm:grid-cols-1 max-sm:px-6">
        {content.advantages.items.map((item) => (
          <AdvantageCard
            key={item.title}
            iconName={item.icon}
            title={item.title}
            description={item.description}
            href={`/${locale}${item.href}`}
          />
        ))}
      </div>
    </section>
  );
}

function SpecialtyFeature({ content }: { content: HomeContent }) {
  return (
    <section className="scroll-reveal mt-0 bg-section py-14">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[520px_1fr] items-center gap-[100px] px-8 max-lg:grid-cols-1 max-lg:gap-10 max-sm:px-6">
        <div className="relative aspect-video w-full max-w-[520px] overflow-hidden rounded-xl max-lg:mx-auto reveal-stagger-item">
          <Image
            src="/61wling/shanghai_nine_hospital/assets/treatment-room.png"
            alt="Dental treatment room"
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover parallax-img"
          />
        </div>
        <div>
          <h2 className="text-[30px] font-extrabold leading-[1.4] text-ink max-sm:text-[26px]">
            {content.specialty.title}
            <span className="block text-medical-blue">{content.specialty.highlight}</span>
          </h2>
          <BlueRule className="mt-8" />
          <p className="mt-7 max-w-[555px] text-[16px] font-medium leading-[1.85] text-body reveal-stagger-item">
            {content.specialty.body}
          </p>
          <div className="mt-7 flex gap-16 max-sm:gap-10 reveal-stagger-item">
            {content.specialty.stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-[32px] font-extrabold leading-none text-medical-blue">
                  <GsapCounter value={stat.value} />
                </div>
                <div className="mt-2 text-[13px] font-medium text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LatestNews({ content, locale }: { content: HomeContent; locale: Locale }) {
  const latestItem = content.news.items[0];
  const truncateLength = locale === "zh" ? 100 : 180;
  const truncatedDesc = latestItem
    ? latestItem.content.slice(0, truncateLength) + (latestItem.content.length > truncateLength ? "..." : "")
    : "";

  if (!latestItem) return null;

  return (
    <section className="scroll-reveal border-t border-line bg-white py-20 max-sm:py-12">
      <div className="mx-auto max-w-[1160px] px-8 max-sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-[32px] font-extrabold text-ink">{content.news.title}</h2>
          <BlueRule />
        </div>
        <div className="mt-8 grid grid-cols-[520px_1fr] gap-[100px] max-lg:grid-cols-1 max-lg:gap-10">
          <Link
            href={`/${locale}${latestItem.link}`}
            prefetch={false}
            className="relative block aspect-video w-full max-w-[520px] overflow-hidden rounded-2xl shadow-news max-lg:mx-auto group cursor-pointer reveal-stagger-item"
          >
            <Image
              src={latestItem.image}
              alt={latestItem.title}
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 parallax-img"
            />
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
            
            {/* Content overlay */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-7 text-white">
              <div className="flex justify-between items-start">
                <span className="rounded bg-medical-blue px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-white shadow-sm">
                  {locale === "zh" ? "最新动态" : "LATEST NEWS"}
                </span>
              </div>
              
              <div>
                <h3 className="text-[19px] font-extrabold leading-snug tracking-wide text-white">
                  {latestItem.title}
                </h3>
                <p className="mt-3 text-[13px] font-medium leading-[1.6] text-white/75 line-clamp-1">
                  {truncatedDesc}
                </p>
                <div className="mt-5">
                  <GsapButton variant="primary">
                    <span className="inline-flex h-10 items-center justify-center rounded-md bg-medical-blue px-5 text-[14px] font-extrabold text-white shadow-blue-button">
                      {content.news.ctaText}
                      <ArrowRight size={15} className="ml-1.5" />
                    </span>
                  </GsapButton>
                </div>
              </div>
            </div>
          </Link>
          <div className="pt-2">
            {content.news.items.slice(0, 3).map((item) => (
              <Link
                key={item.title}
                href={`/${locale}${item.link}`}
                prefetch={false}
                className="group block border-b border-line py-8 first:pt-0 reveal-stagger-item"
              >
                <article>
                  <div className="flex items-center gap-2 text-[12px] font-semibold text-placeholder transition-colors duration-300 group-hover:text-muted">
                    <CalendarDays size={13} />
                    {item.date}
                  </div>
                  <h3 className="mt-3 text-[16px] font-extrabold leading-snug text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:text-medical-blue">
                    {item.title}
                  </h3>
                </article>
              </Link>
            ))}
             <Link
                href={`/${locale}/health-info`}
                prefetch={false}
                className="mt-9 inline-flex text-[15px] font-extrabold text-medical-blue reveal-stagger-item"
             >
              <GsapText className="items-center gap-2">
                {content.news.more}
                <ArrowRight size={17} />
              </GsapText>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function GlobalResources({ content, locale }: { content: HomeContent; locale: Locale }) {
  return (
    <section className="scroll-reveal bg-section py-24 max-sm:py-14">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[1fr_520px] items-center gap-20 px-8 max-lg:grid-cols-1 max-sm:px-6">
        <div>
          <h2 className="max-w-[700px] text-[37px] font-extrabold leading-[1.16] text-ink max-sm:text-[30px]">
            {content.resources.title}
          </h2>
          <BlueRule className="mt-7" />
           <div className="mt-12 space-y-6">
             {content.resources.items.map((item) => (
               <div key={item.title} className="grid grid-cols-[20px_1fr] gap-5 reveal-stagger-item">
                 <span className="mt-1.5 flex h-[16px] w-[16px] items-center justify-center rounded-full bg-soft-blue">
                   <span className="h-[7px] w-[7px] rounded-full bg-medical-blue" />
                 </span>
                 <div>
                   <h3 className="text-[17px] font-extrabold text-ink">{item.title}</h3>
                   <p className="mt-2 max-w-[735px] text-[15px] font-medium leading-[1.7] text-muted">
                     {item.description}
                   </p>
                 </div>
               </div>
             ))}
           </div>
           <GsapButton variant="primary" className="mt-8 reveal-stagger-item">
             <Link
               href={`/${locale}/about`}
               prefetch={false}
               className="inline-flex h-12 items-center gap-2 rounded-md bg-medical-blue px-6 text-[15px] font-extrabold text-white shadow-blue-button"
             >
               {content.resources.cta}
               <ArrowRight size={17} />
             </Link>
           </GsapButton>
         </div>
         <div className="relative aspect-video w-full max-w-[520px] overflow-hidden rounded-2xl shadow-news max-lg:mx-auto reveal-stagger-item">
          <Image
            src={content.resources.image}
            alt={content.resources.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover parallax-img"
          />
        </div>
      </div>
    </section>
  );
}


function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="px-6 text-center">
      <h2 className="text-[30px] font-extrabold text-ink">{title}</h2>
      <BlueRule className="mx-auto mt-3" />
      <p className="mx-auto mt-5 max-w-[720px] text-[14px] font-medium leading-relaxed text-muted">
        {subtitle}
      </p>
    </div>
  );
}

function SymptomSearch({ content, locale }: { content: HomeContent; locale: Locale }) {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/${locale}/disease-search?q=${encodeURIComponent(searchValue.trim())}`);
    } else {
      router.push(`/${locale}/disease-search`);
    }
  };

  const handleLetterClick = (letter: string) => {
    router.push(`/${locale}/disease-search?letter=${letter}`);
  };

  return (
    <section className="scroll-reveal bg-white px-8 py-12 max-sm:px-5">
      <h2 className="text-center text-[28px] font-extrabold text-ink">
        {content.symptom.title}
      </h2>
      <form onSubmit={handleSearchSubmit} className="mx-auto mt-6 flex max-w-[800px] gap-4 max-sm:flex-col">
        <label className="flex h-14 flex-1 items-center gap-3 rounded-md border border-line bg-white px-5 text-[13px] font-medium text-placeholder">
          <Search size={18} />
          <input
            aria-label={content.symptom.title}
            placeholder={content.symptom.placeholder}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full bg-transparent outline-none placeholder:text-placeholder"
          />
        </label>
        <GsapButton variant="primary" className="max-sm:w-full">
          <button type="submit" className="h-14 rounded-md bg-medical-blue px-8 text-[14px] font-bold text-white shadow-blue-button max-sm:w-full">
            {content.symptom.search}
          </button>
        </GsapButton>
      </form>
      <div className="mx-auto mt-8 max-w-[1200px] rounded-xl border border-soft-blue/75 bg-soft-blue/35 px-8 py-8 max-sm:px-4">
        <div className="text-center text-[13px] font-extrabold tracking-wider text-ink/80">
          {content.symptom.filterTitle}
        </div>
        <div className="mx-auto mt-6 flex max-w-[1010px] flex-wrap justify-center gap-4">
          {content.symptom.letters.map((letter) => (
            <GsapButton key={letter} variant="soft">
              <button
                onClick={() => handleLetterClick(letter)}
                className="h-10 w-10 rounded border border-line bg-white text-[13px] font-semibold text-body cursor-pointer"
              >
                {letter}
              </button>
            </GsapButton>
          ))}
        </div>
      </div>
    </section>
  );
}
