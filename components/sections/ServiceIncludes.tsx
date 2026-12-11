import type { ServiceIncludesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ServiceIncludesData;
  tone?: keyof typeof toneClass;
};

/**
 * What the service includes: the heading centred, then white cards three in a row from 1024px up (two on tablets, one on
 * phones). Each: a copper icon on a pale rounded tile beside the title, and the text under them; on hover a copper line
 * grows along the foot of the card.
 */
export const ServiceIncludes = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 90}
              className="group relative min-w-0 overflow-hidden rounded-3xl bg-[var(--color-bg-card)] p-5 transition-shadow duration-500 hover:shadow-[0_2rem_4.4rem_var(--color-shadow-soft)] sm:p-6 lg:rounded-[2.4rem] lg:p-[3.6rem]"
            >
              <div className="flex items-center gap-4 lg:gap-[1.8rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[6rem] lg:rounded-[1.6rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.8rem]" />
                </span>
                <h3 className="min-w-0 font-display text-[1.35rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[2.2rem]">{item.title}</h3>
              </div>
              <p className="mt-3 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1.8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--color-brand)] transition-[width] duration-500 group-hover:w-full lg:h-[0.3rem]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
