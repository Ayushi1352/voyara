import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: WhyData;
  tone?: keyof typeof toneClass;
  /** on phones and tablets, place the text content before the photo */
  contentFirstOnMobile?: boolean;
};

/**
 * Why travel with us. From 1024px up the heading and the reasons on the left and the photo on the right, as tall as the text beside it, with a
 * white card over its lower left corner (a copper icon, a large figure and its label). The reasons sit two by two: a
 * copper icon on a pale round tile over the title and the text (beside them on phones); on hover the tile fills copper. Phones and tablets: the photo
 * first, then the heading and the reasons (or heading first, photo in the middle, then the reasons when `contentFirstOnMobile` is set).
 */
export const Why = ({ data, tone = "main", contentFirstOnMobile = false }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_46rem] lg:gap-[8rem]`}>
        <div className={`min-w-0 ${contentFirstOnMobile ? "max-lg:contents" : ""}`}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className={contentFirstOnMobile ? "max-lg:order-1" : ""} />
          <ul className={`grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:mt-[3.2rem] lg:gap-x-[4rem] lg:gap-y-[2.8rem] ${contentFirstOnMobile ? "max-lg:order-3" : "mt-7"}`}>
            {data.items.map((item, index) => (
              <li key={item.id} data-reveal data-reveal-delay={index * 80} className="group flex min-w-0 gap-4 sm:flex-col lg:gap-[1.4rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[5.2rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.5rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.35rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[2rem]">{item.title}</span>
                  <span className="mt-1.5 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className={`relative lg:h-full ${contentFirstOnMobile ? "max-lg:order-2" : "max-lg:order-first"}`}>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:rounded-[2.8rem]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-[var(--color-white)] p-3 pr-5 shadow-[0_1.6rem_4rem_var(--color-shadow)] lg:-left-[4rem] lg:bottom-[5rem] lg:gap-[1.6rem] lg:rounded-[2rem] lg:p-[2rem] lg:pr-[3rem]">
            <span className="grid size-11 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[6rem]">
              <Icon name={data.badge.icon} className="size-5 lg:size-[2.8rem]" />
            </span>
            <span>
              <span className="block font-display text-[1.7rem] font-bold leading-none text-[var(--color-ink)] lg:text-[3.6rem]">{data.badge.value}</span>
              <span className="mt-0.5 block font-sans text-[0.78rem] font-medium text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.1rem]">{data.badge.label}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
