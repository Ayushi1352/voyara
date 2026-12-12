import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Reviews } from "@/components/sections/Reviews";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.testimonialsBreadcrumb?.seo };

export default function ReviewsPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.testimonialsBreadcrumb} globalUI={commonData.globalUI} />
      <Reviews data={sectionData.Reviews?.variants?.TravelReviews1} items={sectionData.Testimonials?.variants?.TravelTestimonials1?.items} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
