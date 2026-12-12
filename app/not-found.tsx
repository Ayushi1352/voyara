import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).categories.TravelTourism.sections.NotFound?.variants?.TravelNotFound1?.seo };

export default function NotFoundPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  if (!sectionData) return null;

  return (
    <main className="relative isolate flex min-h-[75vh] flex-1 items-center overflow-hidden bg-[var(--color-ink)]">
      <NotFound data={sectionData.NotFound?.variants?.TravelNotFound1} />
    </main>
  );
}
