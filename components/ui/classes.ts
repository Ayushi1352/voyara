/*
  Sizes from 1024px up are in rem on a 1920px canvas
  (the root font is 100vw / 124 there, at most 15.5px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled). Phones and tablets use a 16px root font and their own sizes.
*/

/**
  The content box of every section: at most 1920px wide and centred, so on wider screens or when the browser is zoomed
  out the section background still fills the screen while the content stays where it is. Its side gutters are the same
  as the header's, so content lines up with the logo and the button: 16px on phones, 24px / 40px on tablets, 6rem from 1024px up.
*/
export const container = "mx-auto max-w-[124rem] px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** The space above and below every section (--section-gap is set on the page frame in the layout, the same on every screen) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Sections are reached by links under the fixed header, so they stop just below it */
export const scrollMargin = "scroll-mt-20 lg:scroll-mt-[9rem]";

/** The background of a section: white or warm sand, passed in by the page so the bands alternate */
export const toneClass = { main: "bg-[var(--color-bg-main)]", tint: "bg-[var(--color-bg-tint)]" };

/** The small label above a form field */
export const fieldLabel = "mb-2 block font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:mb-[0.8rem] lg:text-[1.15rem]";

/** Text fields, lists and the message box on light cards: white, a thin border, a copper border when in focus */
export const fieldClass =
  "block w-full min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-main)] px-4 py-3 font-sans text-[0.95rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:bg-[var(--color-white)] lg:rounded-[1rem] lg:border-[0.0625rem] lg:px-[1.6rem] lg:py-[1.2rem] lg:text-[1.2rem]";

/** The same field on green (the newsletter): a frosted field with light text */
export const darkFieldClass =
  "block w-full min-w-0 rounded-full border border-[var(--color-chalk-14)] bg-[var(--color-chalk-7)] px-5 py-3 font-sans text-[0.95rem] text-[var(--color-chalk)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-chalk-55)] focus:border-[var(--color-brand-light)] lg:border-[0.0625rem] lg:px-[2rem] lg:py-[1.3rem] lg:text-[1.2rem]";

/** Shared shape of the buttons (pills): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-12 gap-2.5 rounded-full px-6 text-[0.92rem] lg:h-[4.6rem] lg:gap-[0.9rem] lg:px-[2.8rem] lg:text-[1.15rem]";

/** Copper button with white text (the main action): a deeper copper on hover */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-brand)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-300 hover:bg-[var(--color-brand-deep)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on photos and green: a faint light outline, filled white with green text on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-chalk-55)] font-sans font-semibold text-[var(--color-white)] backdrop-blur-sm transition-colors duration-300 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]";

/** Green button on light pages: turns copper on hover */
export const darkButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] font-sans font-semibold text-[var(--color-white)] transition-colors duration-300 hover:bg-[var(--color-brand)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on light pages: a soft outline, green fill on hover */
export const lightOutlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-border-strong)] bg-[var(--color-white)] font-sans font-semibold text-[var(--color-ink)] transition-colors duration-300 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";

/** The round arrow buttons of the sliders (previous / next) on light pages */
export const roundArrowClass =
  "grid size-11 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)] lg:size-[4.8rem] lg:border-[0.0625rem]";

/** The pills that pick a category (tours, hotels, gallery, FAQ…); the chosen one is green */
export const pillClass = (selected: boolean) =>
  `shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 font-sans text-[0.88rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.1rem] lg:text-[1.15rem] ${
    selected
      ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-white)]"
      : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
  }`;

/** The row the pills sit in: one row that scrolls sideways on phones, wrapped and centred from 640px up */
export const pillRow = "-mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:gap-[1.2rem]";
