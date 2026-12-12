"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ExperiencesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: ExperiencesData;
};

/**
 * Travel styles (honeymoon, adventure, family…).
 * On the deep green band: the heading centred in white, then from 1024px up six tall photo
 * panels side by side; the open one is three times as wide and shows its text, the number of tours and a copper link,
 * the others only their title (written upwards) and icon. Pointing at a panel (or moving to it with the keyboard) opens it.
 * Phones and tablets: the panels as full-width cards in a responsive grid (one column on phones, two on tablets), each open.
 */
export const Experiences = ({ data }: Props) => {
  const [open, setOpen] = useState(0);
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:flex lg:h-[56rem] lg:gap-[1.6rem]">
          {data.items.map((item, index) => {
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
