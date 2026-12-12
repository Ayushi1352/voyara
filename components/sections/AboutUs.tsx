import Image from "next/image";
import Link from "next/link";
import type { AboutUsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: AboutUsData;
  tone?: keyof typeof toneClass;
  /** the about page hides the "More about us" button (it is the page the button leads to) */
  showButton?: boolean;
  /** on phones and tablets, place the text content before the photos */
  contentFirstOnMobile?: boolean;
};

/**
 * About us. From 1024px up the photos on the left: a tall photo with round corners and, over its lower right corner, a
 * smaller square photo in a thick frame the colour of the band; a copper circle with the years of experience sits on
 * the top left of the tall photo. On the right: the heading, the points two by two with copper checks, and under a thin
 * line the founder's name and role beside the copper button. Phones and tablets: the photos first, then the text (or
 * heading first, photos in the middle, then points and button when `contentFirstOnMobile` is set).
 */
export const AboutUs = ({ data, tone = "main", showButton = true, contentFirstOnMobile = false }: Props) => {
  if (!data) return null;
  const frame = tone === "tint" ? "border-[var(--color-bg-tint)]" : "border-[var(--color-bg-main)]";

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={`${container} grid items-center lg:grid-cols-[66rem_1fr] lg:gap-[9rem] ${contentFirstOnMobile ? "gap-8" : "gap-10"}`}>
        <div data-reveal className={`relative pb-10 pr-10 sm:pb-14 sm:pr-16 lg:pb-[7rem] lg:pr-[11rem] ${contentFirstOnMobile ? "max-lg:order-2" : ""}`}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl max-sm:aspect-[5/6] lg:rounded-[2.8rem]">
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </div>
          <div className={`absolute bottom-0 right-0 aspect-square w-[46%] overflow-hidden rounded-3xl border-[6px] lg:rounded-[2.8rem] lg:border-[0.9rem] ${frame}`}>
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 25vw, 45vw" className="object-cover" />
          </div>
          <div className="absolute left-4 top-4 grid size-24 place-items-center rounded-full bg-[var(--color-brand)] text-center text-[var(--color-white)] shadow-[0_1.4rem_3rem_var(--color-shadow)] sm:size-28 lg:left-[2.4rem] lg:top-[2.4rem] lg:size-[15rem]">
            <span>
              <span className="block font-display text-[2rem] font-bold leading-none sm:text-[2.4rem] lg:text-[4.6rem]">{data.badge.value}</span>
              <span className="mt-1 block px-2 font-sans text-[0.62rem] font-semibold uppercase leading-tight tracking-[0.08em] sm:text-[0.7rem] lg:mt-[0.6rem] lg:px-[1.6rem] lg:text-[0.95rem]">{data.badge.label}</span>
            </span>
          </div>
        </div>

        <div className={`min-w-0 ${contentFirstOnMobile ? "max-lg:contents" : ""}`}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className={contentFirstOnMobile ? "max-lg:order-1" : ""} />
          <div className={contentFirstOnMobile ? "min-w-0 max-lg:order-3" : "min-w-0"}>
            <ul data-reveal className={`grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:mt-[3.2rem] lg:gap-x-[3rem] lg:gap-y-[1.6rem] ${contentFirstOnMobile ? "mt-0" : "mt-6"}`}>
              {data.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 font-sans text-[0.95rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.3rem]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:mt-[0.1rem] lg:size-[2.2rem]">
                    <Icon name="PiCheckBold" className="size-3 lg:size-[1.2rem]" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div data-reveal className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[var(--color-border)] pt-6 lg:mt-[3.6rem] lg:gap-x-[4rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
              {showButton && (
                <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
                  {data.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
              )}
              <p className="min-w-0">
                <span className="block font-display text-[1.6rem] font-semibold italic leading-none text-[var(--color-ink)] lg:text-[2.6rem]">{data.founder.name}</span>
                <span className="mt-1.5 block font-sans text-[0.82rem] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.15rem]">{data.founder.role}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
