type Props = {
  label: string;
  light?: boolean;
  center?: boolean;
};

/** The small label over a section title: spaced copper capitals between two short lines when centred, one line before them otherwise */
export const SectionLabel = ({ label, light = false, center = false }: Props) => {
  const line = `h-px w-6 shrink-0 lg:w-[3rem] ${light ? "bg-[var(--color-brand-light)]" : "bg-[var(--color-brand)]"}`;
  return (
    <p
      className={`flex max-w-full items-center gap-2.5 font-sans text-[0.74rem] font-bold uppercase leading-tight tracking-[0.18em] lg:gap-[1rem] lg:text-[1rem] ${center ? "justify-center" : ""} ${
        light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"
      }`}
    >
      <span aria-hidden="true" className={line} />
      <span className="min-w-0">{label}</span>
      {center && <span aria-hidden="true" className={line} />}
    </p>
  );
};
