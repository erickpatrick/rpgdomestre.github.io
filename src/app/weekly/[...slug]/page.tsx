import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InternalLayout from "@/components/internal-layout";
import MdxContent from "@/components/mdx-content";
import { getContentPage, getStaticSlugs } from "@/lib/content";

type Props = { params: Promise<{ slug: string[] }> };

export async function generateStaticParams() {
  return getStaticSlugs("weekly").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getContentPage("weekly", slug);
  if (!page) return {};

  return {
    title: page.meta.title,
    description: page.meta.description,
    keywords: page.meta.keywords,
  };
}

export default async function WeeklyEditionPage({ params }: Props) {
  const { slug } = await params;
  const page = getContentPage("weekly", slug);
  if (!page) notFound();

  return (
    <InternalLayout meta={page.meta} showSection>
      <MdxContent source={page.body} />
    </InternalLayout>
  );
}
