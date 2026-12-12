import type { LegalData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalData;
};

/**
 * A policy page. From 1024px up a sand card on the left that stays in view while the page scrolls: the date of the last
 * update and the numbered list of parts, each a link to its part. On the right the parts one under the other: the number
 * in copper, the title in serif letters, the paragraphs and, where a part has them, the points with copper checks.
 * Phones and tablets: the date, then the parts (the list of parts is left out).
 */
export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[38rem_1fr] lg:gap-[8rem]`}>
        <aside className="rounded-3xl bg-[var(--color-bg-tint)] p-5 sm:p-6 lg:sticky lg:top-[11rem] lg:rounded-[2.4rem] lg:p-[3.2rem]">
          <p className="flex items-center gap-2 font-sans text-[0.85rem] font-semibold text-[var(--color-text-soft)] lg:gap-[0.8rem] lg:text-[1.15rem]">
            <Icon name="PiCalendarBlank" className="size-4 text-[var(--color-brand)] lg:size-[1.6rem]" />
            {data.updated}
          </p>
          <ol className="mt-5 hidden space-y-1 border-t border-[var(--color-border-strong)] pt-4 lg:block lg:border-t-[0.0625rem] lg:pt-[2rem]">
            {data.items.map((item, index) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="flex gap-[1.2rem] rounded-[1rem] px-[1.2rem] py-[0.9rem] font-sans text-[1.2rem] font-semibold text-[var(--color-ink)] transition-colors hover:bg-[var(--color-bg-card)] hover:text-[var(--color-brand)]">
                  <span className="text-[var(--color-brand)]">{String(index + 1).padStart(2, "0")}</span>
                  {item.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>
        <div className="min-w-0 space-y-8 lg:space-y-[5rem]">
          {data.items.map((item, index) => (
            <article key={item.id} id={item.id} className="scroll-mt-24 lg:scroll-mt-[11rem]">
              <h2 className="flex items-baseline gap-3 font-display text-[length:min(1.6rem,calc((100vw_-_2rem)/12))] font-semibold leading-tight text-[var(--color-ink)] lg:gap-[1.6rem] lg:text-[3.2rem]">
                <span className="font-sans text-[0.9rem] font-bold text-[var(--color-brand)] lg:text-[1.4rem]">{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </h2>
              <div className="mt-3 space-y-3 lg:mt-[1.8rem] lg:space-y-[1.6rem]">
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="font-sans text-[0.95rem] leading-[1.8] text-[var(--color-text-soft)] lg:text-[1.3rem] lg:leading-[2.3rem]">
                    {paragraph}
                  </p>
                ))}
              </div>
              {item.points && (
                <ul className="mt-4 space-y-2.5 lg:mt-[2rem] lg:space-y-[1.2rem]">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:gap-[1rem] lg:text-[1.3rem] lg:leading-[2.2rem]">
                      <Icon name="PiCheckCircleFill" className="mt-1 size-[1.05rem] shrink-0 text-[var(--color-brand)] lg:mt-[0.2rem] lg:size-[1.8rem]" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
