import type { Metadata } from "next";
import { ExpertTeamPage } from "@/components/experts/ExpertTeamPage";

export const metadata: Metadata = {
  title: "国际医疗专家团队",
  description:
    "汇集上海第九人民医院顶级学科专家，为国际患者提供全方位、多语种的高品质医疗服务。",
  alternates: {
    canonical: "/zh/experts/",
    languages: {
      zh: "/zh/experts/",
      en: "/en/experts/",
    },
  },
};

export default function ZhExpertTeamPage() {
  return <ExpertTeamPage locale="zh" />;
}
