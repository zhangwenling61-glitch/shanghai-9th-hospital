import type { Metadata } from "next";
import { InsurancePage } from "@/components/insurance/InsurancePage";

export const metadata: Metadata = {
  title: "Insurance Services",
  description:
    "Shanghai Ninth People's Hospital International Medical Center offers direct billing partnership with major global and domestic insurers for a seamless experience.",
  alternates: {
    canonical: "/en/insurance/",
    languages: {
      zh: "/zh/insurance/",
      en: "/en/insurance/",
    },
  },
};

export default function EnInsurancePage() {
  return <InsurancePage locale="en" />;
}
