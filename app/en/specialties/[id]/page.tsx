import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDepartmentDetail,
  getDepartmentIds,
} from "@/content/departmentDetails";
import { DepartmentDetailPage } from "@/components/specialties/DepartmentDetailPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getDepartmentIds("en").map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const detail = getDepartmentDetail("en", id);
  if (!detail) return {};

  return {
    title: detail.name,
    description: detail.introParagraphs[0],
    alternates: {
      canonical: `/en/specialties/${id}/`,
      languages: {
        zh: `/zh/specialties/${id}/`,
        en: `/en/specialties/${id}/`,
      },
    },
  };
}

export default async function EnDepartmentDetail({ params }: PageProps) {
  const { id } = await params;
  const detail = getDepartmentDetail("en", id);
  if (!detail) notFound();

  return <DepartmentDetailPage locale="en" detail={detail} />;
}
