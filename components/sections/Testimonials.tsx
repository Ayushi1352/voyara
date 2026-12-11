"use client";

import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { ReviewCard } from "@/components/ui/ReviewCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, roundArrowClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TestimonialsData;
  tone?: keyof typeof toneClass;
};

/**
 * Reviews. From 1024px up the heading on the left and, on the right of it, round previous / next buttons. Under them
 * three review cards side by side (see ReviewCard); the buttons move the row by one. Phones and tablets show one card
 * with the same buttons.
 */
export const Testimonials = ({ data, tone = "main" }: Props) => {
  const [start, setStart] = useState(0);
  if (!data) return null;

  const count = data.items.length;
  const go = (step: number) => setStart((current) => (current + step + count) % count);
  const shown = Array.from({ length: Math.min(3, count) }, (_, offset) => data.items[(start + offset) % count]);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          <div data-reveal className="flex shrink-0 gap-2 lg:gap-[1rem]">
            {[
              { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
              { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
            ].map((control) => (
              <button key={control.icon} type="button" onClick={() => go(control.step)} aria-label={control.label} className={roundArrowClass}>
                <Icon name={control.icon} className="size-4 lg:size-[1.6rem]" />
              </button>
            ))}
          </div>
        </div>

        <ul aria-live="polite" className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {shown.map((item, offset) => (
            <li key={`${item.id}-${start}`} className={`min-w-0 transition-opacity duration-500 starting:opacity-0 ${offset === 1 ? "max-md:hidden" : offset === 2 ? "max-lg:hidden" : ""}`}>
              <ReviewCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
