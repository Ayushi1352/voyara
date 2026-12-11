import type { ValuesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ValuesData;
  tone?: keyof typeof toneClass;
};

/**
 * What we stand for (or, on the careers page, what working with us is like): the heading centred, then four white
 * cards in a row from 1024px up (two on tablets, one on phones). Each card: the number in large faint serif figures at
 * the top right, a copper icon on a pale round tile, the title and the text. On hover the card turns deep green.
 */
export const Values = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const card = tone === "tint" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-tint)]";

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 90}
              className={`group relative min-w-0 overflow-hidden rounded-3xl p-6 transition-colors duration-500 hover:bg-[var(--color-ink)] lg:rounded-[2.4rem] lg:p-[3.6rem] ${card}`}
            >
              <span aria-hidden="true" className="absolute right-5 top-4 font-display text-[2.6rem] font-bold leading-none text-[var(--color-border-strong)] transition-colors group-hover:text-[var(--color-ink-line)] lg:right-[3rem] lg:top-[2.6rem] lg:text-[5.4rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition-colors duration-500 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[6.4rem]">
                <Icon name={item.icon} className="size-6 lg:size-[3rem]" />
              </span>
              <h3 className="mt-5 font-display text-[1.45rem] font-semibold leading-tight text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-white)] lg:mt-[3.2rem] lg:text-[2.4rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] transition-colors group-hover:text-[var(--color-chalk-75)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
