import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
};

/**
 * The banner at the top of every inner page: the mountain road photo across the full width under a deep green shade
 * that is darker at the foot (the see-through header sits on its top). Centred: the page title in large white serif
 * letters and, under it, the path ("Home · About Us") on a frosted pill, the current page in light copper.
 */
export const Breadcrumb = ({ data, globalUI }: Props) => {
  if (!data) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)]">
      <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-deep-70)_0%,var(--color-ink-deep-45)_45%,var(--color-ink-deep-70)_100%)]" />
      <div className={`${container} flex min-h-[16.5rem] flex-col items-center justify-end pb-10 pt-28 text-center sm:min-h-[18rem] lg:min-h-[42rem] lg:pb-[6rem] lg:pt-[17rem]`}>
        <h1
          data-reveal
          className="max-w-[40rem] break-words font-display text-[length:clamp(2.2rem,10vw,3rem)] font-semibold leading-[1.08] text-[var(--color-white)] md:text-[3.6rem] lg:max-w-[100rem] lg:text-[6.4rem]"
        >
          {data.title}
        </h1>
        <nav data-reveal aria-label={globalUI.breadcrumbLabel} className="mt-4 max-w-full lg:mt-[2.4rem]">
          <ol className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-[var(--color-white-20)] bg-[var(--color-white-12)] px-4 py-2 font-sans text-[0.8rem] font-semibold backdrop-blur-md sm:gap-x-3 sm:px-5 sm:py-2.5 sm:text-[0.88rem] lg:gap-x-[1.2rem] lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.1rem] lg:text-[1.2rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex items-center gap-2 sm:gap-3 lg:gap-[1.2rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-chalk-75)] sm:size-3.5 lg:size-[1.3rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-white)] transition-colors hover:text-[var(--color-brand-light)]">
                    {path.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[var(--color-brand-light)]">
                    {path.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
};
