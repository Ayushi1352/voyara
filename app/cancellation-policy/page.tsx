import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.cancellationPolicyBreadcrumb?.seo };

export default function CancellationPolicyPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.cancellationPolicyBreadcrumb} globalUI={commonData.globalUI} />
      <LegalContent data={sectionData.LegalContent?.variants?.TravelLegal3} />
    </main>
  );
}
