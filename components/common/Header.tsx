"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { HeaderData, CompanyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/classes";
import { isCurrent } from "@/components/ui/links";

type Props = {
  data?: HeaderData;
  company: CompanyData;
};

/** The side padding of both bars: the page's gutters, and on screens wider than the 1920px canvas the content stays centred */
const barPadding = "px-4 sm:px-6 md:px-10 lg:px-[max(6rem,calc((100%-112rem)/2))]";

/**
 * Fixed over the top of every page. Every page starts with a photo (the home slider or the banner of an inner page), so at
 * the top the header is see-through: white logo and links over the photo, and from 1024px up a slim bar above it with
 * the phone, the e-mail, the hours and on the right the "Book a Tour" link, split from the menu by a faint line.
 * Once the page scrolls the slim bar folds away and the menu bar turns white with green links and a soft shadow.
 * Links: the current page (and its detail pages) copper with a small dot under it, the others turn copper on hover.
 * The copper "Plan My Trip" pill sits on the right. Phones and tablets get a round menu button that slides in a green
 * drawer from the right: the links compact so all of them fit, the button and the "Book a Tour" link at its foot.
 */
export const Header = ({ data, company }: Props) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* the slim bar above the menu, from 1024px up; it folds away on scroll */}
      <div
        className={`hidden overflow-hidden border-b-[0.0625rem] border-[var(--color-chalk-14)] transition-[max-height,opacity] duration-300 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-[4.4rem] opacity-100"
        }`}
      >
        <div className={`flex h-[4.4rem] items-center gap-[3.2rem] font-sans text-[1.1rem] text-[var(--color-chalk-75)] ${barPadding}`}>
          {data.topBar.items.map((item) => {
            const content = (
              <>
                <Icon name={item.icon} className="size-[1.4rem] text-[var(--color-brand-light)]" />
                {item.text}
              </>
            );
            return item.url ? (
              <a key={item.id} href={item.url} className="flex items-center gap-[0.7rem] transition-colors hover:text-[var(--color-white)]">
                {content}
              </a>
            ) : (
              <span key={item.id} className="flex items-center gap-[0.7rem]">
                {content}
              </span>
            );
          })}
          <Link href={data.topBar.linkUrl} className="ml-auto flex items-center gap-[0.8rem] font-semibold text-[var(--color-white)] transition-colors hover:text-[var(--color-brand-light)]">
            <Icon name={data.topBar.linkIcon} className="size-[1.5rem] text-[var(--color-brand-light)]" />
            {data.topBar.linkText}
          </Link>
        </div>
      </div>

      <div
        className={`flex items-center gap-4 transition-[height,background-color,box-shadow] duration-300 lg:gap-[3rem] ${barPadding} ${
          scrolled ? "h-16 bg-[var(--color-bg-main)] shadow-[0_0.6rem_2.4rem_var(--color-shadow-soft)] lg:h-[7.6rem]" : "h-[4.75rem] bg-transparent lg:h-[9rem]"
        }`}
      >
        <Link href={data.logoUrl} onClick={close} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-85">
          <Logo company={company} tone={scrolled ? "dark" : "light"} className="text-[0.85rem] lg:text-[1.45rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-[0.4rem]">
            {data.navLinks.map((link) => {
              const current = isCurrent(link.url, pathname);
              return (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    aria-current={current && link.url === pathname ? "page" : undefined}
                    className={`relative flex items-center whitespace-nowrap px-[1.4rem] py-[1.2rem] font-sans text-[1.35rem] font-semibold leading-none transition-colors duration-300 after:absolute after:bottom-[0.2rem] after:left-1/2 after:size-[0.5rem] after:-translate-x-1/2 after:rounded-full after:transition-transform after:duration-300 ${
                      current ? "after:scale-100" : "after:scale-0"
                    } ${
                      current
                        ? scrolled
                          ? "text-[var(--color-brand)] after:bg-[var(--color-brand)]"
                          : "text-[var(--color-brand-light)] after:bg-[var(--color-brand-light)]"
                        : scrolled
                          ? "text-[var(--color-ink)] hover:text-[var(--color-brand)]"
                          : "text-[var(--color-white)] hover:text-[var(--color-brand-light)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Link
            href={data.buttonUrl}
            aria-current={pathname === data.buttonUrl ? "page" : undefined}
            className={`${buttonClass} h-11 gap-2 rounded-full px-5 text-[0.88rem] max-sm:hidden lg:h-[4.8rem] lg:gap-[0.8rem] lg:px-[2.6rem] lg:text-[1.2rem]`}
          >
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={data.openMenuLabel}
            className={`grid size-11 place-items-center rounded-full border transition-colors lg:hidden ${
              scrolled
                ? "border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-white)]"
                : "border-[var(--color-chalk-55)] text-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
            }`}
          >
            <Icon name="PiListBold" className="size-5" />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 bg-[var(--color-overlay)] transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a green drawer from the right, the full height of the screen */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`fixed inset-y-0 right-0 flex w-[min(24rem,90vw)] flex-col bg-[var(--color-ink)] transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[4.75rem] shrink-0 items-center justify-between gap-3 border-b border-[var(--color-ink-line)] px-5">
          <Logo company={company} className="min-w-0 text-[0.8rem]" />
          <button
            type="button"
            onClick={close}
            aria-label={data.closeMenuLabel}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)]"
          >
            <Icon name="PiXBold" className="size-5" />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
          {data.navLinks.map((link) => (
            <li key={link.id} className="border-b border-[var(--color-ink-line)]">
              <Link
                href={link.url}
                onClick={close}
                aria-current={pathname === link.url ? "page" : undefined}
                className={`group flex items-baseline gap-3 py-2.5 font-display text-[1.3rem] font-semibold transition-colors ${
                  isCurrent(link.url, pathname) ? "text-[var(--color-brand-light)]" : "text-[var(--color-chalk)] hover:text-[var(--color-brand-light)]"
                }`}
              >
                {link.label}
                <Icon name="PiArrowUpRightBold" className="ml-auto size-4 self-center text-[var(--color-brand-light)] transition-transform group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="shrink-0 space-y-3 border-t border-[var(--color-ink-line)] p-4">
          <Link href={data.buttonUrl} onClick={close} className={`${buttonClass} h-12 w-full gap-2 rounded-full text-[0.95rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-5`} />
          </Link>
          <Link
            href={data.topBar.linkUrl}
            onClick={close}
            className="flex items-center justify-center gap-2 font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]"
          >
            <Icon name={data.topBar.linkIcon} className="size-4 text-[var(--color-brand-light)]" />
            {data.topBar.linkText}
          </Link>
        </div>
      </nav>
    </header>
  );
};
