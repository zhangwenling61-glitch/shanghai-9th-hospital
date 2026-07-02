import type { Metadata } from "next";
import { SearchPage } from "@/components/search/SearchPage";

export const metadata: Metadata = {
  title: "综合搜索",
  description:
    "搜索上海第九人民医院国际医疗部相关疾病、医生、科室、健康资讯与预约入口。",
  alternates: {
    canonical: "/zh/search/",
    languages: {
      zh: "/zh/search/",
      en: "/en/search/",
    },
  },
};

export default function ZhSearchPage() {
  return <SearchPage locale="zh" />;
}
