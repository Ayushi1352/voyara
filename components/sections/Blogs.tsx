import Link from "next/link";
import type { BlogItem, BlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, lightOutlineButtonClass, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BlogsData;
  /** every story (the blog page's list); the first three are shown */
  items?: BlogItem[];
  tone?: keyof typeof toneClass;
};

/**
 * Three travel stories (see BlogCard) in a row from 1024px up, two on tablets (the third hidden), one on phones.
 * The heading on the left and, when the section has one, the outlined "All stories" button on the right.
 */
export const Blogs = ({ data, items = [], tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          {data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} shrink-0 self-start lg:self-auto`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {items.slice(0, 3).map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 90} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
              <BlogCard item={item} readMoreText={data.readMoreText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
