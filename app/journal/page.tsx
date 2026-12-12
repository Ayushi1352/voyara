import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Newsletter } from "@/components/sections/Newsletter";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.blogBreadcrumb?.seo };

export default function JournalPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogBreadcrumb} globalUI={commonData.globalUI} />
      <BlogGrid data={sectionData.BlogGrid?.variants?.TravelBlogGrid1} />
      <Newsletter data={sectionData.Newsletter?.variants?.TravelNewsletter1} tone="tint" />
    </main>
  );
}
