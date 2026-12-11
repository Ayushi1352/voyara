"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { TravelTipsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TravelTipsData;
  tone?: keyof typeof toneClass;
};

/**
 * The travel guide: the heading centred, then from 1024px up the topics as a column of tabs on the left (a copper icon
 * and the name; the open one deep green) and the open topic in a white card on the right: the photo beside the title, the
 * text and the tips with copper checks two by two. Phones and tablets: the tabs in a row that scrolls sideways, the photo
 * on top of the card.
 */
export const TravelTips = ({ data, tone = "tint" }: Props) => {
  const id = useId();
  const [active, setActive] = useState(0);
  if (!data) return null;
  const tab = data.tabs[active];

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div className="mt-8 grid gap-5 lg:mt-[4.4rem] lg:grid-cols-[36rem_1fr] lg:gap-[3.2rem]">
          <div role="tablist" aria-orientation="vertical" className="-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:mx-0 lg:flex-col lg:gap-[1.2rem] lg:overflow-visible lg:px-0 lg:pb-0">
            {data.tabs.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  onClick={() => setActive(index)}
                  className={`flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-left font-sans text-[0.9rem] font-bold transition-colors lg:gap-[1.6rem] lg:rounded-[1.8rem] lg:px-[2.4rem] lg:py-[2rem] lg:text-[1.35rem] ${
                    selected ? "bg-[var(--color-ink)] text-[var(--color-white)]" : "bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                  }`}
                >
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full lg:size-[4.8rem] ${selected ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"}`}>
                    <Icon name={item.icon} className="size-[1.1rem] lg:size-[2.2rem]" />
                  </span>
                  <span className="whitespace-nowrap">{item.label}</span>
                  <Icon name="PiArrowRightBold" className={`ml-auto hidden size-[1.4rem] transition-opacity lg:block ${selected ? "opacity-100" : "opacity-0"}`} />
                </button>
              );
            })}
          </div>
          {tab && (
            <div
              key={tab.id}
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${tab.id}`}
              className="grid min-w-0 overflow-hidden rounded-3xl bg-[var(--color-bg-card)] transition-opacity duration-500 starting:opacity-0 md:grid-cols-[0.8fr_1fr] lg:grid-cols-[38rem_1fr] lg:rounded-[2.8rem]"
            >
              <div className="relative min-h-[14rem] md:min-h-full">
                <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 27vw, (min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="min-w-0 p-5 sm:p-8 lg:p-[4.8rem]">
                <h3 className="font-display text-[1.7rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[3.4rem]">{tab.title}</h3>
                <p className="mt-3 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1.6rem] lg:text-[1.3rem] lg:leading-[2.2rem]">{tab.text}</p>
                <ul className="mt-5 grid gap-3 border-t border-[var(--color-border)] pt-5 sm:grid-cols-2 md:grid-cols-1 lg:mt-[3.2rem] lg:gap-x-[2.8rem] lg:gap-y-[1.8rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
                  {tab.items.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5 font-sans text-[0.9rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.25rem]">
                      <Icon name="PiCheckCircleFill" className="mt-0.5 size-[1.1rem] shrink-0 text-[var(--color-brand)] lg:mt-0 lg:size-[1.9rem]" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
