"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { GalleryData, GalleryItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkButtonClass, pillClass, pillRow, sectionSpace, toneClass } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: GalleryData;
  /** the photos, when they come from another variant (the home page uses the gallery page's) */
  items?: GalleryItem[];
  /** how many photos to show (the home page shows a few) */
  limit?: number;
  tone?: keyof typeof toneClass;
};

/** The round controls of the photo viewer: frosted, white on hover */
const viewerButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-white-20)] bg-[var(--color-white-12)] text-[var(--color-white)] backdrop-blur-md transition-colors hover:bg-[var(--color-white)] hover:text-[var(--color-ink)] lg:size-[5.6rem] lg:border-[0.0625rem]";

/** The photo grid for each screen size: two columns on phones, three on tablets, four from 1024px up */
const layouts = [
  { columns: 2, className: "grid grid-cols-2 md:hidden" },
  { columns: 3, className: "hidden md:grid md:grid-cols-3 lg:hidden" },
  { columns: 4, className: "hidden lg:grid lg:grid-cols-4" },
];

/**
 * Shares the photos between the columns so they end up about as tall: the tall photos first, each to the shortest
 * column, then the wide ones; each column keeps the photos in their list order. Each photo keeps its place in the list,
 * for the viewer.
 */
const splitColumns = (photos: GalleryItem[], count: number) => {
  const columns = Array.from({ length: count }, () => ({ height: 0, photos: [] as { item: GalleryItem; index: number }[] }));
  const byHeight = photos.map((item, index) => ({ item, index })).sort((a, b) => Number(b.item.tall ?? false) - Number(a.item.tall ?? false));
  for (const photo of byHeight) {
    const shortest = columns.reduce((low, column) => (column.height < low.height ? column : low));
    shortest.photos.push(photo);
    shortest.height += photo.item.tall ? 4 / 3 : 3 / 4;
  }
  return columns.map((column) => column.photos.sort((a, b) => a.index - b.index));
};

/**
 * Photos from our travellers: the heading centred, the pills by kind of place ("All" first), then the photos in columns
 * (four from 1024px up, three on tablets, two on phones), tall and wide photos mixed. Every column ends on the same
 * line: the photos of a shorter column stretch a little to fill it. On hover a
 * photo zooms in and a green shade rises with its title, place and a round "open" mark. A click opens the photo large
 * over a dark green screen with its title, the count ("3 / 12"), previous / next buttons (also the arrow keys) and a
 * close button (also Escape). The home page shows only the first photos, without the pills, and a button to the full
 * gallery under them.
 */
export const Gallery = ({ data, items, limit, tone = "main" }: Props) => {
  const [active, setActive] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const photos = (items ?? data?.items ?? []).slice(0, limit);
  const shown = active === "all" ? photos : photos.filter((item) => item.category === active);
  const count = shown.length;

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((current) => (current === null ? null : (current + 1) % count));
      if (event.key === "ArrowLeft") setOpen((current) => (current === null ? null : (current - 1 + count) % count));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, count]);

  if (!data) return null;
  const pills = data.filters ? [{ id: "all", label: data.allLabel ?? "" }, ...data.filters] : [];
  const current = open === null ? null : shown[open];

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
        {layouts.map((layout) => (
          <div key={layout.columns} className={`${layout.className} mt-6 gap-3 sm:gap-4 lg:mt-[3.2rem] lg:gap-[2rem]`}>
            {splitColumns(shown, layout.columns).map((column, columnIndex) => (
              <ul key={columnIndex} className="flex min-w-0 flex-col gap-3 sm:gap-4 lg:gap-[2rem]">
                {column.map(({ item, index }) => (
                  <li key={item.id} className={`flex grow transition-opacity duration-500 starting:opacity-0 ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                    <button
                      type="button"
                      onClick={() => setOpen(index)}
                      aria-label={`${data.openLabel}: ${item.title}`}
                      className="group relative block w-full overflow-hidden rounded-2xl lg:rounded-[2rem]"
                    >
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 23vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                      <span className="absolute inset-0 flex flex-col justify-end bg-[linear-gradient(0deg,var(--color-ink-deep-90)_0%,var(--color-ink-deep-0)_60%)] p-3 text-left opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-[2.2rem]">
                        <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] lg:right-[1.6rem] lg:top-[1.6rem] lg:size-[4.4rem]">
                          <Icon name="PiArrowsOutSimpleBold" className="size-4 lg:size-[1.7rem]" />
                        </span>
                        <span className="block font-display text-[1.1rem] font-semibold leading-tight text-[var(--color-white)] lg:text-[2rem]">{item.title}</span>
                        <span className="mt-0.5 block font-sans text-[0.75rem] text-[var(--color-chalk-75)] lg:mt-[0.4rem] lg:text-[1.1rem]">{item.place}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
        {data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:mt-[4rem]">
            <Link href={data.buttonUrl} className={`${darkButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        )}
      </div>

      {current && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-50 flex flex-col bg-[var(--color-ink-deep-95)] p-4 transition-opacity duration-300 starting:opacity-0 sm:p-6 lg:p-[4rem]">
          <div className="flex items-center justify-between gap-4">
            <p className="min-w-0 font-sans text-[0.85rem] font-semibold text-[var(--color-chalk-75)] lg:text-[1.2rem]">{fill(data.counterLabel, { current: open + 1, total: count })}</p>
            <button type="button" onClick={() => setOpen(null)} aria-label={data.closeLabel} className={viewerButton}>
              <Icon name="PiXBold" className="size-5 lg:size-[2rem]" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center gap-3 py-4 lg:gap-[3rem] lg:py-[3rem]">
            <button type="button" onClick={() => setOpen((open - 1 + count) % count)} aria-label={data.previousLabel} className={`${viewerButton} max-sm:hidden`}>
              <Icon name="PiArrowLeftBold" className="size-5 lg:size-[2rem]" />
            </button>
            <div className="relative size-full min-w-0">
              <Image key={current.id} src={current.image} alt={current.imageAlt} fill sizes="90vw" className="object-contain transition-opacity duration-500 starting:opacity-0" />
            </div>
            <button type="button" onClick={() => setOpen((open + 1) % count)} aria-label={data.nextLabel} className={`${viewerButton} max-sm:hidden`}>
              <Icon name="PiArrowRightBold" className="size-5 lg:size-[2rem]" />
            </button>
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-center">
            <p className="min-w-0 text-center">
              <span className="block font-display text-[1.4rem] font-semibold text-[var(--color-white)] lg:text-[2.6rem]">{current.title}</span>
              <span className="block font-sans text-[0.82rem] text-[var(--color-chalk-75)] lg:text-[1.2rem]">{current.place}</span>
            </p>
            <div className="flex gap-2 sm:hidden">
              <button type="button" onClick={() => setOpen((open - 1 + count) % count)} aria-label={data.previousLabel} className={viewerButton}>
                <Icon name="PiArrowLeftBold" className="size-5" />
              </button>
              <button type="button" onClick={() => setOpen((open + 1) % count)} aria-label={data.nextLabel} className={viewerButton}>
                <Icon name="PiArrowRightBold" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
