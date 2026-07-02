import type { Metadata } from "next";
import { SpecialtiesPage } from "@/components/specialties/SpecialtiesPage";

export const metadata: Metadata = {
  title: "Featured Departments and Specialty Services",
  description:
    "Explore refined care across stomatology, plastic surgery, ophthalmology, dermatology, and more.",
  alternates: {
    canonical: "/en/specialties/",
    languages: {
      zh: "/zh/specialties/",
      en: "/en/specialties/",
    },
  },
};

export default function EnSpecialtiesPage() {
  return <SpecialtiesPage locale="en" />;
}
