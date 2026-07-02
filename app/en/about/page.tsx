import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Shanghai Ninth People's Hospital's academic history, world-class medical equipment, and English-speaking care environment.",
  alternates: {
    canonical: "/en/about/",
    languages: {
      zh: "/zh/about/",
      en: "/en/about/",
    },
  },
};

export default function EnAboutPage() {
  return <AboutPage locale="en" />;
}
