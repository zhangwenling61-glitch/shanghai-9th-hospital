import type { Metadata } from "next";
import { SpecialtiesPage } from "@/components/specialties/SpecialtiesPage";

export const metadata: Metadata = {
  title: "特色科室与专科服务",
  description:
    "汇聚上海第九人民医院顶尖医疗资源，为国际患者提供覆盖口腔、整形、眼科等全方位的精细化诊疗服务",
  alternates: {
    canonical: "/zh/specialties/",
    languages: {
      zh: "/zh/specialties/",
      en: "/en/specialties/",
    },
  },
};

export default function ZhSpecialtiesPage() {
  return <SpecialtiesPage locale="zh" />;
}
