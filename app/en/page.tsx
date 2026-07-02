import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "Home",
  description: "Shanghai Ninth People's Hospital international medical portal homepage.",
  alternates: {
    canonical: "/en/",
    languages: {
      zh: "/zh/",
      en: "/en/",
    },
  },
};

export default function EnHomePage() {
  return <HomePage locale="en" />;
}
