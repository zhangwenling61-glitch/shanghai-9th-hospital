import type { Metadata } from "next";
import { ContactPage } from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact details, address, phone, email, and directions for the International Medical Department of Shanghai Ninth People's Hospital.",
  alternates: {
    canonical: "/en/contact/",
    languages: {
      zh: "/zh/contact/",
      en: "/en/contact/",
    },
  },
};

export default function EnContactPage() {
  return <ContactPage locale="en" />;
}
