import Link from "next/link";
import type { ReviewsData, TestimonialItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ReviewsData;
  /** every review (the home page testimonials' list) */
  items?: TestimonialItem[];
  tone?: keyof typeof toneClass;
};

/**
 * The testimonials page. From 1024px up a summary card on the left that stays in view while the page scrolls: the
 * heading, the average rating in large serif numbers with the stars, a bar per star count showing its share of the
 * reviews, and the copper "Write to us" button. On the right every review card two in a row. Phones and tablets: the
 * summary, then the reviews.
 */
export const Reviews = ({ data, items = [], tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[44rem_1fr] lg:gap-[5rem]`}>
        <div data-reveal className="rounded-3xl bg-[var(--color-bg-tint)] p-6 sm:p-8 lg:sticky lg:top-[11rem] lg:rounded-[2.8rem] lg:p-[4rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div className="mt-6 flex items-center gap-4 border-t border-[var(--color-border-strong)] pt-6 lg:mt-[3.2rem] lg:gap-[2rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
            <p className="font-display text-[3.4rem] font-bold leading-none text-[var(--color-ink)] lg:text-[7.2rem]">{data.rating.toFixed(1)}</p>
            <div>
              <Stars count={data.rating} className="size-5 lg:size-[1.9rem]" />
              <p className="mt-1.5 font-sans text-[0.85rem] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.15rem]">{data.ratingText}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2.5 lg:mt-[2.8rem] lg:space-y-[1.2rem]">
            {data.breakdown.map((row) => (
              <li key={row.id} className="flex items-center gap-3 font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:gap-[1.4rem] lg:text-[1.15rem]">
                <span className="flex w-8 shrink-0 items-center gap-1 lg:w-[4rem] lg:gap-[0.4rem]">
                  {row.stars}
                  <Icon name="PiStarFill" className="size-3.5 text-[var(--color-gold)] lg:size-[1.3rem]" />
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-border)] lg:h-[0.8rem]">
                  <span className="block h-full rounded-full bg-[var(--color-brand)]" style={{ width: `${row.percent}%` }} />
                </span>
                <span className="w-10 shrink-0 text-right text-[var(--color-text-soft)] lg:w-[4.4rem]">{row.percent}%</span>
              </li>
            ))}
          </ul>
          <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-7 w-full lg:mt-[3.6rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:gap-[2.4rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 2) * 90} className="min-w-0">
              <ReviewCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
