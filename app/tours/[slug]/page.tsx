import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TourDetail } from "@/components/sections/TourDetail";
import { Tours } from "@/components/sections/Tours";

// One common detail page for every tour: every card links to /tours/tour-details, the only slug.
export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.tourDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as VoyaraTemplateData).categories.TravelTourism.sections.Tours?.variants?.TravelTours1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function TourDetailsPage({ params }: PageProps<"/tours/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.tourDetailBreadcrumb} globalUI={commonData.globalUI} />
      <TourDetail data={sectionData.TourDetail?.variants?.TravelTourDetail1} />
      <Tours data={sectionData.Tours?.variants?.TravelTours3} items={sectionData.Tours?.variants?.TravelTours1?.items} tone="tint" />
    </main>
  );
}
