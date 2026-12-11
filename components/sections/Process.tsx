import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: ProcessData;
  tone?: keyof typeof toneClass;
};

/**
 * How a trip comes together, in steps: the heading centred, then the steps side by side from 1024px up (two by two on
 * tablets), joined by a dashed line through their icons: a large copper-ringed round icon, "Step 01" in small copper
 * capitals, the title and the text, centred.
 */
export const Process = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const ring = tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]";

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol className="relative mt-8 grid gap-8 sm:grid-cols-2 lg:mt-[5rem] lg:grid-cols-4 lg:gap-[3.2rem]">
          <span aria-hidden="true" className="absolute left-[12.5%] right-[12.5%] top-[5rem] hidden border-t-[0.125rem] border-dashed border-[var(--color-border-strong)] lg:block" />
          {data.steps.map((step, index) => (
            <li key={step.id} data-reveal data-reveal-delay={index * 110} className="relative flex min-w-0 flex-col items-center text-center">
              <span className={`relative grid size-20 place-items-center rounded-full border-2 border-[var(--color-brand)] text-[var(--color-brand)] lg:size-[10rem] lg:border-[0.2rem] ${ring}`}>
                <Icon name={step.icon} className="size-8 lg:size-[4rem]" />
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-[var(--color-ink)] font-sans text-[0.72rem] font-bold text-[var(--color-white)] lg:size-[3.4rem] lg:text-[1.1rem]">{index + 1}</span>
              </span>
              <span className="mt-4 font-sans text-[0.72rem] font-bold uppercase tracking-[0.18em] text-[var(--color-brand)] lg:mt-[2.4rem] lg:text-[1rem]">{fill(data.stepLabel, { number: String(index + 1).padStart(2, "0") })}</span>
              <h3 className="mt-1.5 font-display text-[1.4rem] font-semibold leading-tight text-[var(--color-ink)] lg:mt-[0.8rem] lg:text-[2.4rem]">{step.title}</h3>
              <p className="mt-2 max-w-[22rem] font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:max-w-[34rem] lg:text-[1.2rem] lg:leading-[2rem]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
