import Link from "next/link";
import type { OpeningsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, container, darkButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: OpeningsData;
  tone?: keyof typeof toneClass;
};

/**
 * Open roles: the heading centred, then each role as a white row with round corners: the title in serif letters, the team,
 * place and kind of work on small chips with icons, a line of text, and the green "Apply now" button on the right (under
 * the text on phones). On hover the row gets a copper edge on the left.
 */
export const Openings = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mx-auto mt-7 max-w-[56rem] space-y-3 lg:mt-[3.6rem] lg:max-w-[86rem] lg:space-y-[1.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 70}
              className="flex flex-col gap-4 rounded-3xl border-l-4 border-transparent bg-[var(--color-bg-card)] p-5 transition-[border-color,box-shadow] duration-300 hover:border-[var(--color-brand)] hover:shadow-[0_2rem_4.4rem_var(--color-shadow-soft)] sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-[5rem] lg:rounded-[2.4rem] lg:border-l-[0.5rem] lg:px-[3.6rem] lg:py-[2.4rem]"
            >
              <div className="min-w-0">
                <h3 className="font-display text-[1.5rem] font-semibold leading-tight text-[var(--color-ink)] lg:text-[2.4rem]">{item.title}</h3>
                <ul className="mt-2 flex flex-wrap gap-2 lg:mt-[0.9rem] lg:gap-[1rem]">
                  {[
                    { icon: "PiUsersThreeBold", text: item.team },
                    { icon: "PiMapPinFill", text: item.location },
                    { icon: "PiClockBold", text: item.type },
                  ].map((chip) => (
                    <li key={chip.icon} className="flex items-center gap-1.5 rounded-full bg-[var(--color-bg-tint)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-ink)] lg:gap-[0.6rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                      <Icon name={chip.icon} className="size-3.5 text-[var(--color-brand)] lg:size-[1.4rem]" />
                      {chip.text}
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 max-w-[80rem] font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
              </div>
              <Link href={data.applyUrl} className={`${darkButtonClass} h-11 shrink-0 gap-2 self-start rounded-full px-5 text-[0.88rem] lg:h-[4.8rem] lg:gap-[0.8rem] lg:self-auto lg:px-[2.8rem] lg:text-[1.15rem]`}>
                {data.applyText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
