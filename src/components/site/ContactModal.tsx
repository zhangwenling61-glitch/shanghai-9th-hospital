"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { X, Phone, Clock, Mail, MapPin, Info } from "lucide-react";
import type { HomeContent } from "@/content/home";

type ContactModalProps = {
  content: HomeContent;
  isOpen: boolean;
  onClose: () => void;
};

export function ContactModal({ content, isOpen, onClose }: ContactModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // GSAP entrance / exit animation
  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    if (isOpen) {
      // Prevent body scroll — compensate scrollbar width to avoid layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;

      gsap.set(overlayRef.current, { display: "flex" });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: 0.25,
        ease: "power2.out",
      });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 30, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: "back.out(1.4)",
          delay: 0.05,
        }
      );

      // Stagger the info items
      const items = panelRef.current.querySelectorAll(".contact-item");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.35,
            ease: "power3.out",
            stagger: 0.06,
            delay: 0.15,
          }
        );
      }
    } else {
      // Restore body scroll
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";

      gsap.to(panelRef.current, {
        opacity: 0,
        y: 16,
        scale: 0.97,
        duration: 0.2,
        ease: "power2.in",
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        delay: 0.05,
        onComplete: () => {
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { display: "none" });
          }
        },
      });
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  // Close on overlay click (not panel)
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === overlayRef.current) onClose();
    },
    [onClose]
  );

  const cm = content.contactModal;

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      className="fixed inset-0 z-[100] hidden items-center justify-center bg-black/40 backdrop-blur-sm px-6"
      style={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={cm.title}
    >
      <div
        ref={panelRef}
        className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-line bg-white shadow-card"
      >
        {/* Header with soft blue background */}
        <div className="flex items-center gap-3 bg-soft-blue px-7 py-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-medical-blue text-white">
            <Info size={16} strokeWidth={2.5} />
          </div>
          <h2 className="text-[18px] font-extrabold text-ink">{cm.title}</h2>
          <button
            onClick={onClose}
            className="ml-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue/20"
            aria-label="Close"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Contact info list */}
        <div className="space-y-0 divide-y divide-line px-7">
          {/* Phone */}
          <div className="contact-item flex items-start gap-4 py-5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-blue text-medical-blue">
              <Phone size={17} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-muted">{cm.phone.label}</div>
              <a
                href={`tel:${cm.phone.value.replace(/[^+\d]/g, "")}`}
                className="mt-1 block text-[16px] font-extrabold text-medical-blue transition-colors hover:text-blue-dark"
              >
                {cm.phone.value}
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="contact-item flex items-start gap-4 py-5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-blue text-medical-blue">
              <Clock size={17} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-muted">{cm.hours.label}</div>
              <div className="mt-1 text-[15px] font-extrabold text-ink">{cm.hours.value}</div>
              <div className="mt-0.5 text-[12px] font-medium text-muted">{cm.hours.note}</div>
            </div>
          </div>

          {/* Email */}
          <div className="contact-item flex items-start gap-4 py-5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-blue text-medical-blue">
              <Mail size={17} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-muted">{cm.email.label}</div>
              <a
                href={`mailto:${cm.email.value}`}
                className="mt-1 block text-[15px] font-extrabold text-medical-blue transition-colors hover:text-blue-dark"
              >
                {cm.email.value}
              </a>
            </div>
          </div>

          {/* Address */}
          <div className="contact-item flex items-start gap-4 py-5">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft-blue text-medical-blue">
              <MapPin size={17} strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-muted">{cm.address.label}</div>
              <div className="mt-1 text-[15px] font-extrabold text-ink">{cm.address.value}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
