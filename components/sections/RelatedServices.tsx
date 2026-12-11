import type { RelatedServicesData, ServiceItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: RelatedServicesData;
  /** every service (the services section's list); the ones `serviceIds` names are shown */
  services?: ServiceItem[];
  tone?: keyof typeof toneClass;
};

/** Other services worth a look: the heading centred and three service cards (see ServiceCard) in a row from 1024px up */
export const RelatedServices = ({ data, services = [], tone = "main" }: Props) => {
  if (!data) return null;
  const items = data.serviceIds.map((id) => services.find((item) => item.id === id)).filter((item): item is ServiceItem => Boolean(item));

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
              <ServiceCard item={item} detailsText={data.detailsText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
