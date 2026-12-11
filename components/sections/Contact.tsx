import type { CompanyData, ContactData, EnquiryFormData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, scrollMargin, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

type Props = {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
};

/**
 * The contact page. From 1024px up on the left the heading and the contact details as sand cards one under the other (a
 * copper round icon, the title and the lines; the ones with a link turn deep green on hover); on the right the form in a
 * white card with a soft shadow. Under both the map across the width with round corners. Phones and tablets: the heading,
 * the details two by two, the form, the map.
 */
export const Contact = ({ data, form, company }: Props) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-[52rem_1fr] lg:gap-[6rem]">
          <div className="flex min-w-0 flex-col">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-[3.6rem] lg:flex-1 lg:auto-rows-fr lg:gap-[1.6rem]">
              {company.contactItems.map((item, index) => {
                const body = (
                  <>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] transition-colors group-hover:bg-[var(--color-brand-light)] group-hover:text-[var(--color-ink)] lg:size-[5.6rem]">
                      <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-chalk-55)] lg:text-[0.95rem]">{item.title}</span>
                      <span className="mt-0.5 block whitespace-pre-line break-words font-sans text-[0.95rem] font-semibold leading-[1.55] text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-white)] lg:mt-[0.4rem] lg:text-[1.3rem] lg:leading-[2rem]">
                        {item.lines.join("\n")}
                      </span>
                    </span>
                  </>
                );
                const card = "group flex h-full items-center gap-4 lg:flex-col lg:items-start lg:justify-center rounded-2xl bg-[var(--color-bg-tint)] p-4 transition-colors duration-300 lg:gap-[2rem] lg:rounded-[2rem] lg:p-[2.4rem]";
                return (
                  <li key={item.id} data-reveal data-reveal-delay={index * 80} className="min-w-0">
                    {item.url ? (
                      <a href={item.url} {...external(item.url)} className={`${card} hover:bg-[var(--color-ink)]`}>
                        {body}
                      </a>
                    ) : (
                      <div className={card}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div data-reveal className="min-w-0 rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 shadow-[0_2rem_5rem_var(--color-shadow-soft)] sm:p-8 lg:rounded-[2.8rem] lg:border-[0.0625rem] lg:p-[4.8rem]">
            <EnquiryForm data={form} />
          </div>
        </div>
        <div data-reveal className="relative mt-8 h-[18rem] overflow-hidden rounded-3xl bg-[var(--color-bg-tint)] sm:h-[22rem] lg:mt-[4.4rem] lg:h-[44rem] lg:rounded-[2.8rem]">
          <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 grayscale-[0.3]" />
        </div>
      </div>
    </section>
  );
};
