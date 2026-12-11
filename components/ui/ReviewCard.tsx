import Image from "next/image";
import type { TestimonialItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Stars } from "@/components/ui/Stars";

type Props = {
  item: TestimonialItem;
};

/**
 * One traveller's review on a white card with round corners: the gold stars and a large copper quote mark, the words in
 * serif italics, then after a thin line the traveller's photo, name and city, with the trip they took on a small chip below.
 * On hover the card lifts with a soft shadow.
 */
export const ReviewCard = ({ item }: Props) => (
  <figure className="flex h-full flex-col rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_2rem_4.4rem_var(--color-shadow-soft)] sm:p-6 lg:rounded-[2.4rem] lg:border-[0.0625rem] lg:p-[3.2rem]">
    <div className="flex items-start justify-between gap-3">
      <Stars count={item.stars} />
      <Icon name="PiQuotesFill" className="size-8 text-[var(--color-brand)] lg:size-[4rem]" />
    </div>
    <blockquote className="mt-3 flex-1 font-display text-[1.2rem] font-medium italic leading-[1.5] text-[var(--color-ink)] lg:mt-[1.6rem] lg:text-[1.85rem] lg:leading-[2.8rem]">“{item.text}”</blockquote>
    <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[2.8rem] lg:gap-[1.4rem] lg:border-t-[0.0625rem] lg:pt-[2.4rem]">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-full lg:size-[5.6rem]">
        <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 5vw, 48px" className="object-cover" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-sans text-[0.95rem] font-bold text-[var(--color-ink)] lg:text-[1.35rem]">{item.name}</span>
        <span className="block truncate font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{item.role}</span>
        <span className="mt-2 inline-block max-w-full truncate rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.7rem] font-bold text-[var(--color-brand-deep)] lg:mt-[0.8rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1rem]">
          {item.trip}
        </span>
      </span>
    </figcaption>
  </figure>
);
