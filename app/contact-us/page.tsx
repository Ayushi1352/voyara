import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.contactBreadcrumb?.seo };

export default function ContactUsPage() {
  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.contactBreadcrumb} globalUI={commonData.globalUI} />
      <Contact data={sectionData.Contact?.variants?.TravelContact1} form={sectionData.EnquiryForm?.variants?.TravelEnquiryForm1} company={commonData.company} />
      <Faq data={sectionData.Faq?.variants?.TravelFaq2} tone="tint" />
    </main>
  );
}
