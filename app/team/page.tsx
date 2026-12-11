import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Team } from "@/components/sections/Team";
import { Values } from "@/components/sections/Values";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.teamBreadcrumb?.seo };

export default function TeamPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.teamBreadcrumb} globalUI={commonData.globalUI} />
      <Team data={sectionData.Team?.variants?.TravelTeam1} />
      <Values data={sectionData.Values?.variants?.TravelValues1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
