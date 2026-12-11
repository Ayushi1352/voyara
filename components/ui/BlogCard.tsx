import Image from "next/image";
import Link from "next/link";
import type { BlogItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: BlogItem;
  readMoreText: string;
};

/**
 * A travel story as a white card with round corners: the photo (14:9) with the category on a white chip, then the date
 * and the reading time, the title in serif letters, two lines of the text and the copper "Read story" link. On hover the
 * card lifts, the photo zooms in and the title turns copper.
 */
export const BlogCard = ({ item, readMoreText }: Props) => (
  <Link
    href={item.url}
    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_5rem_var(--color-shadow)] lg:rounded-[2.4rem] lg:border-[0.0625rem]"
  >
    <span className="relative block aspect-[14/9] overflow-hidden">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
      <span className="absolute left-3 top-3 rounded-full bg-[var(--color-white)] px-3 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-brand-deep)] lg:left-[1.6rem] lg:top-[1.6rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1rem]">
        {item.category}
      </span>
    </span>
    <span className="flex flex-1 flex-col p-4 sm:p-5 lg:p-[2.6rem]">
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[0.78rem] font-medium text-[var(--color-text-muted)] lg:gap-x-[2rem] lg:text-[1.05rem]">
        <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
          <Icon name="PiCalendarBlank" className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
          {item.date}
        </span>
        <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
          <Icon name="PiClockBold" className="size-3.5 text-[var(--color-brand)] lg:size-[1.3rem]" />
          {item.readTime}
        </span>
      </span>
      <span className="mt-2.5 block font-display text-[1.4rem] font-semibold leading-[1.2] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:mt-[1.2rem] lg:text-[2.3rem]">{item.title}</span>
      <span className="mt-2 line-clamp-2 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.excerpt}</span>
      <span className="mt-auto flex items-center gap-1.5 pt-4 font-sans text-[0.88rem] font-bold text-[var(--color-brand)] lg:gap-[0.6rem] lg:pt-[2rem] lg:text-[1.2rem]">
        {readMoreText}
        <Icon name="PiArrowRightBold" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.3rem]" />
      </span>
    </span>
  </Link>
);
