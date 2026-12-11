"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import type { TourDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { fill, formatNumber } from "@/components/ui/text";

type Props = {
  data?: TourDetailData;
};

/** The title of each part of the tour's story */
const partTitle = "font-display text-[1.7rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[3.2rem]";

/**
 * One tour package.
 * At the top the category chip, the serif title and the place; then the photos: a large one on the left and four smaller
 * ones two by two on the right from 1024px up (phones and tablets: the large one and the four in a row under it).
 * Then from 1024px up two columns. On the left: the key facts as sand cards in a row; the overview with its highlights;
 * and the day-by-day plan as a line of numbered days that open one at a time (meals and stay on small chips). On the right a white booking card that stays in view: the
 * price per person over the old price and the saving, a few short points with icons, the copper button to the booking
 * page and a note, and under the card a deep green help card with the phone. Phones and tablets: the booking card after
 * the plan.
 */
export const TourDetail = ({ data }: Props) => {
  const id = useId();
  const [openDay, setOpenDay] = useState(0);
  if (!data) return null;
  const book = data.booking;
  const [main, ...more] = data.gallery;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="min-w-0">
          <span className="inline-block rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-brand-deep)] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">{data.category}</span>
          <h2 className="mt-3 break-words font-display text-[length:clamp(1.9rem,7.6vw,2.4rem)] font-semibold leading-[1.1] text-[var(--color-ink)] md:text-[2.9rem] lg:mt-[1.6rem] lg:text-[5.2rem]">{data.title}</h2>
          <p className="mt-2 flex items-center gap-1.5 font-sans text-[0.9rem] font-medium text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:gap-[0.6rem] lg:text-[1.3rem]">
            <Icon name="PiMapPinFill" className="size-4 text-[var(--color-brand)] lg:size-[1.6rem]" />
            {data.location}
          </p>
        </div>

        {main && (
          <div data-reveal className="mt-6 grid grid-cols-4 gap-2 sm:gap-3 lg:mt-[3.6rem] lg:h-[56rem] lg:grid-rows-2 lg:gap-[1.6rem]">
            <div className="relative col-span-4 aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:rounded-[2.4rem]">
              <Image src={main.image} alt={main.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            {more.map((photo) => (
              <div key={photo.id} className="relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl lg:aspect-auto lg:rounded-[2.4rem]">
                <Image src={photo.image} alt={photo.imageAlt} fill sizes="(min-width: 1024px) 25vw, 25vw" className="object-cover transition-transform duration-[1200ms] hover:scale-110" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 grid items-start gap-8 lg:mt-[5rem] lg:grid-cols-[1fr_46rem] lg:gap-[6rem]">
          <div className="min-w-0 space-y-9 lg:space-y-[5.6rem]">
            <dl data-reveal className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-[1.6rem]">
              {data.facts.map((fact) => (
                <div key={fact.id} className="min-w-0 rounded-2xl bg-[var(--color-bg-tint)] p-4 lg:rounded-[1.8rem] lg:p-[2.2rem]">
                  <Icon name={fact.icon} className="size-6 text-[var(--color-brand)] lg:size-[2.6rem]" />
                  <dt className="mt-2 font-sans text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:mt-[1.2rem] lg:text-[0.95rem]">{fact.label}</dt>
                  <dd className="mt-0.5 font-display text-[1.15rem] font-semibold leading-tight text-[var(--color-ink)] lg:mt-[0.4rem] lg:text-[1.8rem]">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div data-reveal>
              <h3 className={partTitle}>{data.overview.title}</h3>
              <p className="mt-3 font-sans text-[0.98rem] leading-[1.8] text-[var(--color-text-soft)] lg:mt-[1.6rem] lg:text-[1.35rem] lg:leading-[2.4rem]">{data.overview.text}</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-x-[3rem] lg:gap-y-[1.6rem]">
                {data.overview.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 font-sans text-[0.92rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.25rem]">
                    <Icon name="PiStarFourFill" className="mt-0.5 size-4 shrink-0 text-[var(--color-brand)] lg:mt-[0.1rem] lg:size-[1.7rem]" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal>
              <h3 className={partTitle}>{data.itinerary.title}</h3>
              <ol className="mt-5 lg:mt-[3.2rem]">
                {data.itinerary.items.map((day, index) => {
                  const isOpen = index === openDay;
                  const isLast = index === data.itinerary.items.length - 1;
                  return (
                    <li key={day.id} className="relative flex gap-4 lg:gap-[2.4rem]">
                      {!isLast && <span aria-hidden="true" className="absolute bottom-0 left-[1.4rem] top-0 w-px bg-[var(--color-border-strong)] lg:left-[2.6rem] lg:w-[0.0625rem]" />}
                      <span
                        className={`relative grid size-[2.8rem] shrink-0 place-items-center rounded-full font-sans text-[0.8rem] font-bold transition-colors lg:size-[5.2rem] lg:text-[1.3rem] ${
                          isOpen ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className={`min-w-0 flex-1 ${isLast ? "" : "pb-5 lg:pb-[2.4rem]"}`}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${id}-day-${day.id}`}
                          onClick={() => setOpenDay(isOpen ? -1 : index)}
                          className="flex w-full items-start justify-between gap-3 pt-1 text-left lg:gap-[2rem] lg:pt-[0.8rem]"
                        >
                          <span className="min-w-0">
                            <span className="block font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[var(--color-brand)] lg:text-[1rem]">{day.day}</span>
                            <span className="mt-0.5 block font-display text-[1.3rem] font-semibold leading-tight text-[var(--color-ink)] lg:mt-[0.4rem] lg:text-[2.2rem]">{day.title}</span>
                          </span>
                          <Icon name="PiCaretDownBold" className={`mt-1 size-4 shrink-0 text-[var(--color-ink)] transition-transform duration-300 lg:mt-[1rem] lg:size-[1.6rem] ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        <div id={`${id}-day-${day.id}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                          <div className="overflow-hidden">
                            <p className="pt-2.5 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-text-soft)] lg:pt-[1.2rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{day.text}</p>
                            <p className="flex flex-wrap gap-2 pt-3 lg:gap-[1rem] lg:pt-[1.6rem]">
                              <span className="flex items-center gap-1.5 rounded-full bg-[var(--color-bg-tint)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-ink)] lg:gap-[0.6rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                                <Icon name="PiForkKnife" className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
                                {day.meals}
                              </span>
                              <span className="flex items-center gap-1.5 rounded-full bg-[var(--color-bg-tint)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-ink)] lg:gap-[0.6rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                                <Icon name="PiBed" className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
                                {day.stay}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <aside className="grid gap-5 lg:sticky lg:top-[11rem] lg:gap-[2.4rem]">
            <div data-reveal className="min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 shadow-[0_2rem_5rem_var(--color-shadow-soft)] sm:p-7 lg:rounded-[2.8rem] lg:border-[0.0625rem] lg:p-[4rem]">
              <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] pb-5 lg:border-b-[0.0625rem] lg:pb-[2.8rem]">
                <p className="min-w-0">
                  <span className="block font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[0.95rem]">{book.fromLabel}</span>
                  <span className="mt-1 flex flex-wrap items-baseline gap-x-2 lg:mt-[0.4rem] lg:gap-x-[0.8rem]">
                    <span className="font-display text-[2.2rem] font-bold leading-none text-[var(--color-ink)] lg:text-[4.4rem]">
                      {book.currency}
                      {formatNumber(book.price)}
                    </span>
                    <span className="font-sans text-[0.85rem] text-[var(--color-text-muted)] line-through lg:text-[1.2rem]">
                      {book.currency}
                      {formatNumber(book.oldPrice)}
                    </span>
                  </span>
                  <span className="mt-1 block font-sans text-[0.8rem] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.1rem]">{book.perPersonLabel}</span>
                </p>
                <span className="shrink-0 rounded-full bg-[var(--color-sea-soft)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-sea)] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                  {fill(book.saveLabel, { amount: `${book.currency}${formatNumber(book.oldPrice - book.price)}` })}
                </span>
              </div>
              <ul className="mt-5 grid gap-3.5 lg:mt-[2.8rem] lg:gap-[1.8rem]">
                {book.points.map((point) => (
                  <li key={point.id} className="flex items-center gap-3 font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] lg:gap-[1.4rem] lg:text-[1.3rem]">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[4.4rem]">
                      <Icon name={point.icon} className="size-[1.1rem] lg:size-[2rem]" />
                    </span>
                    {point.text}
                  </li>
                ))}
              </ul>
              <Link href={book.button.url} className={`${buttonClass} ${buttonSize} mt-6 w-full lg:mt-[3.2rem]`}>
                {book.button.text}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
              <p className="mt-4 flex items-start gap-2 font-sans text-[0.8rem] leading-[1.55] text-[var(--color-text-soft)] lg:mt-[2rem] lg:gap-[0.8rem] lg:text-[1.1rem]">
                <Icon name="PiShieldCheck" className="mt-0.5 size-4 shrink-0 text-[var(--color-sea)] lg:mt-[0.1rem] lg:size-[1.6rem]" />
                {book.note}
              </p>
            </div>
            <a
              data-reveal
              href={book.help.url}
              {...external(book.help.url)}
              className="group flex items-center gap-4 rounded-3xl bg-[var(--color-ink)] p-5 transition-colors hover:bg-[var(--color-brand)] lg:gap-[2rem] lg:rounded-[2.4rem] lg:p-[3.2rem]"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] transition-colors group-hover:bg-[var(--color-white)] group-hover:text-[var(--color-brand)] lg:size-[6rem]">
                <Icon name={book.help.icon} className="size-6 lg:size-[2.8rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-sans text-[0.8rem] text-[var(--color-chalk-75)] lg:text-[1.15rem]">{book.help.title}</span>
                <span className="block font-display text-[1.45rem] font-semibold text-[var(--color-white)] lg:text-[2.4rem]">{book.help.text}</span>
              </span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};
