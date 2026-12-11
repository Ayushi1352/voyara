import Link from "next/link";
import type { SitemapData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: SitemapData;
};

/**
 * Every page of the site: the heading centred, then the groups as sand cards three in a row from 1024px up (two on
 * tablets, one on phones): a copper round icon beside the group's title, then its pages as links with a small arrow that
 * turn copper on hover.
 */
export const Sitemap = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4.4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.groups.map((group, index) => (
            <li key={group.id} data-reveal data-reveal-delay={(index % 3) * 90} className="min-w-0 rounded-3xl bg-[var(--color-bg-tint)] p-5 sm:p-6 lg:rounded-[2.4rem] lg:p-[3.6rem]">
              <div className="flex items-center gap-3 border-b border-[var(--color-border-strong)] pb-4 lg:gap-[1.6rem] lg:border-b-[0.0625rem] lg:pb-[2rem]">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.2rem]">
                  <Icon name={group.icon} className="size-5 lg:size-[2.4rem]" />
                </span>
                <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] lg:text-[2.4rem]">{group.title}</h3>
              </div>
              <ul className="mt-3 lg:mt-[1.6rem]">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link href={link.url} className="group flex items-center gap-2 py-2 font-sans text-[0.95rem] font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)] lg:gap-[1rem] lg:py-[0.9rem] lg:text-[1.3rem]">
                      <Icon name="PiArrowUpRightBold" className="size-3.5 text-[var(--color-brand)] transition-transform duration-300 group-hover:rotate-45 lg:size-[1.4rem]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
