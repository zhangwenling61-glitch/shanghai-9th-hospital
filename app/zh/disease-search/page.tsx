import type { Metadata } from "next";
import { DiseaseSearchPage } from "@/components/search/DiseaseSearchPage";

export const metadata: Metadata = {
  title: "疾病症状搜索",
  description:
    "按疾病名称、症状关键词或首字母搜索上海第九人民医院国际医疗部相关疾病与推荐专家。",
  alternates: {
    canonical: "/zh/disease-search/",
    languages: {
      zh: "/zh/disease-search/",
      en: "/en/disease-search/",
    },
  },
};

export default function ZhDiseaseSearchPage() {
  return <DiseaseSearchPage locale="zh" />;
}
