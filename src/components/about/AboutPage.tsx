"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Volume2, VolumeX } from "lucide-react";
import { homeContent, type Locale } from "@/content/home";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

type AboutPageProps = {
  locale: Locale;
};

const aboutContent = {
  zh: {
    bannerTitle: "上海第九人民医院国际医疗部介绍",
    bannerSubtitle: "满足患者高端医疗的需求，提供规范、便捷、舒适的国际医疗服务",
    sectionTitle: "关于国际医疗部",
    paragraphs: [
      "上海交通大学医学院附属第九人民医院成立于1920年，是一所以整复外科、口腔科、耳鼻咽喉头颈外科、眼科为特色的具有全球影响力的高质量公立医疗。医院有中国工程院院士5名。2024年1月10日，上海九院国际医疗部（特需诊疗部）在浦东园区成立。目前国际医疗部（特需诊疗部）有温馨、舒适、宽敞的候诊区，有整洁、专业的就诊诊室，有143张椅位，30间手术室，开设20个专业，有216位专家坐诊，年门诊量达27.3万人次，手术量达29,734台/年。",
      "国际医疗部（特需诊疗部）旨在以“高精尖”的设备作为支持，以高水准服务 and 高水平诊疗技术为特征；与国际精准、前沿的诊疗手段相接轨，以满足患者高端医疗的需求，打造国内一流国际医疗中心。",
      "目前国际医疗部（特需诊疗部）融合了口腔、整形、五官科、眼科等多个优势学科，建设成为一个平台型科室，以“美与口腔医疗的目的地”为口号，提供集预约、高效咨询、轻松支付、热情服务的一站式服务体系和多元化、高端化的医疗服务。"
    ]
  },
  en: {
    bannerTitle: "Introduction to Shanghai Ninth People's Hospital International Medical Center",
    bannerSubtitle: "Meeting the needs of premium healthcare, providing standardized, convenient, and comfortable international medical services",
    sectionTitle: "About International Medical Department",
    paragraphs: [
      "Shanghai Ninth People's Hospital, affiliated with Shanghai Jiao Tong University School of Medicine, was founded in 1920. It is a highly influential public hospital globally, featuring specialties in plastic surgery, stomatology, otorhinolaryngology-head and neck surgery, and ophthalmology. The hospital has 5 academicians of the Chinese Academy of Engineering. On January 10, 2024, the International Medical Department (Special Clinical Department) of Shanghai Ninth People's Hospital was established in the Pudong Campus. Currently, the International Medical Department features warm, comfortable, and spacious waiting areas, clean and professional consultation rooms, 143 dental chairs, 30 operating rooms, 20 specialties, and 216 experts on duty, with an annual outpatient volume of 273,000 visits and annual surgeries reaching 29,734 cases.",
      "The International Medical Department (Special Clinical Department) aims to be supported by state-of-the-art facilities, characterized by high-standard services and high-level medical technologies, aligning with international precise and cutting-edge medical approaches, meeting the needs of premium healthcare, and building a top-tier international medical center.",
      "Currently, the International Medical Department (Special Clinical Department) integrates multiple advantageous disciplines such as stomatology, plastic surgery, ENT, and ophthalmology, building a platform department. With the slogan 'Destination for Beauty and Dental Care', it provides a one-stop service system integrating appointment, efficient consultation, convenient payment, and warm services, offering diversified and premium clinical services."
    ]
  }
};

export function AboutPage({ locale }: AboutPageProps) {
  const chrome = homeContent[locale];
  const t = aboutContent[locale];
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
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/about`}
        isDarkBanner={true}
      />

      <main className="animate-fade-in bg-white mt-[-64px]">
        {/* Full-width Video Hero Banner */}
        <section className="relative w-full aspect-video bg-black overflow-hidden">
          <video
            ref={videoRef}
            src="/61wling/shanghai_nine_hospital/assets/index_video.mp4?v=1"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover opacity-85"
          />
          {/* Dark gradient mask for enhanced text contrast at the bottom-left */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20 z-10 pointer-events-none" />

          {/* Bottom-left Wording Overlays */}
          <div className="absolute bottom-12 left-16 z-20 text-left text-white max-w-[800px] max-lg:left-8 max-sm:left-6 max-sm:bottom-8 px-4">
            <h1 className="reveal-item text-[42px] font-extrabold leading-tight text-white max-lg:text-[34px] max-sm:text-[22px] tracking-wide drop-shadow-md">
              {t.bannerTitle}
            </h1>
            <p className="reveal-item mt-4 max-w-[700px] text-[17px] font-medium leading-[1.7] text-white/95 max-sm:text-[14px] drop-shadow-sm">
              {t.bannerSubtitle}
            </p>
          </div>

          {/* Floating Sound Control Button */}
          <button
            onClick={toggleMute}
            className="absolute bottom-6 right-6 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all hover:bg-black/60 hover:scale-105 active:scale-95 ring-2 ring-white/5"
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? (
              <VolumeX size={18} className="text-white/90" />
            ) : (
              <Volume2 size={18} className="text-white" />
            )}
          </button>
        </section>

        {/* Text Introduction Section */}
        <section className="mx-auto max-w-[840px] px-8 py-24 max-lg:py-16 max-sm:px-6 max-sm:py-12">
          {/* Centered Section Header */}
          <div className="text-center mb-16 max-sm:mb-10">
            <h2 className="text-[28px] font-extrabold text-[#2491f2] max-sm:text-[24px]">
              {t.sectionTitle}
            </h2>
            <div className="mx-auto mt-4 h-1 w-10 rounded bg-[#2491f2]" />
          </div>

          {/* Simple Paragraphs */}
          <div className="space-y-8 text-[16px] font-medium leading-[1.9] text-body text-justify max-sm:text-[15px]">
            {t.paragraphs.map((p, idx) => (
              <p key={idx} className="indent-8 max-sm:indent-0">
                {p}
              </p>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}
