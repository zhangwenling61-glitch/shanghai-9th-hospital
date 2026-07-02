import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HealthInfoDetailPage } from "@/components/health-info/HealthInfoDetailPage";
import { getArticle, getArticleIds } from "@/content/healthInfo";

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getArticleIds("en").map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const article = getArticle("en", id);
  if (!article) return {};

  return {
    title: article.title,
    description: article.summary,
    alternates: {
      canonical: `/en/health-info/${id}/`,
      languages: {
        zh: `/zh/health-info/${id}/`,
        en: `/en/health-info/${id}/`,
      },
    },
  };
}

export default async function EnHealthInfoDetailPage({ params }: PageProps) {
  const { id } = await params;
  const article = getArticle("en", id);
  if (!article) notFound();

  return <HealthInfoDetailPage locale="en" article={article} />;
}
