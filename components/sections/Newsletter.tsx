"use client";

import { useId } from "react";
import type { NewsletterData } from "@/types/templates.types";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClass, container, darkFieldClass, sectionSpace, toneClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: NewsletterData;
  tone?: keyof typeof toneClass;
};

/**
 * The travel letter: a deep green card with round corners, a large faint compass drawn in its right corner. From 1024px
 * up the heading in white on the left and on the right the e-mail field and the copper button in one frosted pill, the
 * small note under it. Phones: the field and the button one under the other. A dummy: it shows the thank-you card.
 */
export const Newsletter = ({ data, tone = "main" }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="relative isolate grid items-center gap-7 overflow-hidden rounded-3xl bg-[var(--color-ink)] p-6 sm:p-10 lg:grid-cols-[1fr_58rem] lg:gap-[8rem] lg:rounded-[3.2rem] lg:p-[7rem]">
          <Icon name="PiCompass" className="absolute -bottom-16 -right-16 -z-10 size-72 text-[var(--color-chalk-7)] lg:-bottom-[10rem] lg:-right-[8rem] lg:size-[44rem]" />
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0" />
          <div className="min-w-0">
            {form.showMessage && (
              <FormSuccess
                name={form.name}
                title={data.successTitle}
                message={data.success}
                leaving={form.status === "leaving"}
                visibleFor={form.visibleFor}
                onClose={form.dismiss}
                closeLabel={data.closeLabel}
                className="mb-4 lg:mb-[2rem]"
              />
            )}
            <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="flex flex-col gap-3 sm:relative sm:block">
              <label htmlFor={`${id}-email`} className="sr-only">
                {data.emailLabel}
              </label>
              <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder={data.placeholder} className={`${darkFieldClass} h-14 sm:pr-44 lg:h-[6.4rem] lg:pr-[22rem]`} />
              <button
                type="submit"
                disabled={form.sending}
                className={`${buttonClass} h-12 gap-2 rounded-full px-6 text-[0.92rem] sm:absolute sm:right-1 sm:top-1 lg:right-[0.6rem] lg:top-[0.6rem] lg:h-[5.2rem] lg:gap-[0.8rem] lg:px-[3rem] lg:text-[1.2rem]`}
              >
                {form.sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : <Icon name="PiPaperPlaneTiltFill" className="size-4 lg:size-[1.6rem]" />}
                {form.sending ? data.sending : data.buttonText}
              </button>
            </form>
            <p className="mt-3 flex items-center gap-2 font-sans text-[0.8rem] text-[var(--color-chalk-55)] lg:mt-[1.6rem] lg:gap-[0.8rem] lg:text-[1.1rem]">
              <Icon name="PiLockSimple" className="size-4 shrink-0 lg:size-[1.5rem]" />
              {data.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
