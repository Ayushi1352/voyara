import type { ServicesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ServicesData;
  tone?: keyof typeof toneClass;
};

/** Every service as a card (see ServiceCard): the heading centred, four in a row from 1024px up, two on tablets, one on phones */
export const Services = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 4) * 90} className="min-w-0">
              <ServiceCard item={item} detailsText={data.detailsText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
