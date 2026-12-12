import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
  align?: "left" | "center";
  /** "light" on green or photos, "dark" on white and sand */
  tone?: "light" | "dark";
  className?: string;
};

/*
  Sizes from 1024px up are in rem on a 1920px canvas (see components/ui/classes.ts).
*/

/** Size of every section title (Cormorant is a small-bodied serif, so it is set larger than a sans would be) */
export const titleSize = "text-[length:clamp(min(calc((100vw_-_2rem)/10.8),1.85rem),7.4vw,2.35rem)] leading-[1.12] md:text-[2.7rem] lg:text-[4.2rem] lg:leading-[1.1]";

/** Size of the text under a title */
export const introSize = "text-[0.98rem] leading-[1.7] lg:text-[1.3rem] lg:leading-[2.2rem]";

/**
 * A section's label, its serif title (the highlighted words in copper italics) and the text under it, on the left or
 * centred.
 */
export const SectionHeading = ({ label, title, titleHighlight, text, align = "left", tone = "dark", className = "" }: Props) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-[42rem] text-center lg:max-w-[80rem]" : "max-w-[42rem] lg:max-w-[72rem]"} ${className}`}>
      <SectionLabel label={label} light={light} center={center} />
      <h2 className={`mt-3 break-words font-display font-semibold lg:mt-[1.4rem] ${titleSize} ${light ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
        {title} <em className={`font-medium ${light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"}`}>{titleHighlight}</em>
      </h2>
      {text && (
        <p className={`mt-3 whitespace-pre-line font-sans lg:mt-[1.6rem] ${introSize} ${center ? "mx-auto max-w-[40rem] lg:max-w-[66rem]" : ""} ${light ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"}`}>
          {text}
        </p>
      )}
    </div>
  );
};
