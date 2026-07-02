import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentFormPage } from "@/components/appointment/AppointmentFormPage";

export const metadata: Metadata = {
  title: "Online Appointment Request",
  description:
    "Submit an online appointment request to the International Medical Department at Shanghai Ninth People's Hospital.",
  alternates: {
    canonical: "/en/appointment/online/",
    languages: {
      zh: "/zh/appointment/online/",
      en: "/en/appointment/online/",
    },
  },
};

export default function EnAppointmentOnlinePage() {
  return (
    <Suspense fallback={null}>
      <AppointmentFormPage locale="en" />
    </Suspense>
  );
}
