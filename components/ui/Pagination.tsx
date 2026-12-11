import type { PaginationData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fill } from "@/components/ui/text";

type Props = {
  data: PaginationData;
  current: number;
  count: number;
  onChange: (page: number) => void;
};

const arrowClass =
  "grid size-11 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors enabled:hover:bg-[var(--color-ink)] enabled:hover:text-[var(--color-white)] disabled:opacity-40 lg:size-[4.8rem] lg:border-[0.0625rem]";

/**
 * Page numbers under a grid, centred (like the blog page's): an arrow, one square button per page and an arrow. The
 * current page is blue, the others outlined; the arrows are dimmed at either end. Nothing shows when there is one page.
 */
export const Pagination = ({ data, current, count, onChange }: Props) => {
  if (count < 2) return null;

  return (
    <nav aria-label={data.label} className="mt-10 flex justify-center lg:mt-[4rem]">
      <ul className="flex items-center gap-2 lg:gap-[1rem]">
        <li>
          <button type="button" aria-label={data.previousLabel} disabled={current === 1} onClick={() => onChange(current - 1)} className={arrowClass}>
            <Icon name="PiArrowLeftBold" className="size-4 lg:size-[1.6rem]" />
          </button>
        </li>
        {Array.from({ length: count }, (_, i) => i + 1).map((number) => (
          <li key={number}>
            <button
              type="button"
              aria-label={fill(data.pageLabel, { page: number })}
              aria-current={number === current ? "page" : undefined}
              onClick={() => onChange(number)}
              className={`grid size-11 place-items-center rounded-full font-sans text-[0.95rem] font-semibold transition-colors lg:size-[4.8rem] lg:text-[1.3rem] ${
                number === current
                  ? "bg-[var(--color-brand)] text-[var(--color-white)]"
                  : "border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-chalk)] lg:border-[0.0625rem]"
              }`}
            >
              {number}
            </button>
          </li>
        ))}
        <li>
          <button type="button" aria-label={data.nextLabel} disabled={current === count} onClick={() => onChange(current + 1)} className={arrowClass}>
            <Icon name="PiArrowRightBold" className="size-4 lg:size-[1.6rem]" />
          </button>
        </li>
      </ul>
    </nav>
  );
};
