"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ExperienceItem, ExperiencesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace, toneClass } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: ExperiencesData;
  /** every travel style (the home page section's list) */
  items?: ExperienceItem[];
  /** the experiences page shows each style as a row on a light band */
  layout?: "panels" | "rows";
  tone?: keyof typeof toneClass;
};

/**
 * Travel styles (honeymoon, adventure, family…).
 * "panels" (the home page, on the deep green band): the heading centred in white, then from 1024px up six tall photo
 * panels side by side; the open one is three times as wide and shows its text, the number of tours and a copper link,
 * the others only their title (written upwards) and icon. Pointing at a panel (or moving to it with the keyboard) opens it.
 * Phones and tablets: the panels as full-width cards in a responsive grid (one column on phones, two on tablets), each open.
 * "rows" (the experiences page): each style as a row, photo and text side by side, the side of the photo changing
 * from row to row from 1024px up: a copper icon, the title, the text, the points with checks and the copper button.
 */
export const Experiences = ({ data, items = [], layout = "panels", tone = "main" }: Props) => {
  const [open, setOpen] = useState(0);
  if (!data) return null;

  if (layout === "rows") {
    return (
      <section className={`${toneClass[tone]} ${sectionSpace}`}>
        <div className={container}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
          <ul className="mt-8 space-y-10 lg:mt-[4.4rem] lg:space-y-[4.8rem]">
            {items.map((item, index) => (
              <li key={item.id} className={`grid items-center gap-6 lg:gap-[7rem] ${index % 2 ? "lg:grid-cols-[1fr_60rem]" : "lg:grid-cols-[60rem_1fr]"}`}>
                <div data-reveal className={`relative aspect-[4/3] overflow-hidden rounded-3xl lg:aspect-[16/10] lg:rounded-[2.8rem] ${index % 2 ? "lg:order-last" : ""}`}>
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-[var(--color-white)] px-3.5 py-1.5 font-sans text-[0.78rem] font-bold text-[var(--color-ink)] lg:left-[2.4rem] lg:top-[2.4rem] lg:px-[1.6rem] lg:py-[0.8rem] lg:text-[1.1rem]">
                    {fill(data.toursLabel, { count: item.tours })}
                  </span>
                </div>
                <div data-reveal className="min-w-0">
                  <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[6.4rem]">
                    <Icon name={item.icon} className="size-6 lg:size-[3rem]" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.9rem] font-semibold leading-tight text-[var(--color-ink)] lg:mt-[2.4rem] lg:text-[3.8rem]">{item.title}</h3>
                  <p className="mt-3 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1.6rem] lg:text-[1.3rem] lg:leading-[2.2rem]">{item.text}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-[1.4rem]">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.25rem]">
                        <Icon name="PiCheckCircleFill" className="mt-0.5 size-[1.1rem] shrink-0 text-[var(--color-brand)] lg:mt-[0.1rem] lg:size-[1.9rem]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link href={item.url} className={`${buttonClass} ${buttonSize} mt-6 lg:mt-[3.6rem]`}>
                    {data.linkText}
                    <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:flex lg:h-[56rem] lg:gap-[1.6rem]">
          {items.map((item, index) => {
            const isOpen = index === open;
            return (
              <li
                key={item.id}
                onMouseEnter={() => setOpen(index)}
                onFocus={() => setOpen(index)}
                className={`relative isolate h-[19.5rem] min-w-0 overflow-hidden rounded-3xl transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[22rem] lg:h-full lg:shrink lg:basis-0 lg:rounded-[2.4rem] ${
                  isOpen ? "lg:grow-[3.4]" : "lg:grow"
                }`}
              >
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="-z-20 object-cover" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,var(--color-ink-deep-90)_0%,var(--color-ink-deep-45)_55%,var(--color-ink-deep-0)_100%)] lg:bg-[linear-gradient(0deg,var(--color-ink-deep-90)_0%,var(--color-ink-deep-20)_55%,var(--color-ink-deep-0)_100%)]" />
                <Link href={item.url} className="absolute inset-0 flex flex-col justify-end p-5 lg:p-[3rem]">
                  <span className="grid size-11 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.6rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[2.6rem]" />
                  </span>
                  <span
                    className={`mt-3 block font-display text-[1.55rem] font-semibold leading-tight text-[var(--color-white)] sm:text-[1.65rem] lg:mt-[1.6rem] lg:whitespace-nowrap lg:text-[3.2rem] ${
                      isOpen ? "" : "lg:order-first lg:mb-[2rem] lg:mt-0 lg:rotate-180 lg:text-[2.6rem] lg:[writing-mode:vertical-rl]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <span className={`block transition-opacity duration-700 starting:opacity-0 ${isOpen ? "" : "lg:hidden"}`}>
                    <span className="mt-2 line-clamp-3 block max-w-[34rem] font-sans text-[0.9rem] leading-[1.6] text-[var(--color-chalk-75)] lg:mt-[1rem] lg:max-w-[44rem] lg:text-[1.25rem] lg:leading-[2rem]">{item.text}</span>
                    <span className="mt-4 flex items-center gap-4 font-sans text-[0.85rem] font-semibold lg:mt-[2rem] lg:gap-[2rem] lg:text-[1.15rem]">
                      <span className="text-[var(--color-chalk)]">{fill(data.toursLabel, { count: item.tours })}</span>
                      <span className="flex items-center gap-1.5 text-[var(--color-brand-light)] lg:gap-[0.6rem]">
                        {data.linkText}
                        <Icon name="PiArrowRightBold" className="size-3.5 lg:size-[1.3rem]" />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
