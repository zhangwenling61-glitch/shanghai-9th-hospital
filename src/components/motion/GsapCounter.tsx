"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type GsapCounterProps = {
  value: string;
  duration?: number;
};

export function GsapCounter({ value, duration = 1.2 }: GsapCounterProps) {
  const [displayValue, setDisplayValue] = useState("0");
  const [isMounted, setIsMounted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const numMatch = value.match(/^(\d+)(.*)$/);
    if (!numMatch) {
      return;
    }

    const animFrame = requestAnimationFrame(() => {
      setIsMounted(true);
    });

    const targetNum = parseInt(numMatch[1], 10);
    const suffix = numMatch[2] || "";
    const counterObj = { val: 0 };

    const triggerEl = elementRef.current?.closest(".scroll-reveal") || elementRef.current;

    const anim = gsap.to(counterObj, {
      val: targetNum,
      duration: duration,
      delay: 0.2, // 0.2s delay to wait for the parent section's fade-in to become visible
      ease: "power2.out",
      scrollTrigger: {
        trigger: triggerEl,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        // Render formatted number with suffix
        setDisplayValue(Math.round(counterObj.val) + suffix);
      },
    });

    return () => {
      cancelAnimationFrame(animFrame);
      anim.kill();
    };
  }, [value, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {isMounted ? displayValue : value}
    </span>
  );
}
