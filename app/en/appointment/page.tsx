import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentPage } from "@/components/appointment/AppointmentPage";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description:
    "Book an appointment at Shanghai Ninth People's Hospital International Medical Department. Choose online request or mobile self-service.",
  alternates: {
    canonical: "/en/appointment/",
    languages: {
      zh: "/zh/appointment/",
      en: "/en/appointment/",
    },
  },
};

export default function EnAppointmentPage() {
  return (
    <Suspense fallback={null}>
      <AppointmentPage locale="en" />
    </Suspense>
  );
}
