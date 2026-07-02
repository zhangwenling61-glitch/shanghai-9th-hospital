import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoctorDetailPage } from "@/components/experts/DoctorDetailPage";
import { getDoctor, getDoctorIds } from "@/content/doctors";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getDoctorIds("zh").map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const doctor = getDoctor("zh", id);
  if (!doctor) return {};

  return {
    title: doctor.name,
    description: `${doctor.name}，${doctor.title}，${doctor.department}`,
    alternates: {
      canonical: `/zh/experts/${id}/`,
      languages: {
        zh: `/zh/experts/${id}/`,
        en: `/en/experts/${id}/`,
      },
    },
  };
}

export default async function ZhDoctorDetail({ params }: PageProps) {
  const { id } = await params;
  const doctor = getDoctor("zh", id);
  if (!doctor) notFound();

  return <DoctorDetailPage locale="zh" doctor={doctor} />;
}
