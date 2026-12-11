import Image from "next/image";
import Link from "next/link";
import type { BlogDetailData, BlogItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: BlogDetailData;
  /** the latest stories (the blog page's list), for the sidebar */
  recent?: BlogItem[];
};

/** Size of the story's text */
const bodyText = "font-sans text-[1rem] leading-[1.8] text-[var(--color-text-soft)] lg:text-[1.35rem] lg:leading-[2.4rem]";

/**
 * One travel story. From 1024px up the story on the left and a sidebar on the right that stays in view while the page
 * scrolls. The story: the category chip, date and reading time, the serif title, the author with photo, the wide photo,
 * then its blocks (paragraphs, sub-titles, a quote on a sand card with a copper bar, lists with copper checks) and at the
 * foot the tags and the round share links. The sidebar: the topics with their counts, three recent stories with a small
 * photo, and a deep green card that invites the reader to plan a trip. Phones and tablets: the sidebar after the story.
 */
export const BlogDetail = ({ data, recent = [] }: Props) => {
  if (!data) return null;
  const side = data.sidebar;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid items-start gap-10 lg:grid-cols-[1fr_42rem] lg:gap-[7rem]`}>
        <article className="min-w-0">
          <div data-reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.8rem] font-semibold text-[var(--color-text-muted)] lg:gap-x-[2.4rem] lg:text-[1.15rem]">
            <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-bold text-[var(--color-brand-deep)] lg:px-[1.4rem] lg:py-[0.6rem]">{data.category}</span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiCalendarBlank" className="size-4 text-[var(--color-brand)] lg:size-[1.5rem]" />
              {data.date}
            </span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiClockBold" className="size-4 text-[var(--color-brand)] lg:size-[1.4rem]" />
              {data.readTime}
            </span>
          </div>
          <h2 data-reveal className="mt-4 break-words font-display text-[length:clamp(1.9rem,7.6vw,2.4rem)] font-semibold leading-[1.12] text-[var(--color-ink)] md:text-[2.9rem] lg:mt-[2rem] lg:text-[4.8rem] lg:leading-[1.1]">
            {data.title}
          </h2>
          <div data-reveal className="mt-5 flex items-center gap-3 lg:mt-[2.8rem] lg:gap-[1.4rem]">
            <span className="relative size-11 shrink-0 overflow-hidden rounded-full lg:size-[5.6rem]">
              <Image src={data.authorImage} alt={data.authorImageAlt} fill sizes="(min-width: 1024px) 5vw, 44px" className="object-cover" />
            </span>
            <span>
              <span className="block font-sans text-[0.92rem] font-bold text-[var(--color-ink)] lg:text-[1.3rem]">{data.author}</span>
              <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{data.authorRole}</span>
            </span>
          </div>
          <div data-reveal className="relative mt-6 aspect-[14/9] overflow-hidden rounded-3xl lg:mt-[3.6rem] lg:rounded-[2.8rem]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </div>

          <div className="mt-7 space-y-5 lg:mt-[4.4rem] lg:space-y-[2.4rem]">
            {data.blocks.map((block) => {
              if (block.type === "heading") {
                return (
                  <h3 key={block.id} className="pt-2 font-display text-[1.6rem] font-semibold leading-tight text-[var(--color-ink)] lg:pt-[1.2rem] lg:text-[3rem]">
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote key={block.id} className="relative rounded-2xl border-l-4 border-[var(--color-brand)] bg-[var(--color-bg-tint)] p-5 sm:p-6 lg:rounded-[2rem] lg:border-l-[0.5rem] lg:p-[3.6rem]">
                    <Icon name="PiQuotesFill" className="mb-2 size-7 text-[var(--color-brand)] lg:mb-[1.2rem] lg:size-[3.6rem]" />
                    <p className="font-display text-[1.3rem] font-medium italic leading-[1.45] text-[var(--color-ink)] lg:text-[2.2rem]">{block.text}</p>
                  </blockquote>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={block.id} className="space-y-2.5 lg:space-y-[1.2rem]">
                    {block.items?.map((point) => (
                      <li key={point} className={`flex items-start gap-3 lg:gap-[1.2rem] ${bodyText}`}>
                        <Icon name="PiCheckCircleFill" className="mt-1 size-[1.1rem] shrink-0 text-[var(--color-brand)] lg:mt-[0.3rem] lg:size-[1.9rem]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={block.id} className={bodyText}>
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col gap-5 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between lg:mt-[5rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
            <ul className="flex flex-wrap gap-2 lg:gap-[1rem]">
              {data.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-[var(--color-border-strong)] px-3.5 py-1.5 font-sans text-[0.8rem] font-semibold text-[var(--color-ink)] lg:border-[0.0625rem] lg:px-[1.6rem] lg:py-[0.7rem] lg:text-[1.1rem]">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex shrink-0 items-center gap-3 lg:gap-[1.4rem]">
              <span className="font-sans text-[0.85rem] font-bold text-[var(--color-ink)] lg:text-[1.2rem]">{data.shareLabel}</span>
              <ul className="flex gap-2 lg:gap-[0.8rem]">
                {data.shareLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url}
                      aria-label={link.label}
                      {...external(link.url)}
                      className="grid size-10 place-items-center rounded-full bg-[var(--color-bg-tint)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[4.4rem]"
                    >
                      <Icon name={link.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <aside className="grid gap-5 sm:grid-cols-2 lg:sticky lg:top-[11rem] lg:grid-cols-1 lg:gap-[2.4rem]">
          <div data-reveal className="min-w-0 rounded-3xl bg-[var(--color-bg-tint)] p-5 sm:p-6 lg:rounded-[2.4rem] lg:p-[3.2rem]">
            <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] lg:text-[2.4rem]">{side.categoriesTitle}</h3>
            <ul className="mt-3 lg:mt-[1.6rem]">
              {side.categories.map((category) => (
                <li key={category.id} className="border-b border-[var(--color-border)] last:border-0 lg:border-b-[0.0625rem]">
                  <Link href={category.url} className="flex items-center justify-between gap-3 py-2.5 font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)] lg:py-[1.3rem] lg:text-[1.25rem]">
                    {category.label}
                    <span className="grid h-7 min-w-7 place-items-center rounded-full bg-[var(--color-white)] px-2 text-[0.75rem] text-[var(--color-text-soft)] lg:h-[3rem] lg:min-w-[3rem] lg:px-[0.8rem] lg:text-[1rem]">{category.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="min-w-0 rounded-3xl border border-[var(--color-border)] p-5 sm:p-6 lg:rounded-[2.4rem] lg:border-[0.0625rem] lg:p-[3.2rem]">
            <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] lg:text-[2.4rem]">{side.recentTitle}</h3>
            <ul className="mt-4 space-y-4 lg:mt-[2rem] lg:space-y-[2rem]">
              {recent.slice(0, 3).map((item) => (
                <li key={item.id}>
                  <Link href={item.url} className="group flex items-center gap-3 lg:gap-[1.6rem]">
                    <span className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl lg:size-[8.4rem] lg:rounded-[1.4rem]">
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 8vw, 72px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-sans text-[0.72rem] font-semibold text-[var(--color-text-muted)] lg:text-[1rem]">{item.date}</span>
                      <span className="mt-0.5 line-clamp-2 block font-display text-[1.1rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand)] lg:mt-[0.4rem] lg:text-[1.6rem]">
                        {item.title}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal className="relative isolate min-w-0 overflow-hidden rounded-3xl bg-[var(--color-ink)] p-6 sm:col-span-2 lg:col-span-1 lg:rounded-[2.4rem] lg:p-[3.6rem]">
            <Icon name="PiCompass" className="absolute -bottom-10 -right-10 -z-10 size-44 text-[var(--color-chalk-7)] lg:-bottom-[6rem] lg:-right-[6rem] lg:size-[22rem]" />
            <span className="grid size-12 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.6rem]">
              <Icon name={side.cta.icon} className="size-6 lg:size-[2.6rem]" />
            </span>
            <h3 className="mt-4 font-display text-[1.6rem] font-semibold leading-tight text-[var(--color-white)] lg:mt-[2rem] lg:text-[2.8rem]">{side.cta.title}</h3>
            <p className="mt-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-75)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{side.cta.text}</p>
            <Link href={side.cta.buttonUrl} className={`${buttonClass} ${buttonSize} mt-5 lg:mt-[2.8rem]`}>
              {side.cta.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
};
