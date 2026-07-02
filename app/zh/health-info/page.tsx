import type { Metadata } from "next";
import { HealthInfoPage } from "@/components/health-info/HealthInfoPage";

export const metadata: Metadata = {
  title: "健康资讯与公告",
  description:
    "为您提供前沿医疗动态、科学实用的健康科普宣教，以及国际诊疗中心最新服务通知公告。",
  alternates: {
    canonical: "/zh/health-info/",
    languages: {
      zh: "/zh/health-info/",
      en: "/en/health-info/",
    },
  },
};

export default function ZhHealthInfoPage() {
  return <HealthInfoPage locale="zh" />;
}
