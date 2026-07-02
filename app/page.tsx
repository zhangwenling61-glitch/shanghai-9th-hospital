import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  alternates: {
    canonical: "/zh/",
    languages: {
      zh: "/zh/",
      en: "/en/",
    },
  },
};

export default function RootPage() {
  return <HomePage locale="zh" />;
}
