import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Hotels } from "@/components/sections/Hotels";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.hotelsBreadcrumb?.seo };

export default function HotelsPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.hotelsBreadcrumb} globalUI={commonData.globalUI} />
      <Hotels data={sectionData.Hotels?.variants?.TravelHotels1} showMeta={false} buttonUrl="/contact-us" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
