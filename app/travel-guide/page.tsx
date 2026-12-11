import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TravelTips } from "@/components/sections/TravelTips";
import { Blogs } from "@/components/sections/Blogs";
import { Newsletter } from "@/components/sections/Newsletter";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.travelGuideBreadcrumb?.seo };

export default function TravelGuidePage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.travelGuideBreadcrumb} globalUI={commonData.globalUI} />
      <TravelTips data={sectionData.TravelTips?.variants?.TravelTravelTips1} tone="tint" />
      <Blogs data={sectionData.Blogs?.variants?.TravelBlogs2} items={sectionData.BlogGrid?.variants?.TravelBlogGrid1?.items} />
      <Newsletter data={sectionData.Newsletter?.variants?.TravelNewsletter1} tone="tint" />
    </main>
  );
}
