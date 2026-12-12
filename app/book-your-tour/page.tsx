import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Booking } from "@/components/sections/Booking";
import { Promises } from "@/components/sections/Promises";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.bookNowBreadcrumb?.seo };

export default function BookYourTourPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.bookNowBreadcrumb} globalUI={commonData.globalUI} />
      <Booking data={sectionData.Booking?.variants?.TravelBooking1} tours={sectionData.Tours?.variants?.TravelTours1?.items} />
      <Promises data={sectionData.Promises?.variants?.TravelPromises1} />
    </main>
  );
}
