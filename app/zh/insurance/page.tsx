import type { Metadata } from "next";
import { InsurancePage } from "@/components/insurance/InsurancePage";

export const metadata: Metadata = {
  title: "商保服务",
  description:
    "上海交通大学医学院附属第九人民医院国际诊疗中心商保服务，对接主流国内外商业保险公司，提供便捷的一站式就医体验。",
  alternates: {
    canonical: "/zh/insurance/",
    languages: {
      zh: "/zh/insurance/",
      en: "/en/insurance/",
    },
  },
};

export default function ZhInsurancePage() {
  return <InsurancePage locale="zh" />;
}
