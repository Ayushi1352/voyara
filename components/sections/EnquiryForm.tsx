"use client";

import { useId } from "react";
import type { EnquiryFormData } from "@/types/templates.types";
import { Field } from "@/components/ui/Field";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: EnquiryFormData;
};

/**
 * The contact form: name and e-mail side by side, phone and kind of trip side by side (one column on phones), a message
 * box (from 1024px up it grows to fill the card, as tall as the contact details beside it) and the copper "Send enquiry"
 * button. A dummy: it shows a sending state, clears itself and shows the thank-you card above the fields, which closes
 * itself after a few seconds.
 */
export const EnquiryForm = ({ data }: Props) => {
  const id = useId();
  const form = useFormSubmit();
  if (!data) return null;
  const f = data.fields;

  return (
    <div className="flex flex-1 flex-col">
      {form.showMessage && (
        <FormSuccess
          name={form.name}
          title={data.successTitle}
          message={data.success}
          leaving={form.status === "leaving"}
          visibleFor={form.visibleFor}
          onClose={form.dismiss}
          closeLabel={data.closeLabel}
          className="mb-5 lg:mb-[2.4rem]"
        />
      )}
      <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="grid gap-4 sm:grid-cols-2 lg:flex-1 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-[2rem] lg:gap-y-[2rem]">
        <Field id={`${id}-name`} name="name" field={f.name} autoComplete="name" />
        <Field id={`${id}-email`} name="email" field={f.email} type="email" autoComplete="email" />
        <Field id={`${id}-phone`} name="phone" field={f.phone} type="tel" autoComplete="tel" />
        <Field id={`${id}-trip`} name="trip" field={f.trip} options={data.tripOptions} />
        <Field id={`${id}-message`} name="message" field={f.message} rows={4} grow className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <button type="submit" disabled={form.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {form.sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : null}
            {form.sending ? data.sending : data.button}
            {!form.sending && <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />}
          </button>
        </div>
      </form>
    </div>
  );
};
