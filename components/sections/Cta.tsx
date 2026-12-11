import Image from "next/image";
import Link from "next/link";
import type { CtaData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { titleSize } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, outlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: keyof typeof toneClass;
};

/**
 * The closing call to travel: a wide card with round corners holding the golden-sky photo under a green shade that is
 * darker on the left. On it the label, the white serif title and the text on the left; on the right the copper and
 * outlined buttons side by side. Phones and tablets: all stacked.
 */
export const Cta = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="relative isolate overflow-hidden rounded-3xl bg-[var(--color-ink)] px-6 py-10 sm:px-10 sm:py-12 lg:rounded-[3.2rem] lg:px-[8rem] lg:py-[8rem]">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 90vw, 100vw" className="-z-20 object-cover" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--color-ink-deep-90)_0%,var(--color-ink-deep-70)_50%,var(--color-ink-deep-20)_100%)]" />
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-[8rem]">
            <div className="min-w-0 max-w-[40rem] lg:max-w-[70rem]">
              <SectionLabel label={data.label} light />
              <h2 className={`mt-3 break-words font-display font-semibold text-[var(--color-white)] lg:mt-[1.4rem] ${titleSize}`}>
                {data.title} <em className="font-medium text-[var(--color-brand-light)]">{data.titleHighlight}</em>
              </h2>
              {data.text && <p className="mt-3 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-chalk-75)] lg:mt-[1.6rem] lg:text-[1.3rem] lg:leading-[2.2rem]">{data.text}</p>}
            </div>
            <div className="flex min-w-0 flex-wrap gap-3 lg:gap-[1.4rem]">
              <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
                {data.primaryButton.text}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
              <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
                {data.secondaryButton.text}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
