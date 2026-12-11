import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Values } from "@/components/sections/Values";
import { Openings } from "@/components/sections/Openings";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.careersBreadcrumb?.seo };

export default function CareersPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.careersBreadcrumb} globalUI={commonData.globalUI} />
      <Values data={sectionData.Values?.variants?.TravelValues2} />
      <Openings data={sectionData.Openings?.variants?.TravelOpenings1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
