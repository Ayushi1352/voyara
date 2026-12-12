import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";

// One common detail page for every story: every card links to /journal/journal-details, the only slug.
export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.blogDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as VoyaraTemplateData).categories.TravelTourism.sections.BlogGrid?.variants?.TravelBlogGrid1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function JournalDetailsPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const stories = sectionData.BlogGrid?.variants?.TravelBlogGrid1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogDetailBreadcrumb} globalUI={commonData.globalUI} />
      <BlogDetail data={sectionData.BlogDetail?.variants?.TravelBlogDetail1} recent={stories} />
      <Blogs data={sectionData.Blogs?.variants?.TravelBlogs2} items={stories} tone="tint" />
    </main>
  );
}
