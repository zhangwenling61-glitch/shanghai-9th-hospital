import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "联系我们",
  description:
    "上海交通大学医学院附属第九人民医院国际医疗部联系方式、地址、电话、邮箱和到院交通指引。",
  alternates: {
    canonical: "/zh/contact/",
    languages: {
      zh: "/zh/contact/",
      en: "/en/contact/",
    },
  },
};

export default function ZhContactPage() {
  return <ContactPage locale="zh" />;
}
