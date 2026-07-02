import type { Metadata } from "next";
import { DiseaseSearchPage } from "@/components/search/DiseaseSearchPage";

export const metadata: Metadata = {
  title: "Disease & Symptom Search",
  description:
    "Search conditions, symptoms, and specialists by keyword or initial letter at the International Medical Department.",
  alternates: {
    canonical: "/en/disease-search/",
    languages: {
      zh: "/zh/disease-search/",
      en: "/en/disease-search/",
    },
  },
};

export default function EnDiseaseSearchPage() {
  return <DiseaseSearchPage locale="en" />;
}
