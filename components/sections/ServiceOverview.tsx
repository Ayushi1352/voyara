import Image from "next/image";
import Link from "next/link";
import type { ServiceItem, ServiceOverviewData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: ServiceOverviewData;
  /** the service shown (its photo, icon and title) */
  service?: ServiceItem;
  /** every service (the services section's list), for the list in the sidebar */
  services?: ServiceItem[];
};

/**
 * The opening of a service page. From 1024px up on the left: the wide photo of the service with its copper icon, the
 * heading, three figures on sand cards, the points two by two with copper checks and the copper button. On the right a
 * sidebar that stays in view: every service as a row (the one shown deep green, the others turn copper on hover), and a
 * deep green help card with the phone. Phones and tablets: the sidebar after the text.
 */
export const ServiceOverview = ({ data, service, services = [] }: Props) => {
  if (!data || !service) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-10 lg:grid-cols-[1fr_42rem] lg:gap-[7rem]`}>
        <div className="min-w-0">
          <div data-reveal className="relative aspect-[16/9] overflow-hidden rounded-3xl lg:rounded-[2.8rem]">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:bottom-[2.8rem] lg:left-[2.8rem] lg:size-[8rem]">
              <Icon name={service.icon} className="size-7 lg:size-[3.6rem]" />
            </span>
          </div>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="mt-8 lg:mt-[4.4rem] lg:max-w-none" />
          <dl data-reveal className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4 lg:mt-[3.6rem] lg:gap-[1.6rem]">
            {data.highlights.map((item) => (
              <div key={item.id} className="min-w-0 rounded-2xl bg-[var(--color-bg-tint)] p-3 text-center sm:p-5 lg:rounded-[2rem] lg:p-[2.8rem]">
                <dt className="sr-only">{item.label}</dt>
                <dd className="font-display text-[1.6rem] font-bold leading-none text-[var(--color-brand)] sm:text-[2rem] lg:text-[4rem]">{item.value}</dd>
                <dd aria-hidden="true" className="mt-1.5 font-sans text-[0.7rem] font-semibold leading-tight text-[var(--color-text-soft)] sm:text-[0.8rem] lg:mt-[0.8rem] lg:text-[1.15rem]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
          <ul data-reveal className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:mt-[3.6rem] lg:gap-x-[3rem] lg:gap-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-sans text-[0.95rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.3rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-[1.1rem] shrink-0 text-[var(--color-brand)] lg:mt-0 lg:size-[2rem]" />
                {point}
              </li>
            ))}
          </ul>
          <Link data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-7 lg:mt-[4rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
        </div>

        <aside className="grid gap-5 sm:grid-cols-2 lg:sticky lg:top-[11rem] lg:grid-cols-1 lg:gap-[2.4rem]">
          <nav data-reveal aria-label={data.services.title} className="min-w-0 rounded-3xl bg-[var(--color-bg-tint)] p-5 sm:p-6 lg:rounded-[2.4rem] lg:p-[3.2rem]">
            <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] lg:text-[2.4rem]">{data.services.title}</h3>
            <ul className="mt-4 space-y-2 lg:mt-[2rem] lg:space-y-[1rem]">
              {services.map((item) => {
                const current = item.id === service.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.url}
                      aria-current={current ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-xl px-4 py-3 font-sans text-[0.92rem] font-semibold transition-colors lg:gap-[1.2rem] lg:rounded-[1.4rem] lg:px-[2rem] lg:py-[1.5rem] lg:text-[1.25rem] ${
                        current ? "bg-[var(--color-ink)] text-[var(--color-white)]" : "bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)]"
                      }`}
                    >
                      <Icon name={item.icon} className={`size-5 shrink-0 lg:size-[2rem] ${current ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)] group-hover:text-[var(--color-white)]"}`} />
                      <span className="min-w-0 flex-1">{item.title}</span>
                      <Icon name="PiArrowRightBold" className="size-4 shrink-0 lg:size-[1.4rem]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div data-reveal className="relative isolate min-w-0 self-start overflow-hidden rounded-3xl bg-[var(--color-ink)] p-6 lg:rounded-[2.4rem] lg:p-[3.6rem]">
            <Icon name="PiCompass" className="absolute -bottom-10 -right-10 -z-10 size-44 text-[var(--color-chalk-7)] lg:-bottom-[6rem] lg:-right-[6rem] lg:size-[22rem]" />
            <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.6rem]">
              <Icon name={data.help.icon} className="size-6 lg:size-[2.6rem]" />
            </span>
            <h3 className="mt-4 font-display text-[1.6rem] font-semibold leading-tight text-[var(--color-white)] lg:mt-[2rem] lg:text-[2.8rem]">{data.help.title}</h3>
            <p className="mt-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-75)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{data.help.text}</p>
            <a href={data.help.url} {...external(data.help.url)} className="mt-4 inline-flex items-center gap-2 font-display text-[1.35rem] font-semibold text-[var(--color-brand-light)] transition-colors hover:text-[var(--color-white)] lg:mt-[2rem] lg:gap-[1rem] lg:text-[2.2rem]">
              <Icon name="PiPhoneCall" className="size-5 lg:size-[2.2rem]" />
              {data.help.linkText}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};
