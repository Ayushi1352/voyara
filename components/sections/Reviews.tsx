import Image from "next/image";
import Link from "next/link";
import type { ReviewsData, TestimonialItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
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
 * The testimonials page. First a deep green band: the heading on the left, the average rating in large serif numbers with
 * the stars in the middle between thin lines, and on the right a bar per star count showing its share of the reviews with
 * the copper "Share your story" button. Under it every review on the same card: on the left a sand panel with the
 * traveller's large round photo, name, city and the stars; on the right a copper quote mark, the trip on a copper chip and
 * the words in serif italics. Two cards side by side from 1024px up; tablets one under the other, the panel still on the
 * left; phones the panel on top, the photo beside the name.
 */
export const Reviews = ({ data, items = [], tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="grid gap-7 rounded-3xl bg-[var(--color-ink)] p-6 sm:p-8 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-0 lg:rounded-[2.8rem] lg:px-[5.6rem] lg:py-[4.8rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="lg:pr-[5.6rem]" />
          <div className="flex items-center gap-4 border-y border-[var(--color-chalk-14)] py-6 lg:flex-col lg:gap-[1.2rem] lg:self-stretch lg:justify-center lg:border-x-[0.0625rem] lg:border-y-0 lg:px-[5.6rem] lg:py-0 lg:text-center">
            <p className="font-display text-[3.6rem] font-bold leading-none text-[var(--color-white)] lg:text-[9.6rem]">{data.rating.toFixed(1)}</p>
            <div className="lg:flex lg:flex-col lg:items-center">
              <Stars count={data.rating} className="size-5 lg:size-[2rem]" />
              <p className="mt-1.5 font-sans text-[0.85rem] text-[var(--color-chalk-75)] lg:mt-[0.8rem] lg:text-[1.15rem]">{data.ratingText}</p>
            </div>
          </div>
          <div className="min-w-0 lg:pl-[5.6rem]">
            <ul className="space-y-2.5 lg:space-y-[1.2rem]">
              {data.breakdown.map((row) => (
                <li key={row.id} className="flex items-center gap-3 font-sans text-[0.85rem] font-semibold text-[var(--color-white)] lg:gap-[1.4rem] lg:text-[1.15rem]">
                  <span className="flex w-8 shrink-0 items-center gap-1 lg:w-[4rem] lg:gap-[0.4rem]">
                    {row.stars}
                    <Icon name="PiStarFill" className="size-3.5 text-[var(--color-gold)] lg:size-[1.3rem]" />
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-chalk-14)] lg:h-[0.8rem]">
                    <span className="block h-full rounded-full bg-[var(--color-brand-light)]" style={{ width: `${row.percent}%` }} />
                  </span>
                  <span className="w-10 shrink-0 text-right text-[var(--color-chalk-75)] lg:w-[4.4rem]">{row.percent}%</span>
                </li>
              ))}
            </ul>
            <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 w-full sm:w-auto lg:mt-[2.8rem]`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </div>

        <ul className="mt-6 grid gap-5 lg:mt-[4rem] lg:grid-cols-2 lg:gap-[2.4rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 2) * 90} className="min-w-0">
              <figure className="grid h-full overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_2rem_4.4rem_var(--color-shadow-soft)] sm:grid-cols-[12rem_1fr] lg:grid-cols-[19rem_1fr] lg:rounded-[2.4rem] lg:border-[0.0625rem]">
                <figcaption className="flex items-center gap-3 bg-[var(--color-bg-tint)] p-5 sm:flex-col sm:justify-center sm:gap-0 sm:text-center lg:px-[2rem] lg:py-[3.2rem]">
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-4 ring-[var(--color-bg-card)] sm:size-20 lg:size-[9.6rem] lg:ring-[0.5rem]">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 8vw, 80px" className="object-cover" />
                  </span>
                  <span className="min-w-0 sm:mt-3 sm:flex sm:w-full sm:flex-col sm:items-center lg:mt-[1.6rem]">
                    <span className="block max-w-full break-words font-sans text-[0.98rem] font-bold leading-snug text-[var(--color-ink)] lg:text-[1.35rem]">{item.name}</span>
                    <span className="block max-w-full truncate font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{item.role}</span>
                    <span className="mt-2 block lg:mt-[1.2rem]">
                      <Stars count={item.stars} />
                    </span>
                  </span>
                </figcaption>
                <div className="flex min-w-0 flex-col p-5 sm:p-6 lg:p-[3.2rem]">
                  <div className="flex items-center justify-between gap-3">
                    <Icon name="PiQuotesFill" className="size-8 shrink-0 text-[var(--color-brand)] lg:size-[4rem]" />
                    <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-brand-deep)] lg:gap-[0.6rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1rem]">
                      <Icon name="PiAirplaneTilt" className="size-3.5 shrink-0 lg:size-[1.3rem]" />
                      <span className="truncate">{item.trip}</span>
                    </span>
                  </div>
                  <blockquote className="mt-3 flex flex-1 items-center font-display text-[1.2rem] font-medium italic leading-[1.5] text-[var(--color-ink)] lg:mt-[1.6rem] lg:text-[1.75rem] lg:leading-[2.7rem]">“{item.text}”</blockquote>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
