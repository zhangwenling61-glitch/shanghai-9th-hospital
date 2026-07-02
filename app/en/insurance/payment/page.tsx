import type { Metadata } from "next";
import { PaymentPage } from "@/components/insurance/PaymentPage";

export const metadata: Metadata = {
  title: "Payment Guide — Payment Methods",
  description:
    "Payment guide for Shanghai Ninth People's Hospital International Medical Center, covering commercial insurance direct billing and self-pay settlement options.",
  alternates: {
    canonical: "/en/insurance/payment/",
    languages: {
      zh: "/zh/insurance/payment/",
      en: "/en/insurance/payment/",
    },
  },
};

export default function EnPaymentPage() {
  return <PaymentPage locale="en" />;
}
