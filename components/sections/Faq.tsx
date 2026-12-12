"use client";

import { useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, pillClass, pillRow, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FaqData;
  tone?: keyof typeof toneClass;
};

/**
 * Questions and answers as white cards that open one at a time: the question in serif letters and a round plus that turns
 * into a copper cross; the answer slides open under it.
 * With `categories` (the FAQ page): centred heading, the pills by topic ("All" first is the first category) and the
 * questions of the chosen topic in one centred column.
 * Without (the contact and how-it-works pages): the heading on the left and the questions on the right from 1024px up.
 */
export const Faq = ({ data, tone = "main" }: Props) => {
  const [active, setActive] = useState(data?.categories?.[0]?.id ?? "");
  const [open, setOpen] = useState<string | null>(null);
  if (!data) return null;

  const categories = data.categories;
  const shown = categories && active !== categories[0]?.id ? data.items.filter((item) => item.category === active) : data.items;
  const card = tone === "tint" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-tint)]";
  const firstOpen = open ?? shown[0]?.id;

  const list = (
    <ul className="space-y-3 lg:space-y-[1.4rem]">
      {shown.map((item) => {
        const isOpen = item.id === firstOpen;
        return (
          <li key={item.id} className={`min-w-0 overflow-hidden rounded-2xl transition-shadow duration-300 lg:rounded-[2rem] ${card} ${isOpen ? "shadow-[0_1.6rem_4rem_var(--color-shadow-soft)]" : ""}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${item.id}`}
                onClick={() => setOpen(isOpen ? "" : item.id)}
                className={`flex w-full items-center justify-between gap-4 px-4 pt-4 text-left sm:px-5 sm:pt-5 lg:gap-[2.4rem] lg:px-[3.2rem] lg:pt-[2.2rem] ${
                  isOpen ? "pb-2 sm:pb-2.5 lg:pb-[1rem]" : "pb-4 sm:pb-5 lg:pb-[2.2rem]"
                }`}
              >
                <span className="font-display text-[1.2rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[2rem]">{item.question}</span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[4.4rem] ${
                    isOpen ? "rotate-45 bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-white)] text-[var(--color-ink)]"
                  }`}
                >
                  <Icon name="PiPlusBold" className="size-4 lg:size-[1.6rem]" />
                </span>
              </button>
            </h3>
            <div id={`faq-${item.id}`} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="px-4 pb-4 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-text-soft)] sm:px-5 sm:pb-5 lg:px-[3.2rem] lg:pb-[2.2rem] lg:pr-[10rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );

  if (categories) {
    return (
      <section className={`${toneClass[tone]} ${sectionSpace}`}>
        <div className={container}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
          <div className={`${pillRow} mt-7 lg:mt-[3.6rem]`}>
            {categories.map((pill) => (
              <button
                key={pill.id}
                type="button"
                aria-pressed={pill.id === active}
                onClick={() => {
                  setActive(pill.id);
                  setOpen(null);
                }}
                className={pillClass(pill.id === active)}
              >
                {pill.label}
              </button>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-[52rem] lg:mt-[3.6rem] lg:max-w-[86rem]">{list}</div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[52rem_1fr] lg:gap-[8rem]`}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="lg:sticky lg:top-[11rem]" />
        <div data-reveal className="min-w-0">
          {list}
        </div>
      </div>
    </section>
  );
};
