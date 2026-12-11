import Image from "next/image";
import Link from "next/link";
import type { NotFoundData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buttonArrow, buttonClass, buttonSize, container, outlineButtonClass } from "@/components/ui/classes";

type Props = {
  data?: NotFoundData;
};

/**
 * The page shown for an unknown address: the desert photo across the screen under a deep green shade, and centred over
 * it the large "404" in outlined serif figures, the label, the white title (the highlighted words in light copper
 * italics), the text and the copper and outlined buttons.
 */
export const NotFound = ({ data }: Props) => {
  if (!data) return null;

  return (
    <>
      <Image src={data.image} alt={data.imageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-deep-70)_0%,var(--color-ink-deep-45)_50%,var(--color-ink-deep-90)_100%)]" />
      <div className={`${container} w-full pb-16 pt-32 text-center lg:pb-[10rem] lg:pt-[20rem]`}>
        <p aria-hidden="true" className="font-display text-[7rem] font-bold leading-none text-transparent [-webkit-text-stroke:2px_var(--color-brand-light)] sm:text-[9rem] lg:text-[22rem] lg:[-webkit-text-stroke:0.25rem_var(--color-brand-light)]">
          {data.code}
        </p>
        <div className="mt-4 lg:mt-[2rem]">
          <SectionLabel label={data.label} light center />
        </div>
        <h1 className="mx-auto mt-3 max-w-[36rem] break-words font-display text-[length:clamp(2rem,8.5vw,2.8rem)] font-semibold leading-[1.1] text-[var(--color-white)] md:text-[3.4rem] lg:mt-[1.6rem] lg:max-w-[80rem] lg:text-[5.6rem]">
          {data.title} <em className="font-medium text-[var(--color-brand-light)]">{data.titleHighlight}</em>
        </h1>
        <p className="mx-auto mt-3 max-w-[34rem] font-sans text-[0.98rem] leading-[1.7] text-[var(--color-chalk-75)] lg:mt-[1.8rem] lg:max-w-[60rem] lg:text-[1.35rem] lg:leading-[2.2rem]">{data.text}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:mt-[3.6rem] lg:gap-[1.4rem]">
          <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
            {data.primaryButton.text}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
          <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
            {data.secondaryButton.text}
          </Link>
        </div>
      </div>
    </>
  );
};
