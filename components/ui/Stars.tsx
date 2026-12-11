import { Icon } from "@/components/ui/Icon";

type Props = {
  count: number;
  className?: string;
};

/** A row of five gold stars, the missing ones faint (the count comes from templates.json) */
export const Stars = ({ count, className = "size-4 lg:size-[1.4rem]" }: Props) => (
  <span className="flex items-center gap-0.5 lg:gap-[0.2rem]" aria-hidden="true">
    {Array.from({ length: 5 }, (_, index) => (
      <Icon key={index} name="PiStarFill" className={`${className} ${index < Math.round(count) ? "text-[var(--color-gold)]" : "text-[var(--color-border-strong)]"}`} />
    ))}
  </span>
);
