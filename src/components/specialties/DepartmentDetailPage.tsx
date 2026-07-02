"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { homeContent, type Locale } from "@/content/home";
import type { DepartmentDetail, DoctorProfile } from "@/content/departmentDetails";
import { BlueRule, SiteFooter, SiteHeader } from "@/components/site/SiteChrome";

gsap.registerPlugin(ScrollTrigger);

type DepartmentDetailPageProps = {
  locale: Locale;
  detail: DepartmentDetail;
};

export function DepartmentDetailPage({ locale, detail }: DepartmentDetailPageProps) {
  const chrome = homeContent[locale];

  return (
    <div className="min-h-screen bg-white text-ink" lang={chrome.lang}>
      <SiteHeader
        content={chrome}
        locale={locale}
        alternateHref={`/${chrome.otherLocale}/specialties/${detail.id}`}
      />
      <main>
        <DepartmentHero detail={detail} />
        <IntroSection locale={locale} detail={detail} />
        <ExpertsSection locale={locale} detail={detail} />
      </main>
      <SiteFooter content={chrome} locale={locale} />
    </div>
  );
}

function DepartmentHero({ detail }: { detail: DepartmentDetail }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgRef.current && heroRef.current) {
        // 1. Scroll Parallax with Scrub/Inertia for Hero Image
        gsap.to(bgRef.current, {
          yPercent: 25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1, // Smooth inertia scrub
          },
        });
      }

      if (contentRef.current && heroRef.current) {
        // 2. Differential Inertia tracking for text content
        gsap.to(contentRef.current, {
          yPercent: -15,
          opacity: 0.8,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[379px] overflow-hidden bg-ink max-sm:h-[310px]">
      <div ref={bgRef} className="absolute inset-0 h-[125%] w-full -top-[12%]">
        <Image
          src={detail.heroImage}
          alt={detail.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/30 z-10" />
      <div
        ref={contentRef}
        className="relative z-20 mx-auto flex h-full max-w-[1220px] flex-col justify-center px-8 max-sm:px-6"
      >
        <div className="inline-flex w-fit rounded-full bg-medical-blue px-4 py-1.5 text-[13px] font-extrabold text-white shadow-subtle">
          {detail.label}
        </div>
        <h1 className="mt-5 text-[52px] font-extrabold leading-none text-white max-sm:text-[38px]">
          {detail.name}
        </h1>
        <div className="mt-5 flex flex-wrap gap-4">
          {detail.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/90 backdrop-blur-sm px-4 py-1.5 text-[12px] font-bold text-ink shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntroSection({ locale, detail }: { locale: Locale; detail: DepartmentDetail }) {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const buttonBgRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll Parallax with Scrub/Inertia for Intro Sections
      if (leftColRef.current && sectionRef.current) {
        gsap.to(leftColRef.current, {
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      if (rightColRef.current && sectionRef.current) {
        gsap.to(rightColRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4, // Faster inertia track for right column
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Hover Effect: Double-width Background Mask Slide-in & Arrow Slide-right
  const onMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -8,
      scale: 1.015,
      boxShadow: "0 22px 44px rgba(36, 145, 242, 0.48)",
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });

    // 1. Double-width Background Mask Slide-in (from xPercent: -100 to -50)
    if (buttonBgRef.current) {
      gsap.to(buttonBgRef.current, {
        xPercent: -50,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    // 2. Arrow Slide-right
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 8,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (shineRef.current) {
      gsap.fromTo(
        shineRef.current,
        { xPercent: -100 },
        { xPercent: 200, duration: 0.75, ease: "power2.inOut" }
      );
    }
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      scale: 1,
      boxShadow: "0 10px 24px rgba(36, 145, 242, 0.3)",
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });

    // 1. Double-width Background Mask Slide-out (back to xPercent: -100)
    if (buttonBgRef.current) {
      gsap.to(buttonBgRef.current, {
        xPercent: -100,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }

    // 2. Arrow Slide back to original position
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const onMouseDown = () => {
    gsap.to(cardRef.current, {
      scale: 0.98,
      y: -3,
      duration: 0.1,
      ease: "power2.out",
    });
  };

  const onMouseUp = () => {
    gsap.to(cardRef.current, {
      scale: 1.015,
      y: -8,
      duration: 0.2,
      ease: "power2.out",
    });
  };

  return (
    <section ref={sectionRef} className="bg-white px-8 pt-16 max-sm:px-6 max-sm:pt-10 overflow-hidden">
      <div className="mx-auto grid max-w-[1220px] grid-cols-[1fr_350px] gap-24 max-lg:grid-cols-1 max-lg:gap-10">
        <div ref={leftColRef} style={{ willChange: "transform" }}>
          <h2 className="text-[28px] font-extrabold text-ink">{detail.introTitle}</h2>
          <BlueRule className="mt-3" />
          <div className="mt-7 space-y-6 text-[17px] font-semibold leading-[1.9] text-body max-sm:text-[15px]">
            {detail.introParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        
        <div ref={rightColRef} style={{ willChange: "transform" }}>
          <Link
            href={`/${locale}/appointment`}
            prefetch={false}
            className="block outline-none max-lg:max-w-[420px]"
          >
            <div
              ref={cardRef}
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
              onMouseDown={onMouseDown}
              onMouseUp={onMouseUp}
              className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#2491f2] via-[#1b84e4] to-[#0d6ecc] p-8 text-white shadow-blue-button cursor-pointer min-h-[220px] transition-colors"
              style={{ willChange: "transform, box-shadow" }}
            >
              {/* Ambient Shine Sweep */}
              <span
                ref={shineRef}
                className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none -translate-x-full w-full h-full skew-x-12"
              />

              <div className="relative z-10 pr-6">
                <h3 className="text-[23px] font-extrabold leading-snug">{detail.cta.title}</h3>
                <p className="mt-3 text-[14px] font-bold text-white/90 leading-relaxed">
                  {detail.cta.subtitle}
                </p>
              </div>

              {/* Interactive Button Surface with Double-width Mask Slide-in & Arrow Slide-right */}
              <div className="relative z-10 mt-8 w-full">
                <div className="relative flex h-13 w-full items-center justify-between rounded-lg bg-white px-6 text-[15px] font-extrabold text-medical-blue overflow-hidden shadow-subtle">
                  {/* Double-width Background Mask (width: 200%, initially at xPercent: -100) */}
                  <span
                    ref={buttonBgRef}
                    className="absolute top-0 bottom-0 left-0 w-[200%] bg-[#eaf5ff] pointer-events-none"
                    style={{ transform: "translateX(-100%)", zIndex: 0 }}
                  />
                  <span className="relative z-10 flex w-full items-center justify-between pointer-events-none">
                    <span className="flex items-center gap-2.5">
                      <CalendarDays size={18} />
                      {detail.cta.button}
                    </span>
                    {/* Arrow Slide-right container */}
                    <span ref={arrowRef} className="inline-flex">
                      <ArrowRight size={18} />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ExpertsSection({ locale, detail }: { locale: Locale; detail: DepartmentDetail }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (sectionRef.current) {
        const cards = sectionRef.current.querySelectorAll(".doctor-card-item");
        gsap.fromTo(
          cards,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white px-8 pb-20 pt-14 max-sm:px-6">
      <div className="mx-auto max-w-[1220px]">
        <h2 className="border-l-[6px] border-medical-blue pl-4 text-[31px] font-extrabold leading-none text-ink">
          {detail.expertsTitle}
        </h2>
        <div className="mt-14 grid grid-cols-5 gap-8 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1">
          {detail.doctors.map((doctor, index) => (
            <DoctorCard
              key={`${doctor.name}-${index}`}
              locale={locale}
              doctor={doctor}
              linkLabel={detail.doctorLinkLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorCard({
  locale,
  doctor,
  linkLabel,
}: {
  locale: Locale;
  doctor: DoctorProfile;
  linkLabel: string;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLSpanElement>(null);

  const onMouseEnter = () => {
    gsap.to(cardRef.current, {
      y: -6,
      boxShadow: "0 14px 28px rgba(16, 24, 40, 0.12)",
      borderColor: "rgba(36, 145, 242, 0.4)",
      duration: 0.25,
      ease: "power2.out",
    });

    // Double-width Background Mask Slide-in for DoctorCard button
    if (maskRef.current) {
      gsap.to(maskRef.current, {
        xPercent: -50,
        duration: 0.25,
        ease: "power3.out",
      });
    }

    // Arrow Slide-right for DoctorCard button
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 5,
        duration: 0.25,
        ease: "power3.out",
      });
    }
  };

  const onMouseLeave = () => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 3px 10px rgba(16, 24, 40, 0.05)",
      borderColor: "#dfe6ef",
      duration: 0.25,
      ease: "power2.out",
    });

    if (maskRef.current) {
      gsap.to(maskRef.current, {
        xPercent: -100,
        duration: 0.25,
        ease: "power2.out",
      });
    }

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        x: 0,
        duration: 0.25,
        ease: "power2.out",
      });
    }
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="doctor-card-item flex min-h-[400px] flex-col items-center rounded-lg border border-line bg-white px-8 py-8 text-center shadow-[0_3px_10px_rgba(16,24,40,0.05)] transition-colors cursor-pointer"
    >
      <Image
        src={doctor.image}
        alt={doctor.name}
        width={122}
        height={122}
        className="h-[122px] w-[122px] rounded-full object-cover shadow-sm"
      />
      <h3 className="mt-7 text-[23px] font-extrabold text-ink">{doctor.name}</h3>
      <p className="mt-2 text-[14px] font-extrabold text-medical-blue">{doctor.title}</p>
      <div className="mt-4 h-px w-12 bg-line" />
      <p className="mt-6 min-h-[88px] text-[15px] font-semibold leading-[1.75] text-muted">
        {doctor.summary}
      </p>
      
      {/* Interactive Link Button with Double-width Mask Slide-in & Arrow Slide-right */}
      <Link
        href={`/${locale}/experts/${doctor.id}`}
        className="mt-auto relative inline-flex items-center gap-2 rounded-full border border-medical-blue/30 px-5 py-2 text-[13px] font-extrabold text-medical-blue overflow-hidden"
      >
        <span
          ref={maskRef}
          className="absolute top-0 bottom-0 left-0 w-[200%] bg-[#eaf5ff] pointer-events-none"
          style={{ transform: "translateX(-100%)", zIndex: 0 }}
        />
        <span className="relative z-10 flex items-center gap-2 pointer-events-none">
          {linkLabel}
          <span ref={arrowRef} className="inline-flex">
            <ChevronRight size={15} />
          </span>
        </span>
      </Link>
    </article>
  );
}

