import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Tours } from "@/components/sections/Tours";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.toursBreadcrumb?.seo };

export default function ToursPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.toursBreadcrumb} globalUI={commonData.globalUI} />
      <Tours data={sectionData.Tours?.variants?.TravelTours2} items={sectionData.Tours?.variants?.TravelTours1?.items} filters={sectionData.Tours?.variants?.TravelTours1?.filters} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
