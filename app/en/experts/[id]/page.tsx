import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoctorDetailPage } from "@/components/experts/DoctorDetailPage";
import { getDoctor, getDoctorIds } from "@/content/doctors";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getDoctorIds("en").map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const doctor = getDoctor("en", id);
  if (!doctor) return {};

  return {
    title: doctor.name,
    description: `${doctor.name}, ${doctor.title}, ${doctor.department}`,
    alternates: {
      canonical: `/en/experts/${id}/`,
      languages: {
        zh: `/zh/experts/${id}/`,
        en: `/en/experts/${id}/`,
      },
    },
  };
}

export default async function EnDoctorDetail({ params }: PageProps) {
  const { id } = await params;
  const doctor = getDoctor("en", id);
  if (!doctor) notFound();

  return <DoctorDetailPage locale="en" doctor={doctor} />;
}
