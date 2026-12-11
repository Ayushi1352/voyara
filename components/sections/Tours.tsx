"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { OptionItem, TourItem, ToursData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TourCard } from "@/components/ui/TourCard";
import { buttonArrow, buttonSize, container, darkButtonClass, pillClass, pillRow, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ToursData;
  /** every tour package (the home page section's list) */
  items?: TourItem[];
  /** the kinds of tour (the home page section's pills) */
  filters?: OptionItem[];
  tone?: keyof typeof toneClass;
};

/** Cards on the home page, and on one page of the tours page: two rows of three from 1024px up */
const PER_PAGE = 6;

/**
 * Tour packages as cards (see TourCard), three in a row from 1024px up, two on tablets, one on phones.
 * The home page: the heading on the left, the pills by kind of tour under it ("All" first; one row that scrolls
 * sideways on phones), six cards of the chosen kind and the green "View all tours" button.
 * The tours page (with `pagination`): centred heading, the pills under it and every tour of the chosen kind
 * `PER_PAGE` at a time with the page numbers under them.
 * A tour page (with `tourIds`): the heading and the three tours it names, no pills.
 */
export const Tours = ({ data, items = [], filters = [], tone = "main" }: Props) => {
  const [active, setActive] = useState("all");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  if (!data) return null;

  const related = data.tourIds?.map((id) => items.find((item) => item.id === id)).filter((item): item is TourItem => Boolean(item));
  const pills = [{ id: "all", label: data.allLabel ?? "" }, ...filters];
  const shown = related ?? (active === "all" ? items : items.filter((item) => item.category === active));
  const pageCount = data.pagination ? Math.max(1, Math.ceil(shown.length / PER_PAGE)) : 1;
  const current = Math.min(page, pageCount);
  const visible = related ?? shown.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pillGroup = (
    <div
      ref={top}
      role="group"
      aria-label={data.filterLabel}
      className={`${pillRow} scroll-mt-28 lg:scroll-mt-[14rem] ${data.pagination ? "mt-7 lg:mt-[3.6rem]" : "mt-6 sm:!justify-start lg:mt-[3.2rem]"}`}
    >
      {pills.map((pill) => (
        <button
          key={pill.id}
          type="button"
          aria-pressed={pill.id === active}
          onClick={() => {
            setActive(pill.id);
            setPage(1);
          }}
          className={pillClass(pill.id === active)}
        >
          {pill.label}
        </button>
      ))}
    </div>
  );

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        {data.pagination ? (
          <>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
            {pillGroup}
          </>
        ) : (
          <>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            {!related && pillGroup}
          </>
        )}

        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {visible.map((item, index) => (
            <li key={item.id} data-reveal={related ? "" : undefined} data-reveal-delay={index * 90} className="min-w-0 transition-opacity duration-500 starting:opacity-0">
              <TourCard item={item} labels={data} />
            </li>
          ))}
        </ul>

        {data.pagination && <Pagination data={data.pagination} current={current} count={pageCount} onChange={goTo} />}
        {data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:mt-[4rem]">
            <Link href={data.buttonUrl} className={`${darkButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
