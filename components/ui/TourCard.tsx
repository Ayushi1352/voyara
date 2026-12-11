import Image from "next/image";
import Link from "next/link";
import type { TourItem, ToursData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  item: TourItem;
  labels: ToursData;
};

/**
 * A tour package as a white card with round corners: the photo (4:3) with the duration on a white chip at the foot.
 * Under it the place with a pin and the group size, the title in serif letters on one line, and after a thin line the
 * "from" price per person (the old price struck through) beside a round arrow. On hover the card lifts with a soft
 * shadow, the photo zooms in and the arrow turns copper.
 */
export const TourCard = ({ item, labels }: Props) => (
  <Link
    href={item.url}
    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_5rem_var(--color-shadow)] lg:rounded-[2.4rem] lg:border-[0.0625rem]"
  >
    <span className="relative block aspect-[4/3] overflow-hidden">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
      <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-[var(--color-white)] px-3 py-1.5 font-sans text-[0.75rem] font-bold text-[var(--color-ink)] lg:bottom-[1.6rem] lg:left-[1.6rem] lg:gap-[0.6rem] lg:px-[1.4rem] lg:py-[0.7rem] lg:text-[1.05rem]">
        <Icon name="PiClockBold" className="size-3.5 text-[var(--color-brand)] lg:size-[1.3rem]" />
        {fill(labels.daysLabel, { days: item.days, nights: item.days - 1 })}
      </span>
    </span>

    <span className="flex flex-1 flex-col p-4 sm:p-5 lg:p-[2.6rem]">
      <span className="flex items-center justify-between gap-3 font-sans text-[0.8rem] font-medium text-[var(--color-text-soft)] lg:text-[1.1rem]">
        <span className="flex min-w-0 items-center gap-1.5 lg:gap-[0.6rem]">
          <Icon name="PiMapPinFill" className="size-3.5 shrink-0 text-[var(--color-brand)] lg:size-[1.4rem]" />
          <span className="truncate">{item.location}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 lg:gap-[0.6rem]">
          <Icon name="PiUsersThreeBold" className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
          {fill(labels.groupLabel, { size: item.groupSize })}
        </span>
      </span>
      <span className="mt-2.5 block truncate font-display text-[1.15rem] font-semibold min-[375px]:text-[1.3rem] sm:text-[1.1rem] md:text-[1.3rem] leading-[1.15] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:mt-[1.2rem] lg:text-[2.15rem]">{item.title}</span>
      <span className="mt-auto block pt-4 lg:pt-[1.8rem]">
      <span className="flex items-end justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 lg:border-t-[0.0625rem] lg:pt-[1.6rem]">
        <span className="min-w-0">
          <span className="block font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[0.95rem]">{labels.fromLabel}</span>
          <span className="mt-0.5 flex flex-wrap items-baseline gap-x-2 lg:mt-[0.3rem] lg:gap-x-[0.8rem]">
            <span className="font-display text-[1.6rem] font-bold leading-none text-[var(--color-ink)] lg:text-[2.8rem]">
              {labels.currency}
              {formatNumber(item.price)}
            </span>
            {item.oldPrice && (
              <span className="font-sans text-[0.8rem] text-[var(--color-text-muted)] line-through lg:text-[1.1rem]">
                {labels.currency}
                {formatNumber(item.oldPrice)}
              </span>
            )}
            <span className="font-sans text-[0.78rem] text-[var(--color-text-soft)] lg:text-[1.05rem]">{labels.perPersonLabel}</span>
          </span>
        </span>
        <span
          className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-bg-tint)] text-[var(--color-ink)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[4.8rem]"
        >
          <Icon name="PiArrowUpRightBold" className="size-4 lg:size-[1.7rem]" />
          <span className="sr-only">{labels.detailsText}</span>
        </span>
      </span>
      </span>
    </span>
  </Link>
);
