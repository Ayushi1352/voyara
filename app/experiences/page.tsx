import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Experiences } from "@/components/sections/Experiences";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.experiencesBreadcrumb?.seo };

export default function ExperiencesPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.experiencesBreadcrumb} globalUI={commonData.globalUI} />
      <Experiences data={sectionData.Experiences?.variants?.TravelExperiences2} items={sectionData.Experiences?.variants?.TravelExperiences1?.items} layout="rows" />
      <Testimonials data={sectionData.Testimonials?.variants?.TravelTestimonials1} tone="tint" />
    </main>
  );
}
