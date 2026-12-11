import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { Promises } from "@/components/sections/Promises";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.howItWorksBreadcrumb?.seo };

export default function HowItWorksPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.howItWorksBreadcrumb} globalUI={commonData.globalUI} />
      <Process data={sectionData.Process?.variants?.TravelProcess1} />
      <Promises data={sectionData.Promises?.variants?.TravelPromises1} />
      <Faq data={sectionData.Faq?.variants?.TravelFaq2} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
