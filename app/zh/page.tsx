import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: "首页",
  description: "上海交通大学医学院附属第九人民医院门户首页。",
  alternates: {
    canonical: "/zh/",
    languages: {
      zh: "/zh/",
      en: "/en/",
    },
  },
};

export default function ZhHomePage() {
  return <HomePage locale="zh" />;
}
