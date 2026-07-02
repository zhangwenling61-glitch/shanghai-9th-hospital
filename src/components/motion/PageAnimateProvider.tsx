"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type PageAnimateProviderProps = {
  children: React.ReactNode;
};

function collectIntroItems(root: HTMLElement) {
  const selectors = [
    "header",
    "main > section",
    "main > article",
    "main > div",
    "main [data-page-intro]",
  ].join(",");
  const viewportLimit = window.innerHeight * 1.15;

  return Array.from(root.querySelectorAll<HTMLElement>(selectors))
    .filter((element) => {
      if (element.closest("[data-no-page-intro]")) return false;

      const rect = element.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0 && rect.top < viewportLimit;
    })
    .sort((a, b) => {
      const rectA = a.getBoundingClientRect();
      const rectB = b.getBoundingClientRect();

      return rectA.top === rectB.top ? rectA.left - rectB.left : rectA.top - rectB.top;
    });
}

export function PageAnimateProvider({ children }: PageAnimateProviderProps) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const resetScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Immediate reset
    resetScroll();

    // Double requestAnimationFrame to override Next.js asynchronous router scroll restoration
    let raf1: number;
    let raf2: number;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        resetScroll();
      });
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scoped GSAP Context for global page animations
    const ctx = gsap.context(() => {
      if (prefersReducedMotion || !wrapperRef.current) {
        return;
      }

      // 1. Global first-paint entrance, ordered by each block's vertical position.
      const introItems = collectIntroItems(wrapperRef.current);
      if (introItems.length > 0) {
        gsap.fromTo(
          introItems,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: {
              amount: Math.min(0.42, introItems.length * 0.08),
              from: "start",
            },
            clearProps: "opacity,visibility,transform",
          }
        );
      }

      // 2. Above-the-fold elements staggered fade-in & slide-up
      const revealItems = document.querySelectorAll(".reveal-item");
      if (revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            clearProps: "opacity,transform",
          }
        );
      }

      // 3. Scroll Reveal sections
      const scrollSections = document.querySelectorAll(".scroll-reveal");
      scrollSections.forEach((section) => {
        const title = section.querySelector("h2, .section-header");
        const items = section.querySelectorAll(".reveal-stagger-item");
        const otherContent = section.querySelectorAll(".reveal-other");

        if (!title && items.length === 0 && otherContent.length === 0) {
          gsap.fromTo(
            section,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 88%",
                toggleActions: "play none none none",
              },
              clearProps: "opacity,transform",
            }
          );
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });

        if (title) {
          tl.fromTo(
            title,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out",
            }
          );
        }

        if (items.length > 0) {
          tl.fromTo(
            items,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.08,
            },
            title ? "-=0.35" : "0"
          );
        }

        if (otherContent.length > 0) {
          tl.fromTo(
            otherContent,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
              stagger: 0.1,
            },
            title ? "-=0.3" : "0"
          );
        }
      });

      // 4. Parallax Images
      const parallaxImages = document.querySelectorAll(".parallax-img");
      parallaxImages.forEach((img) => {
        gsap.set(img, { scale: 1.15 });

        gsap.fromTo(
          img,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      });
    }, wrapperRef);

    // Refresh ScrollTrigger after a short delay to account for images & fonts loading
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      ctx.revert(); // Scoped cleanup without killing other component triggers
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [pathname]);

  return <div ref={wrapperRef}>{children}</div>;
}
