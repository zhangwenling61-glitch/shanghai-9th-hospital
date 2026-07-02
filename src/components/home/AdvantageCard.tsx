"use client";

import { useRef, useCallback } from "react";
import gsap from "gsap";
import Link from "next/link";
import { Stethoscope, ShieldCheck, Languages, CreditCard } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* Icon name → component mapping (avoids passing functions across the RSC boundary) */
const iconMap: Record<string, LucideIcon> = {
  Stethoscope,
  ShieldCheck,
  Languages,
  CreditCard,
};

type AdvantageCardProps = {
  iconName: string;
  title: string;
  description: string;
  href: string;
};

export function AdvantageCard({ iconName, title, description, href }: AdvantageCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  const Icon = iconMap[iconName] || Stethoscope;

  /* ── Card-Level Hover ── */
  const onCardEnter = useCallback(() => {
    gsap.to(cardRef.current, {
      y: -8,
      boxShadow: "0 16px 40px rgba(36, 145, 242, 0.12)",
      borderColor: "rgba(36, 145, 242, 0.25)",
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
    gsap.to(iconRef.current, {
      scale: 1.15,
      backgroundColor: "#2491f2",
      color: "#ffffff",
      duration: 0.35,
      ease: "back.out(1.7)",
      overwrite: "auto",
    });
    gsap.to(descRef.current, {
      color: "#596371",
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  }, []);

  const onCardLeave = useCallback(() => {
    gsap.to(cardRef.current, {
      y: 0,
      boxShadow: "0 6px 18px rgba(16, 24, 40, 0.035)",
      borderColor: "#dfe6ef",
      duration: 0.45,
      ease: "power2.inOut",
      overwrite: "auto",
    });
    gsap.to(iconRef.current, {
      scale: 1,
      backgroundColor: "#eaf5ff",
      color: "#2491f2",
      duration: 0.35,
      ease: "power2.inOut",
      overwrite: "auto",
    });
    gsap.to(titleRef.current, {
      color: "#20242a",
      letterSpacing: "0px",
      duration: 0.25,
      ease: "power1.inOut",
      overwrite: "auto",
    });
    gsap.to(descRef.current, {
      color: "#7a8493",
      duration: 0.3,
      ease: "power2.inOut",
      overwrite: "auto",
    });
  }, []);

  /* ── Text-Level Hover (title) ── */
  const onTitleEnter = useCallback(() => {
    gsap.to(titleRef.current, {
      color: "#2491f2",
      letterSpacing: "0.3px",
      duration: 0.25,
      ease: "power1.out",
      overwrite: "auto",
    });
  }, []);

  const onTitleLeave = useCallback(() => {
    gsap.to(titleRef.current, {
      color: "#20242a",
      letterSpacing: "0px",
      duration: 0.25,
      ease: "power1.inOut",
      overwrite: "auto",
    });
  }, []);

  /* ── Text-Level Hover (description) ── */
  const onDescEnter = useCallback(() => {
    gsap.to(descRef.current, {
      color: "#20242a",
      duration: 0.2,
      ease: "power1.out",
      overwrite: "auto",
    });
  }, []);

  const onDescLeave = useCallback(() => {
    gsap.to(descRef.current, {
      color: "#7a8493",
      duration: 0.25,
      ease: "power1.inOut",
      overwrite: "auto",
    });
  }, []);

  return (
    <Link
      href={href}
      ref={cardRef}
      onMouseEnter={onCardEnter}
      onMouseLeave={onCardLeave}
      className="flex min-h-[238px] cursor-pointer flex-col items-center justify-center rounded-xl border border-line bg-white px-8 text-center no-underline reveal-stagger-item"
      style={{ willChange: "transform, box-shadow" }}
    >
      <div
        ref={iconRef}
        className="flex h-[62px] w-[62px] items-center justify-center rounded-full bg-soft-blue text-medical-blue"
        style={{ willChange: "transform, background-color, color" }}
      >
        <Icon size={30} strokeWidth={2.2} />
      </div>
      <h3
        ref={titleRef}
        onMouseEnter={onTitleEnter}
        onMouseLeave={onTitleLeave}
        className="mt-7 text-[17px] font-extrabold text-ink"
        style={{ willChange: "color" }}
      >
        {title}
      </h3>
      <p
        ref={descRef}
        onMouseEnter={onDescEnter}
        onMouseLeave={onDescLeave}
        className="mt-4 text-[13px] font-medium leading-[1.55] text-muted"
        style={{ willChange: "color" }}
      >
        {description}
      </p>
    </Link>
  );
}
