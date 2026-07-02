import type { Metadata } from "next";
import { PaymentPage } from "@/components/insurance/PaymentPage";

export const metadata: Metadata = {
  title: "支付介绍 — 支付方式指南",
  description:
    "上海第九人民医院国际医疗部支付方式指南，涵盖商业保险直付结算与自费结算说明，支持多种支付渠道。",
  alternates: {
    canonical: "/zh/insurance/payment/",
    languages: {
      zh: "/zh/insurance/payment/",
      en: "/en/insurance/payment/",
    },
  },
};

export default function ZhPaymentPage() {
  return <PaymentPage locale="zh" />;
}
