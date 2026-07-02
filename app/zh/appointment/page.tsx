import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentPage } from "@/components/appointment/AppointmentPage";

export const metadata: Metadata = {
  title: "预约挂号",
  description:
    "上海第九人民医院国际医疗部预约挂号，选择在线申请预约或手机自助预约，填写个人信息与就诊意向。",
  alternates: {
    canonical: "/zh/appointment/",
    languages: {
      zh: "/zh/appointment/",
      en: "/en/appointment/",
    },
  },
};

export default function ZhAppointmentPage() {
  return (
    <Suspense fallback={null}>
      <AppointmentPage locale="zh" />
    </Suspense>
  );
}
