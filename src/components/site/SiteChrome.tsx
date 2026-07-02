"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Globe,
  Search,
  Menu,
  X,
  ChevronRight,
  Home,
  Info,
  Award,
  Users,
  Calendar,
  FileText,
  ShieldCheck,
  CreditCard,
  Newspaper,
  PhoneCall,
  Heart,
  HeartHandshake
} from "lucide-react";
import type { HomeContent, Locale } from "@/content/home";
import { GsapButton, GsapNavLink, GsapText } from "@/components/motion/GsapHover";
import { ContactModal } from "@/components/site/ContactModal";

function getIconComponent(label: string, locale: Locale) {
  const cleanLabel = label.trim();
  
  // Chinese mappings
  if (cleanLabel === "首页") return Home;
  if (cleanLabel === "关于国际医疗部" || cleanLabel === "关于我们") return Info;
  if (cleanLabel === "特色专业" || cleanLabel === "专业特色") return Award;
  if (cleanLabel === "医生团队" || cleanLabel === "专家团队") return Users;
  if (cleanLabel === "就医服务") return HeartHandshake;
  if (cleanLabel === "健康资讯") return Newspaper;
  if (cleanLabel === "联系我们") return PhoneCall;
  
  // Sub-items
  if (cleanLabel === "预约门诊") return Calendar;
  if (cleanLabel === "商保服务") return ShieldCheck;
  if (cleanLabel === "支付介绍") return CreditCard;
  
  // English mappings
  const lowerLabel = cleanLabel.toLowerCase();
  if (lowerLabel.includes("home")) return Home;
  if (lowerLabel.includes("about")) return Info;
  if (lowerLabel.includes("specialties") || lowerLabel.includes("specialty")) return Award;
  if (lowerLabel.includes("doctor") || lowerLabel.includes("expert")) return Users;
  if (lowerLabel.includes("service") || lowerLabel.includes("medical")) return HeartHandshake;
  if (lowerLabel.includes("news") || lowerLabel.includes("health")) return Newspaper;
  if (lowerLabel.includes("contact")) return PhoneCall;
  
  // English sub-items
  if (lowerLabel.includes("appointment") || lowerLabel.includes("book")) return Calendar;
  if (lowerLabel.includes("insurance") || lowerLabel.includes("commercial")) return ShieldCheck;
  if (lowerLabel.includes("payment")) return CreditCard;
  
  return FileText; // fallback
}


export function SiteHeader({
  content,
  locale,
  alternateHref,
  theme = "light",
  isDarkBanner = false,
}: {
  content: HomeContent;
  locale: Locale;
  alternateHref?: string;
  theme?: "light" | "blue";
  isDarkBanner?: boolean;
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const textMode = isMobileMenuOpen
    ? (theme === "blue" ? "white" : "dark")
    : isScrolled
      ? (theme === "blue" ? "white" : "dark")
      : (isDarkBanner || theme === "blue" ? "white" : "dark");

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isMobileMenuOpen
            ? theme === "blue"
              ? "bg-[#2491f2] text-white"
              : "bg-white text-ink border-b border-line/45"
            : isScrolled
              ? theme === "blue"
                ? "bg-[#2491f2]/75 text-white backdrop-blur-lg"
                : "bg-white/70 text-ink backdrop-blur-lg"
              : "bg-transparent text-ink"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1408px] items-center gap-5 px-8 max-lg:px-5">
          <Link href={`/${locale}`} className="flex min-w-0 shrink-0 items-center">
            <Image
              src="/61wling/shanghai_nine_hospital/assets/logo-header.png"
              alt={content.brandAlt}
              width={634}
              height={88}
              priority
              className={`h-[38px] w-auto object-contain max-sm:h-[30px] transition-all duration-300 ${
                textMode === "white" ? "brightness-0 invert" : ""
              }`}
            />
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-4 text-[13px] font-semibold xl:flex"
            onMouseLeave={() => { setHoveredIndex(null); setOpenDropdown(null); }}
          >
            {content.nav.map((item, index) => {
              const isContactAction = item.href === "#contact" || item.href === "#";
              const hasChildren = item.hasDropdown && item.children && item.children.length > 0;
              const isActive =
                !isContactAction &&
                (pathname === item.href ||
                  (item.href !== "/zh" &&
                    item.href !== "/en" &&
                    pathname?.startsWith(item.href)) ||
                  (hasChildren && item.children!.some(c => pathname?.startsWith(c.href.split('#')[0]))));

              const showLine =
                hoveredIndex === index || (hoveredIndex === null && isActive);

              return (
                <div
                  key={item.label}
                  onMouseEnter={() => { setHoveredIndex(index); if (hasChildren) setOpenDropdown(index); }}
                  onMouseLeave={() => { if (hasChildren) setOpenDropdown(null); }}
                  className="relative flex items-center"
                >
                  <GsapNavLink showLine={showLine} theme={textMode === "white" ? "blue" : "light"}>
                    {isContactAction ? (
                      <button
                        onClick={() => setIsContactOpen(true)}
                        className={`flex items-center gap-1 whitespace-nowrap py-6 font-semibold bg-transparent border-0 cursor-pointer ${
                          textMode === "white"
                            ? "text-white/80 hover:text-white"
                            : "text-ink hover:text-medical-blue"
                        } transition-colors`}
                      >
                        {item.label}
                      </button>
                    ) : (
                      <Link
                        href={hasChildren ? item.children![0].href : item.href}
                        className={`relative flex items-center gap-1 whitespace-nowrap py-6 font-semibold ${
                          textMode === "white"
                            ? isActive
                              ? "text-white"
                              : "text-white/80 hover:text-white"
                            : isActive
                              ? "text-medical-blue"
                              : "text-ink hover:text-medical-blue"
                        } transition-colors`}
                      >
                        {item.label}
                        {item.hasDropdown ? (
                          <ChevronDown
                            size={13}
                            strokeWidth={2.3}
                            className={`transition-transform duration-200 ${openDropdown === index ? "rotate-180" : ""}`}
                          />
                        ) : null}
                      </Link>
                    )}
                  </GsapNavLink>

                  {/* Dropdown Panel */}
                  {hasChildren && (
                    <div
                      className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-0 transition-all duration-200 ${
                        openDropdown === index
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none -translate-y-1 opacity-0"
                      }`}
                    >
                      <div className={`mt-0 min-w-[160px] overflow-hidden rounded-lg border shadow-lg ${
                        textMode === "white"
                          ? "border-white/15 bg-[#2491f2]/80 backdrop-blur-xl"
                          : "border-line/45 bg-white/80 backdrop-blur-xl"
                      }`}>
                        {item.children!.map((child) => {
                          const cleanPath = pathname?.replace(/\/$/, "");
                          const cleanChildHref = child.href.split('#')[0].replace(/\/$/, "");
                          const childActive = cleanPath === cleanChildHref;
                          return (
                            <Link
                              key={child.label}
                              href={child.href}
                              className={`block px-5 py-3.5 text-[13px] font-semibold transition-colors duration-150 first:pt-4 last:pb-4 ${
                                textMode === "white"
                                  ? childActive
                                    ? "bg-white/15 text-white"
                                    : "text-white/80 hover:bg-white/10 hover:text-white"
                                  : childActive
                                    ? "bg-soft-blue text-medical-blue"
                                    : "text-body hover:bg-section hover:text-medical-blue"
                              }`}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-3">
            <GsapText>
              <Link
                href={alternateHref ?? `/${content.otherLocale}`}
                className={`hidden items-center gap-1.5 text-[13px] font-semibold sm:flex ${
                  textMode === "white"
                    ? "text-white/85 hover:text-white"
                    : "text-ink hover:text-medical-blue"
                }`}
                aria-label="Switch language"
              >
                <Globe size={15} />
                {content.otherLocaleLabel}
              </Link>
            </GsapText>

            <Link
              href={`/${locale}/search`}
              className={`hidden h-9 w-[132px] items-center gap-2 rounded-md border px-3 text-[12px] transition-colors lg:flex ${
                textMode === "white"
                  ? "border-white/20 bg-white/10 text-white/70 hover:border-white hover:text-white hover:bg-white/20"
                  : "border-line bg-white text-muted hover:border-medical-blue hover:text-medical-blue"
              }`}
            >
              <Search size={14} />
              <span>{content.searchPlaceholder}</span>
            </Link>

            <div className="hidden items-center gap-2.5 sm:flex">
              <GsapButton variant="outline">
                <button
                  onClick={() => setIsContactOpen(true)}
                  style={{ fontSize: "12px" }}
                  className={`flex h-9 items-center justify-center rounded-md border px-4 font-bold leading-none transition-colors cursor-pointer ${
                    textMode === "white"
                      ? "border-white/40 bg-transparent text-white hover:bg-white/15"
                      : "border-line bg-transparent text-ink hover:border-medical-blue hover:text-medical-blue"
                  }`}
                >
                  {content.contact}
                </button>
              </GsapButton>
              <GsapButton variant="primary">
                <Link
                  href={`/${locale}/appointment`}
                  style={{ fontSize: "12px" }}
                  className={`flex h-9 items-center justify-center rounded-md border border-transparent px-4 font-bold leading-none shadow-sm transition-colors ${
                    textMode === "white"
                      ? "bg-white text-[#2491f2] hover:bg-white/90"
                      : "bg-medical-blue text-white shadow-blue-button hover:bg-blue-dark"
                  }`}
                >
                  {content.bookNow}
                </Link>
              </GsapButton>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue/20 text-medical-blue hover:bg-soft-blue/50"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-slate-50/65 backdrop-blur-xl border-t border-slate-200/20 transition-all duration-300 xl:hidden ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {/* Group 1: Search */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl border border-white/45 shadow-none p-3">
            <Link
              href={`/${locale}/search`}
              className="flex items-center gap-2.5 h-10 w-full rounded-xl bg-slate-50/30 border border-slate-100/10 px-3.5 text-[13px] font-semibold text-slate-500 hover:border-medical-blue/30 transition-colors"
            >
              <Search size={14} className="text-slate-400" />
              <span>{content.searchPlaceholder}</span>
            </Link>
          </div>

          {/* Group 2: Navigation Links (iOS Style Group Card) */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl border border-white/45 shadow-none overflow-hidden divide-y divide-slate-100/15">
            {content.nav.map((item) => {
              const isContactAction = item.href === "#contact" || item.href === "#";
              const hasChildren = item.hasDropdown && item.children && item.children.length > 0;
              const isExpanded = expandedItem === item.label;

              // Assign Lucide icons dynamically
              const IconComponent = getIconComponent(item.label, locale);

              return (
                <div key={item.label} className="w-full">
                  {isContactAction ? (
                    <button
                      onClick={() => {
                        setIsContactOpen(true);
                      }}
                      className="flex items-center justify-between w-full px-4 py-3.5 hover:bg-white/40 active:bg-white/60 transition-colors text-left"
                    >
                      <div className="flex items-center">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-50/60 text-red-500 mr-3">
                          <IconComponent size={15} />
                        </div>
                        <span className="text-[14px] font-bold text-slate-700">{item.label}</span>
                      </div>
                      <ChevronRight size={13} className="text-slate-300" />
                    </button>
                  ) : hasChildren ? (
                    <div>
                      <button
                        onClick={() => setExpandedItem(isExpanded ? null : item.label)}
                        className="flex items-center justify-between w-full px-4 py-3.5 hover:bg-white/40 active:bg-white/60 transition-colors text-left"
                      >
                        <div className="flex items-center">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50/60 text-medical-blue mr-3">
                            <IconComponent size={15} />
                          </div>
                          <span className="text-[14px] font-bold text-slate-700">{item.label}</span>
                        </div>
                        <ChevronRight
                          size={13}
                          className={`text-slate-300 transition-transform duration-200 ${
                            isExpanded ? "rotate-90 text-medical-blue" : ""
                          }`}
                        />
                      </button>

                      {/* Expandable Accordion Panel */}
                      <div
                        className={`bg-slate-50/20 border-t border-slate-100/20 transition-all duration-300 overflow-hidden ${
                          isExpanded ? "max-h-[300px] opacity-100 py-1" : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        {item.children!.map((child) => {
                          const ChildIcon = getIconComponent(child.label, locale);
                          const cleanPath = pathname?.replace(/\/$/, "");
                          const cleanChildHref = child.href.split('#')[0].replace(/\/$/, "");
                          const childActive = cleanPath === cleanChildHref;

                          return (
                            <Link
                              key={child.label}
                              href={child.href}
                              className={`flex items-center justify-between px-10 py-2.5 hover:bg-white/30 transition-colors ${
                                childActive ? "text-medical-blue bg-blue-50/10" : "text-slate-600"
                              }`}
                            >
                              <div className="flex items-center">
                                <span className="mr-2 text-slate-400/60"><ChildIcon size={13} /></span>
                                <span className="text-[13px] font-bold">{child.label}</span>
                              </div>
                              <ChevronRight size={11} className="text-slate-300" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="flex items-center justify-between w-full px-4 py-3.5 hover:bg-white/40 active:bg-white/60 transition-colors"
                    >
                      <div className="flex items-center">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50/60 text-medical-blue mr-3">
                          <IconComponent size={15} />
                        </div>
                        <span className={`text-[14px] font-bold ${
                          pathname === item.href ? "text-medical-blue" : "text-slate-700"
                        }`}>{item.label}</span>
                      </div>
                      <ChevronRight size={13} className="text-slate-300" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Group 3: Settings & Language */}
          <div className="bg-white/50 backdrop-blur-md rounded-2xl border border-white/45 shadow-none p-4 space-y-4">
            <div className="flex items-center justify-between text-[13px] font-bold text-slate-400 px-1">
              <span>语言 / Language</span>
              <Link
                href={alternateHref ?? `/${content.otherLocale}`}
                className="flex items-center gap-1.5 text-[13px] font-extrabold text-medical-blue bg-blue-50/50 px-3.5 py-2 rounded-xl hover:bg-blue-100/50 active:scale-95 transition-all"
              >
                <Globe size={14} />
                {content.otherLocaleLabel}
              </Link>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href={`/${locale}/appointment`}
                className="flex h-11 w-full items-center justify-center rounded-xl bg-medical-blue text-[14px] font-bold text-white shadow-none hover:bg-blue-dark active:scale-98 transition-all"
              >
                <Heart size={14} className="mr-1.5 fill-white/10" />
                {content.bookNow}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ContactModal
        content={content}
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}

export function SiteFooter({ content, locale }: { content: HomeContent; locale: Locale }) {
  return (
    <footer className="border-t border-line bg-white py-12">
      <div className="mx-auto grid max-w-[1360px] grid-cols-[1.5fr_0.9fr_0.9fr] gap-20 px-14 max-lg:grid-cols-1 max-lg:gap-10 max-sm:px-6">
        <div>
          <Link href={`/${locale}`} className="inline-flex">
            <Image
              src="/61wling/shanghai_nine_hospital/assets/logo-seal.png"
              alt={content.brandAlt}
              width={179}
              height={176}
              className="h-[60px] w-auto object-contain"
            />
          </Link>
          <p className="mt-4 max-w-[250px] text-[12px] font-medium leading-[1.7] text-muted">
            {content.footer.address}
          </p>
          <p className="mt-4 max-w-[270px] text-[12px] font-medium leading-[1.7] text-muted">
            {content.footer.copyright}
          </p>
        </div>
        <FooterList title={content.footer.quickTitle} items={content.footer.quickLinks} />
        <FooterList title={content.footer.supportTitle} items={content.footer.supportLinks} />
      </div>
    </footer>
  );
}

export function BlueRule({ className = "" }: { className?: string }) {
  return <div className={`h-[3px] w-[80px] rounded-full bg-medical-blue ${className}`} />;
}

function FooterList({ title, items }: { title: string; items: Array<{ label: string; href: string }> }) {
  return (
    <div>
      <h3 className="text-[14px] font-extrabold text-medical-blue">{title}</h3>
      <ul className="mt-6 space-y-3 text-[13px] font-medium text-body">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="transition-colors hover:text-medical-blue">
              <GsapText>{item.label}</GsapText>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
