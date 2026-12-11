import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
  tone?: keyof typeof toneClass;
};

/**
 * Our story in years. From 1024px up the milestones sit side by side on one thin line: a copper ring on the line, the
 * year in large copper serif figures, the title and the text. Phones and tablets: the line runs down the left side and the
 * milestones sit one under the other beside it.
 */
export const Timeline = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol
          className="relative mt-8 grid gap-7 pl-8 before:absolute before:bottom-2 before:left-[0.4rem] before:top-2 before:w-px before:bg-[var(--color-border-strong)] lg:mt-[5rem] lg:auto-cols-fr lg:grid-flow-col lg:gap-[3.2rem] lg:pl-0 lg:pt-[4.4rem] lg:before:bottom-auto lg:before:left-0 lg:before:right-0 lg:before:top-[1rem] lg:before:h-[0.0625rem] lg:before:w-auto"
        >
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className="relative min-w-0">
              <span
                aria-hidden="true"
                className={`absolute -left-8 top-1 size-[0.9rem] rounded-full border-2 border-[var(--color-brand)] lg:-top-[4.4rem] lg:left-0 lg:size-[2rem] lg:border-[0.3rem] ${toneClass[tone]}`}
              />
              <p className="font-display text-[2rem] font-bold leading-none text-[var(--color-brand)] lg:text-[4.4rem]">{item.year}</p>
              <h3 className="mt-2 font-display text-[1.35rem] font-semibold leading-tight text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[2.2rem]">{item.title}</h3>
              <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
