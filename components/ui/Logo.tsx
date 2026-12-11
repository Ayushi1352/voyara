import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type Props = {
  company: CompanyData;
  className: string;
  tone?: "light" | "dark";
};

/**
 * The Voyara logo image (templates.json → company.logo / company.logoLight): a copper disc with two white peaks, a sun and a dashed flight path, beside "Voyara" in
 * serif letters and the small spaced words TOURS & TRAVELS. `tone` picks the version: "dark" (green words) for the white
 * header, "light" (white words) on photos, the green footer and the phone menu. It is sized in em, so its size follows the
 * font size set by `className`.
 */
export const Logo = ({ company, className, tone = "light" }: Props) => (
  <Image
    src={tone === "dark" ? company.logo : company.logoLight}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    priority
    className={`block h-[2.8em] w-auto ${className}`}
  />
);
