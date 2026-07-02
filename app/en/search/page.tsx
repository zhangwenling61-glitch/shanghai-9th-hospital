import type { Metadata } from "next";
import { SearchPage } from "@/components/search/SearchPage";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search conditions, specialists, departments, health updates, and appointment options for the International Medical Department.",
  alternates: {
    canonical: "/en/search/",
    languages: {
      zh: "/zh/search/",
      en: "/en/search/",
    },
  },
};

export default function EnSearchPage() {
  return <SearchPage locale="en" />;
}
