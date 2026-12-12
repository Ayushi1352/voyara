"use client";

import { useId } from "react";
import type { BookingData, TourItem } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: BookingData;
  /** every tour package (the tours section's list), for the list of tours */
  tours?: TourItem[];
};

/**
 * The booking page. From 1024px up the form in a white card with a soft shadow on the left: the heading, name and e-mail,
 * phone and tour, travel date and guests (two by two; one column on phones), a message box and the copper button. On the
 * right a sand card: why book with us (copper icons, titles and texts) and a deep green help card with the phone. Both
 * sides end on the same line: the sand card grows to the form's height and spreads its points evenly. A dummy: it shows a
 * sending state and the thank-you card.
 */
export const Booking = ({ data, tours = [] }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;
  const f = data.fields;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-8 lg:grid-cols-[1fr_42rem] lg:items-stretch lg:gap-[4rem]`}>
        <div data-reveal className="min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 shadow-[0_2rem_5rem_var(--color-shadow-soft)] sm:p-8 lg:rounded-[2.8rem] lg:border-[0.0625rem] lg:p-[3.6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          {form.showMessage && (
            <FormSuccess
              name={form.name}
              title={data.successTitle}
              message={data.success}
              leaving={form.status === "leaving"}
              visibleFor={form.visibleFor}
              onClose={form.dismiss}
              closeLabel={data.closeLabel}
              className="mt-6 lg:mt-[2.4rem]"
            />
          )}
          <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-x-[2rem] lg:gap-y-[1.6rem]">
            <Field id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
            <Field id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
            <Field id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
            <Field id={`${id}-tour`} name="tour" field={f.tour} options={tours.map((tour) => tour.title)} />
            <Field id={`${id}-date`} name="date" field={f.date} type="date" />
            <Field id={`${id}-guests`} name="guests" field={f.guests} options={data.guestOptions} defaultOption={data.guestOptions[1]} />
            <Field id={`${id}-message`} name="message" field={f.message} rows={2} required={false} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <button type="submit" disabled={form.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
                {form.sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : null}
                {form.sending ? data.sending : data.button}
                {!form.sending && <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />}
              </button>
            </div>
          </form>
        </div>

        <aside className="grid gap-5 lg:flex lg:flex-col lg:gap-[2.4rem]">
          <div data-reveal className="min-w-0 rounded-3xl bg-[var(--color-bg-tint)] p-5 sm:p-8 lg:flex lg:flex-1 lg:flex-col lg:rounded-[2.8rem] lg:p-[4rem]">
            <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[2.8rem]">{data.side.title}</h3>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:flex-1 lg:grid-cols-1 lg:content-evenly lg:gap-[2.6rem]">
              {data.side.items.map((item) => (
                <li key={item.id} className="flex gap-3.5 lg:gap-[1.8rem]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-bg-card)] text-[var(--color-brand)] lg:size-[5.2rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[2.4rem]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[0.95rem] font-bold text-[var(--color-ink)] lg:text-[1.35rem]">{item.title}</span>
                    <span className="mt-0.5 block font-sans text-[0.85rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.15rem] lg:leading-[1.8rem]">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <a
            data-reveal
            href={data.side.help.url}
            {...external(data.side.help.url)}
            className="group flex items-center gap-4 rounded-3xl bg-[var(--color-ink)] p-5 transition-colors hover:bg-[var(--color-brand)] sm:p-6 lg:gap-[2rem] lg:rounded-[2.4rem] lg:p-[3.2rem]"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] transition-colors group-hover:bg-[var(--color-white)] group-hover:text-[var(--color-brand)] lg:size-[6rem]">
              <Icon name={data.side.help.icon} className="size-6 lg:size-[2.8rem]" />
            </span>
            <span className="min-w-0">
              <span className="block font-sans text-[0.8rem] text-[var(--color-chalk-75)] lg:text-[1.15rem]">{data.side.help.title}</span>
              <span className="block font-display text-[1.45rem] font-semibold text-[var(--color-white)] lg:text-[2.4rem]">{data.side.help.text}</span>
            </span>
          </a>
        </aside>
      </div>
    </section>
  );
};
