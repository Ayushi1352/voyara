import Image from "next/image";
import Link from "next/link";
import type { TeamData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: TeamData;
  /** the about page shows the first four people and the button to the team page; the team page shows everyone */
  limit?: number;
  tone?: keyof typeof toneClass;
};

/**
 * The travel experts: four portraits in a row from 1024px up (two on tablets, one on phones), with round corners. Over the
 * foot of each photo a white card with the name in serif letters, the role and the region they plan on a copper chip;
 * on hover the photo zooms in and the round social links rise in at the top right. With `limit` the heading sits on the
 * left and the outlined button on the right.
 */
export const Team = ({ data, limit, tone = "main" }: Props) => {
  if (!data) return null;
  const members = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div className={`flex flex-col gap-5 lg:flex-row lg:items-end lg:gap-[6rem] ${limit ? "lg:justify-between" : "lg:justify-center"}`}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align={limit ? "left" : "center"} className="min-w-0" />
          {limit && data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} shrink-0 self-start lg:self-auto`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {members.map((member, index) => (
            <li key={member.id} data-reveal data-reveal-delay={(index % 4) * 90} className="group relative min-w-0 overflow-hidden rounded-3xl lg:rounded-[2.4rem]">
              <div className="relative aspect-[4/5]">
                <Image src={member.image} alt={member.imageAlt} fill sizes="(min-width: 1024px) 23vw, 50vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
              </div>
              <ul className="absolute right-2 top-2 flex flex-col gap-1.5 transition-[opacity,transform] duration-500 lg:right-[1.6rem] lg:top-[1.6rem] lg:translate-x-[1rem] lg:gap-[0.8rem] lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100">
                {member.socials.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      aria-label={link.label}
                      {...external(link.url)}
                      className="grid size-8 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] sm:size-9 lg:size-[4.4rem]"
                    >
                      <Icon name={link.icon} className="size-4 lg:size-[1.7rem]" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="absolute inset-x-2 bottom-2 rounded-2xl bg-[var(--color-white)] px-3 py-2 sm:inset-x-3 sm:bottom-3 sm:px-3.5 sm:py-2.5 lg:inset-x-[1.2rem] lg:bottom-[1.2rem] lg:rounded-[1.6rem] lg:px-[1.6rem] lg:py-[1.1rem]">
                <p className="truncate font-display text-[1.05rem] font-semibold leading-tight text-[var(--color-ink)] sm:text-[1.15rem] lg:text-[1.8rem]">{member.name}</p>
                <p className="mt-0.5 truncate font-sans text-[0.72rem] text-[var(--color-text-soft)] sm:text-[0.8rem] lg:mt-[0.1rem] lg:text-[1.05rem]">{member.role}</p>
                <p className="mt-1.5 flex w-fit max-w-full rounded-full bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-sans text-[0.65rem] font-bold text-[var(--color-brand-deep)] sm:text-[0.72rem] lg:mt-[0.6rem] lg:px-[1rem] lg:py-[0.25rem] lg:text-[0.9rem]">
                  <span className="truncate">{member.speciality}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
