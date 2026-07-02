import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentFormPage } from "@/components/appointment/AppointmentFormPage";

export const metadata: Metadata = {
  title: "在线申请预约",
  description:
    "上海第九人民医院国际医疗部在线申请预约，填写个人信息与就诊意向，提交后客服将与您确认。",
  alternates: {
    canonical: "/zh/appointment/online/",
    languages: {
      zh: "/zh/appointment/online/",
      en: "/en/appointment/online/",
    },
  },
};

export default function ZhAppointmentOnlinePage() {
  return (
    <Suspense fallback={null}>
      <AppointmentFormPage locale="zh" />
    </Suspense>
  );
}
