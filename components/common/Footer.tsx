import Link from "next/link";
import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
};

/**
 * Deep green, on every page. Five columns from 1024px up: the logo, the text and round social links; three link lists
 * (picked by id from the header's links, the footer's extra pages and the services, passed in by the layout); and the contact lines
 * with their icons. Tablets show Brand + Explore on the first row and Company, Our Services and Get in Touch on the second;
 * phones stack full-width except Explore and Company side by side. A thin line, then the copyright and the small links at the foot.
 */
export const Footer = ({ data, company, links }: Props) => {
  const contacts = data.contactIds
    .map((id) => company.contactItems.find((item) => item.id === id))
    .filter((item): item is CompanyData["contactItems"][number] => Boolean(item));

  return (
    <footer className="bg-[var(--color-ink)] text-[var(--color-chalk-75)]">
      <div className={container}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-[0.8fr_0.95fr_1.25fr] sm:gap-x-8 sm:gap-y-10 lg:grid-cols-[1.3fr_0.65fr_0.75fr_0.95fr_1.4fr] lg:gap-[4.4rem] lg:py-[7rem]">
          <div className="min-w-0 max-sm:col-span-2 sm:max-lg:col-span-2">
            <Link href="/" aria-label={company.logoAlt} className="inline-block">
              <Logo company={company} className="text-[0.95rem] lg:text-[1.5rem]" />
            </Link>
            <p className="mt-5 max-w-[26rem] font-sans text-[0.95rem] leading-[1.75] lg:mt-[2.4rem] lg:max-w-[40rem] lg:text-[1.25rem] lg:leading-[2.2rem]">{data.description}</p>
            <ul aria-label={data.socialLabel} className="mt-6 flex flex-wrap gap-2.5 lg:mt-[3rem] lg:gap-[1rem]">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    aria-label={link.label}
                    {...external(link.url)}
                    className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-14)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[4.4rem] lg:border-[0.0625rem]"
                  >
                    <Icon name={link.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {data.linkGroups.map((group, index) => (
            <div key={group.id} className={`min-w-0 ${index >= 2 ? "max-sm:col-span-2" : ""}`}>
              <p className="font-display text-[1.45rem] font-semibold text-[var(--color-white)] lg:text-[2.2rem]">{group.title}</p>
              <ul className="mt-4 space-y-3 lg:mt-[2.4rem] lg:space-y-[1.4rem]">
                {group.linkIds.map((id) => {
                  const link = links.find((item) => item.id === id);
                  if (!link) return null;
                  return (
                    <li key={id}>
                      <Link href={link.url} className="group inline-flex items-center gap-2 font-sans text-[0.95rem] transition-colors hover:text-[var(--color-brand-light)] lg:gap-[0.8rem] lg:text-[1.25rem]">
                        <span aria-hidden="true" className="h-px w-3 bg-[var(--color-brand-light)] transition-[width] duration-300 group-hover:w-5 lg:w-[1.2rem] lg:group-hover:w-[2rem]" />
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="min-w-0 max-sm:col-span-2">
            <p className="font-display text-[1.45rem] font-semibold text-[var(--color-white)] lg:text-[2.2rem]">{data.contactTitle}</p>
            <ul className="mt-4 space-y-5 lg:mt-[2.4rem] lg:space-y-[2.2rem]">
              {contacts.map((item) => {
                const lines = <span className="whitespace-pre-line">{item.lines.join("\n")}</span>;
                return (
                  <li key={item.id} className="flex gap-3 lg:gap-[1.4rem]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-ink-card)] text-[var(--color-brand-light)] lg:size-[4.4rem]">
                      <Icon name={item.icon} className="size-5 lg:size-[1.9rem]" />
                    </span>
                    <span className="min-w-0 font-sans text-[0.92rem] leading-[1.6] lg:text-[1.2rem] lg:leading-[1.9rem]">
                      <span className="block text-[0.74rem] font-bold uppercase tracking-[0.14em] text-[var(--color-chalk-55)] lg:text-[0.95rem]">{item.title}</span>
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className="break-words text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]">
                          {lines}
                        </a>
                      ) : (
                        <span className="text-[var(--color-chalk)]">{lines}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--color-ink-line)] py-6 font-sans text-[0.85rem] sm:items-center sm:text-center lg:flex-row lg:justify-between lg:border-t-[0.0625rem] lg:py-[2.8rem] lg:text-left lg:text-[1.15rem]">
          <p>
            {data.copyrightText}{" "}
            <span className="whitespace-nowrap">
              {data.poweredBy.text}{" "}
              <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]">
                {data.poweredBy.label}
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-center lg:gap-x-[2.8rem]">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="transition-colors hover:text-[var(--color-brand-light)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
