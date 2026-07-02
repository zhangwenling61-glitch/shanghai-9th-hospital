import type { Metadata } from "next";
import { HealthInfoPage } from "@/components/health-info/HealthInfoPage";

export const metadata: Metadata = {
  title: "Health Info & Announcements",
  description:
    "Get the latest medical news, practical wellness and post-op guidelines, and official announcements from the International Medical Center.",
  alternates: {
    canonical: "/en/health-info/",
    languages: {
      zh: "/zh/health-info/",
      en: "/en/health-info/",
    },
  },
};

export default function EnHealthInfoPage() {
  return <HealthInfoPage locale="en" />;
}
