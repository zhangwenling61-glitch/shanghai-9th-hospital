"use client";

import React, { useCallback, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type ButtonVariant = "primary" | "outline" | "ghost" | "soft";

type GsapButtonProps = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

type ButtonSurfaceProps = {
  className?: string;
  children?: ReactNode;
  ref?: React.Ref<HTMLElement>;
};

const buttonMotion = {
  primary: {
    shadow: "0 12px 24px rgba(36, 145, 242, 0.28)",
    borderColor: "#1075d9",
    backgroundColor: "#2491f2",
    color: "#ffffff",
  },
  outline: {
    shadow: "0 8px 20px rgba(36, 145, 242, 0.14)",
    borderColor: "#1075d9",
    backgroundColor: "#ffffff",
    color: "#2491f2",
  },
  ghost: {
    shadow: "0 8px 18px rgba(16, 24, 40, 0.06)",
    borderColor: "#dfe6ef",
    backgroundColor: "transparent",
    color: "#2491f2",
  },
  soft: {
    shadow: "0 8px 18px rgba(36, 145, 242, 0.1)",
    borderColor: "#2491f2",
    backgroundColor: "#eaf5ff",
    color: "#2491f2",
  },
};

function assignSurfaceRef(ref: React.Ref<HTMLElement> | undefined, node: HTMLElement | null) {
  if (typeof ref === "function") {
    ref(node);
    return;
  }

  if (ref && "current" in ref) {
    (ref as React.MutableRefObject<HTMLElement | null>).current = node;
  }
}

export function GsapButton({
  variant = "primary",
  className = "",
  children,
}: GsapButtonProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const surfaceRef = useRef<HTMLElement>(null);

  if (!React.isValidElement(children)) {
    return <span className={className}>{children}</span>;
  }

  const child = children as React.ReactElement<ButtonSurfaceProps>;
  const originalRef = child.props.ref;

  const maskColors = {
    primary: "#1075d9", // deep medical blue
    outline: "transparent", // transparent since we want white background with blue text
    ghost: "#f1f5f9",   // light slate grey
    soft: "#dbeeff",    // slightly darker soft blue
  };

  const onEnter = () => {
    const surface = surfaceRef.current;
    const motion = buttonMotion[variant] || buttonMotion.primary;

    // Snappy scale and lift on the wrapper
    gsap.to(wrapperRef.current, {
      y: -2,
      scale: 1.015,
      duration: 0.15,
      ease: "power3.out",
      overwrite: "auto",
    });

    if (surface) {
      // 1. Slide double-width mask in from left to right (from xPercent -100 to -50)
      const mask = surface.querySelector(".gsap-btn-mask");
      if (mask) {
        gsap.to(mask, {
          xPercent: -50,
          duration: 0.18,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      // 2. Animate text color & border color of button
      if (variant === "outline") {
        gsap.to(surface, {
          boxShadow: motion.shadow,
          borderColor: "#1075d9",
          color: motion.color,
          duration: 0.15,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(surface, {
          boxShadow: motion.shadow,
          borderColor: motion.borderColor,
          duration: 0.15,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      // 3. Slide any SVG arrow icon to the right
      const svg = surface.querySelector("svg");
      if (svg) {
        gsap.to(svg, {
          x: 4,
          duration: 0.15,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    }
  };

  const onLeave = () => {
    const surface = surfaceRef.current;

    gsap.to(wrapperRef.current, {
      y: 0,
      scale: 1,
      duration: 0.18,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (surface) {
      // 1. Slide double-width mask back out to the left (xPercent to -100)
      const mask = surface.querySelector(".gsap-btn-mask");
      if (mask) {
        gsap.to(mask, {
          xPercent: -100,
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      // 2. Clear color and border modifications
      if (variant === "outline") {
        gsap.to(surface, {
          clearProps: "color,borderColor,boxShadow",
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.to(surface, {
          clearProps: "borderColor,boxShadow",
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      // 3. Reset any SVG arrow icon position
      const svg = surface.querySelector("svg");
      if (svg) {
        gsap.to(svg, {
          x: 0,
          duration: 0.15,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    }
  };

  const onDown = () => {
    gsap.to(wrapperRef.current, {
      y: 0,
      scale: 0.98,
      duration: 0.08,
      ease: "power3.in",
      overwrite: "auto",
    });
  };

  const onUp = () => {
    gsap.to(wrapperRef.current, {
      y: -2,
      scale: 1.015,
      duration: 0.15,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  // Clone the child to inject the mask and wrap its original content safely
  const clonedChild = React.cloneElement(child, {
    ref: (node: HTMLElement | null) => {
      surfaceRef.current = node;
      assignSurfaceRef(originalRef, node);
    },
    className: `${child.props.className || ""} relative overflow-hidden`,
    children: (
      <>
        {/* Absolute sliding mask */}
        <span
          className="gsap-btn-mask absolute top-0 left-0 h-full w-[200%] pointer-events-none rounded-[inherit]"
          style={{
            zIndex: 2,
            transform: "translateX(-100%)",
            backgroundColor: maskColors[variant],
          }}
        />
        {/* Wrapper span to keep children on top of mask */}
        <span
          className="relative z-10 inline-flex items-center justify-center gap-[inherit] w-full h-full pointer-events-none"
        >
          {child.props.children}
        </span>
      </>
    ),
  });

  return (
    <span
      ref={wrapperRef}
      className={`inline-block ${className}`}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onMouseDown={onDown}
      onMouseUp={onUp}
      style={{ willChange: "transform" }}
    >
      {clonedChild}
    </span>
  );
}

export function GsapText({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const onEnter = useCallback(() => {
    gsap.to(ref.current, {
      color: "#2491f2",
      duration: 0.15, // Extremely snappy
      ease: "power3.out",
      overwrite: "auto",
    });

    const svg = ref.current?.querySelector("svg");
    if (svg) {
      gsap.to(svg, {
        x: 4,
        duration: 0.15,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }, []);

  const onLeave = useCallback(() => {
    gsap.to(ref.current, {
      clearProps: "color",
      duration: 0.15,
      ease: "power2.out",
      overwrite: "auto",
    });

    const svg = ref.current?.querySelector("svg");
    if (svg) {
      gsap.to(svg, {
        x: 0,
        duration: 0.15,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  }, []);

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ display: "inline-flex", alignItems: "center", willChange: "color" }}
    >
      {children}
    </span>
  );
}

export function GsapNavLink({
  className = "",
  children,
  showLine = false,
  theme = "light",
}: {
  className?: string;
  children: ReactNode;
  showLine?: boolean;
  theme?: "light" | "blue";
}) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const linkEl = containerRef.current?.querySelector("a, button") || containerRef.current;
    if (!linkEl) return;

    if (showLine) {
      gsap.to(linkEl, {
        color: theme === "blue" ? "#ffffff" : "#2491f2",
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(linkEl, {
        clearProps: "color",
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  }, [showLine, theme]);

  return (
    <span
      ref={containerRef}
      className={`relative inline-flex items-center ${className}`}
    >
      {children}
    </span>
  );
}
