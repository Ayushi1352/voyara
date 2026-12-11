import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { VoyaraTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { RelatedServices } from "@/components/sections/RelatedServices";

// One common detail page for every service: every card links to /services/service-details, the only slug.
export const metadata: Metadata = { ...(rawData as VoyaraTemplateData).common.serviceDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as VoyaraTemplateData).categories.TravelTourism.sections.Services?.variants?.TravelServices1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: VoyaraTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const services = sectionData.Services?.variants?.TravelServices1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={sectionData.ServiceOverview?.variants?.TravelServiceOverview1} service={services?.[0]} services={services} />
      <RelatedServices data={sectionData.RelatedServices?.variants?.TravelRelatedServices1} services={services} tone="tint" />
    </main>
  );
}
