import type { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "关于我们",
  description:
    "介绍上海交通大学医学院附属第九人民医院国际诊疗中心的历史底蕴、前沿设备与优质双语医疗环境。",
  alternates: {
    canonical: "/zh/about/",
    languages: {
      zh: "/zh/about/",
      en: "/en/about/",
    },
  },
};

export default function ZhAboutPage() {
  return <AboutPage locale="zh" />;
}
