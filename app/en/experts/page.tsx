import type { Metadata } from "next";
import { ExpertTeamPage } from "@/components/experts/ExpertTeamPage";

export const metadata: Metadata = {
  title: "International Medical Expert Team",
  description:
    "Leading specialists from Shanghai Ninth People's Hospital provide comprehensive multilingual care for international patients.",
  alternates: {
    canonical: "/en/experts/",
    languages: {
      zh: "/zh/experts/",
      en: "/en/experts/",
    },
  },
};

export default function EnExpertTeamPage() {
  return <ExpertTeamPage locale="en" />;
}
