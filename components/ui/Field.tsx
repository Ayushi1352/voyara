import type { FormField } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { fieldClass, fieldLabel } from "@/components/ui/classes";

type Props = {
  id: string;
  name: string;
  field: FormField;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  /** a message box of this many lines instead of a one-line field */
  rows?: number;
  /** the message box grows to fill the height its row is given (from 1024px up) */
  grow?: boolean;
  /** a list to pick from instead of a text field (the placeholder is its first, empty choice) */
  options?: string[];
  /** the choice a list starts on (else the placeholder) */
  defaultOption?: string;
  className?: string;
};

/**
 * One field of a form: its label and the text field, the message box or the list (a small caret on its right). Every
 * form of the site uses it, so they all look the same.
 */
export const Field = ({ id, name, field, type = "text", autoComplete, required = true, rows, grow, options, defaultOption, className = "" }: Props) => (
  <div className={`min-w-0 ${grow ? "lg:flex lg:flex-col" : ""} ${className}`}>
    <label htmlFor={id} className={fieldLabel}>
      {field.label}
    </label>
    {options ? (
      <div className="relative">
        <select id={id} name={name} required={required} defaultValue={defaultOption ?? ""} className={`${fieldClass} appearance-none pr-10 lg:pr-[4rem]`}>
          <option value="" disabled>
            {field.placeholder}
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <Icon name="PiCaretDownBold" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)] lg:right-[1.6rem] lg:size-[1.4rem]" />
      </div>
    ) : rows ? (
      <textarea id={id} name={name} rows={rows} required={required} placeholder={field.placeholder} className={`${fieldClass} resize-y ${grow ? "lg:flex-1" : ""}`} />
    ) : (
      <input id={id} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={field.placeholder} className={fieldClass} />
    )}
  </div>
);
