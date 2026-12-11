import type { PromisesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: PromisesData;
};

/**
 * Our promises, on the deep green band: the heading centred in white, then the promises three in a row from 1024px up
 * (two on tablets, one on phones) as cards a little lighter than the band with a faint line: a copper round icon, the
 * title in white serif letters and the text. On hover a card turns copper. A small note with a shield under them.
 */
export const Promises = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 90}
              className="group min-w-0 rounded-3xl border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-6 transition-colors duration-500 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] lg:rounded-[2.4rem] lg:border-[0.0625rem] lg:p-[3.6rem]"
            >
              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] transition-colors duration-500 group-hover:bg-[var(--color-white)] group-hover:text-[var(--color-brand)] lg:size-[6rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.8rem]" />
              </span>
              <h3 className="mt-4 font-display text-[1.45rem] font-semibold leading-tight text-[var(--color-white)] lg:mt-[2.4rem] lg:text-[2.4rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-75)] transition-colors group-hover:text-[var(--color-white)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
            </li>
          ))}
        </ul>
        <p data-reveal className="mx-auto mt-8 flex max-w-[40rem] items-start justify-center gap-2 text-center font-sans text-[0.85rem] leading-[1.6] text-[var(--color-chalk-75)] lg:mt-[4rem] lg:max-w-[80rem] lg:gap-[0.8rem] lg:text-[1.2rem]">
          <Icon name="PiShieldCheck" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand-light)] lg:mt-[0.1rem] lg:size-[1.8rem]" />
          {data.note}
        </p>
      </div>
    </section>
  );
};
