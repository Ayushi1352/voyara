"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { HotelItem, HotelsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkButtonClass, lightOutlineButtonClass, pillClass, pillRow, sectionSpace, toneClass } from "@/components/ui/classes";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  data?: HotelsData;
  /** the stays, when they come from another variant (the home page uses the hotels page's) */
  items?: HotelItem[];
  /** how many stays to show (the home page shows a few) */
  limit?: number;
  /** whether to show image chips (type, rating) and star icons */
  showMeta?: boolean;
  /** optional override for the card action button URL */
  buttonUrl?: string;
  tone?: keyof typeof toneClass;
};

/**
 * Hand-picked stays: the heading centred, the pills by kind of stay ("All" first), then the stays as white cards three
 * in a row from 1024px up (two on tablets, one on phones). Each: the photo (4:3) with the kind of stay on a white chip
 * and the guest score on a deep green chip, the hotel's stars, the name in serif letters, the place, the amenities as
 * small icons with their names, and after a thin line the price per night beside the outlined "Enquire" button.
 * The home page shows only the first stays, without the pills, and a button to every hotel under them.
 */
export const Hotels = ({ data, items, limit, showMeta = true, buttonUrl, tone = "main" }: Props) => {
  const [active, setActive] = useState("all");
  if (!data) return null;

  const stays = (items ?? data.items ?? []).slice(0, limit);
  const pills = data.filters ? [{ id: "all", label: data.allLabel ?? "" }, ...data.filters] : [];
  const shown = active === "all" ? stays : stays.filter((item) => item.type === active);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        {pills.length > 0 && (
          <div role="group" aria-label={data.filterLabel} className={`${pillRow} mt-7 lg:mt-[3.6rem]`}>
            {pills.map((pill) => (
              <button key={pill.id} type="button" aria-pressed={pill.id === active} onClick={() => setActive(pill.id)} className={pillClass(pill.id === active)}>
                {pill.label}
              </button>
            ))}
          </div>
        )}
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {shown.map((item) => (
            <li
              key={item.id}
              className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-[transform,box-shadow,opacity] duration-500 starting:opacity-0 hover:-translate-y-1.5 hover:shadow-[0_2.4rem_5rem_var(--color-shadow)] lg:rounded-[2.4rem] lg:border-[0.0625rem]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                {showMeta && (
                  <>
                    <span className="absolute left-3 top-3 rounded-full bg-[var(--color-white)] px-3 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-ink)] lg:left-[1.6rem] lg:top-[1.6rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1rem]">
                      {item.typeLabel}
                    </span>
                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[var(--color-ink)] px-2.5 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-white)] lg:right-[1.6rem] lg:top-[1.6rem] lg:gap-[0.4rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                      <Icon name="PiStarFill" className="size-3 text-[var(--color-gold)] lg:size-[1.2rem]" />
                      {item.rating.toFixed(1)}
                      <span className="font-medium text-[var(--color-chalk-75)]">{fill(data.reviewsLabel, { count: formatNumber(item.reviews) })}</span>
                    </span>
                  </>
                )}
              </div>
              <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-[2.6rem]">
                {showMeta && (
                  <span className="flex gap-0.5 lg:gap-[0.2rem]" aria-hidden="true">
                    {Array.from({ length: item.stars }, (_, index) => (
                      <Icon key={index} name="PiStarFill" className="size-3.5 text-[var(--color-gold)] lg:size-[1.3rem]" />
                    ))}
                  </span>
                )}
                <h3 className={`font-display text-[1.45rem] font-semibold leading-[1.15] text-[var(--color-ink)] lg:text-[2.4rem] ${showMeta ? "mt-2 lg:mt-[1rem]" : ""}`}>{item.name}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 font-sans text-[0.8rem] font-medium text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:gap-[0.6rem] lg:text-[1.1rem]">
                  <Icon name="PiMapPinFill" className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
                  {item.location}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2 lg:mt-[2rem] lg:gap-[0.8rem]">
                  {item.amenities.map((amenity) => (
                    <li key={amenity.id} className="flex items-center gap-1.5 rounded-full bg-[var(--color-bg-tint)] px-2.5 py-1 font-sans text-[0.72rem] font-semibold text-[var(--color-ink)] lg:gap-[0.6rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1rem]">
                      <Icon name={amenity.icon} className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
                      {amenity.label}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 lg:pt-[2.2rem]">
                  <div className="flex items-end justify-between gap-3 border-t border-[var(--color-border)] pt-4 lg:border-t-[0.0625rem] lg:pt-[2rem]">
                    <p className="min-w-0">
                      <span className="block font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[0.95rem]">{data.fromLabel}</span>
                      <span className="mt-0.5 flex items-baseline gap-1.5 lg:mt-[0.3rem] lg:gap-[0.6rem]">
                        <span className="font-display text-[1.6rem] font-bold leading-none text-[var(--color-ink)] lg:text-[2.8rem]">
                          {data.currency}
                          {formatNumber(item.price)}
                        </span>
                        <span className="font-sans text-[0.78rem] text-[var(--color-text-soft)] lg:text-[1.05rem]">{data.nightLabel}</span>
                      </span>
                    </p>
                    <Link href={buttonUrl ?? item.url} className={`${lightOutlineButtonClass} h-10 shrink-0 gap-1.5 rounded-full px-4 text-[0.82rem] lg:h-[4.6rem] lg:gap-[0.8rem] lg:px-[2.2rem] lg:text-[1.15rem]`}>
                      {data.buttonText}
                      <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.3rem]`} />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        {data.moreText && data.moreUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:mt-[4rem]">
            <Link href={data.moreUrl} className={`${darkButtonClass} ${buttonSize}`}>
              {data.moreText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
