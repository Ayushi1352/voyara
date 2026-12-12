"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass, container } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { fill } from "@/components/ui/text";

type Props = {
  data?: HeroData;
};

/** how long each slide stays before the next one fades in */
const SLIDE_TIME = 7000;

/**
 * The home page banner: a full-width photo slider. Each photo zooms in slowly while it shows and fades into the next
 * every few seconds (not with reduced motion, and not while the pointer is over the banner), under a green shade that
 * is darker on the left and at the foot. On the left: the label, the large white serif title (the highlighted words in
 * light copper italics), the text and the copper and outlined buttons. From 1024px up the right side lists the
 * slides' places, numbered, to pick one (the current one bright, with a copper line).
 */
export const HeroSection = ({ data }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.slides.length ?? 0;

  useEffect(() => {
    if (count < 2 || paused || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), SLIDE_TIME);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  if (!data) return null;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <section aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="relative isolate overflow-hidden bg-[var(--color-ink)]">
      {data.slides.map((slide, slideIndex) => (
        <div key={slide.id} aria-hidden={slideIndex !== index} className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ${slideIndex === index ? "opacity-100" : "opacity-0"}`}>
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority={slideIndex === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[8000ms] ease-out ${slideIndex === index ? "scale-110" : "scale-100"}`}
          />
        </div>
      ))}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--color-ink-deep-45)_0%,var(--color-ink-deep-20)_35%,var(--color-ink-deep-90)_100%)] lg:bg-[linear-gradient(90deg,var(--color-ink-deep-70)_0%,var(--color-ink-deep-20)_60%,var(--color-ink-deep-0)_100%)]"
      />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 hidden h-[40rem] bg-[linear-gradient(0deg,var(--color-ink-deep-70)_0%,var(--color-ink-deep-0)_100%)] lg:block" />

      <div className={`${container} flex flex-col pb-6 pt-32 sm:pb-8 sm:pt-36 lg:min-h-[66rem] lg:pb-[6rem] lg:pt-[15rem]`}>
        <div className="flex flex-1 items-center gap-[6rem]">
          <div className="min-w-0 flex-1">
            {data.slides.map((slide, slideIndex) =>
              slideIndex === index ? (
                <div key={slide.id} aria-live="polite" className="max-w-[40rem] transition-[opacity,transform] duration-700 starting:translate-y-4 starting:opacity-0 lg:max-w-[80rem]">
                  <p className="flex items-center gap-2.5 font-sans text-[0.74rem] font-bold uppercase tracking-[0.2em] text-[var(--color-brand-light)] lg:gap-[1rem] lg:text-[1.05rem]">
                    <span aria-hidden="true" className="h-px w-7 bg-[var(--color-brand-light)] lg:w-[3.6rem]" />
                    {data.label}
                  </p>
                  <h1 className="mt-4 break-words font-display text-[length:clamp(2.5rem,11vw,3.6rem)] font-semibold leading-[1.02] text-[var(--color-white)] md:text-[4.4rem] lg:mt-[2rem] lg:text-[8rem] lg:leading-[0.98]">
                    {slide.title} <em className="font-medium text-[var(--color-brand-light)]">{slide.titleHighlight}</em>
                  </h1>
                  <p className="mt-4 max-w-[34rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-chalk-75)] lg:mt-[2.4rem] lg:max-w-[60rem] lg:text-[1.4rem] lg:leading-[2.3rem]">{slide.text}</p>
                  <div className="mt-7 flex flex-wrap gap-3 lg:mt-[3.6rem] lg:gap-[1.4rem]">
                    <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
                      {data.primaryButton.text}
                      <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                    </Link>
                    <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
                      {data.secondaryButton.text}
                    </Link>
                  </div>
                </div>
              ) : null,
            )}
          </div>

          <ol className="hidden w-[26rem] shrink-0 lg:block">
            {data.slides.map((slide, slideIndex) => (
              <li key={slide.id}>
                <button
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className={`group flex w-full items-center gap-[1.6rem] border-l-[0.2rem] py-[1.4rem] pl-[2.4rem] text-left transition-colors duration-300 ${
                    slideIndex === index ? "border-[var(--color-brand-light)]" : "border-[var(--color-chalk-30)] hover:border-[var(--color-chalk)]"
                  }`}
                >
                  <span className={`font-sans text-[1.1rem] font-bold ${slideIndex === index ? "text-[var(--color-brand-light)]" : "text-[var(--color-chalk-55)]"}`}>{String(slideIndex + 1).padStart(2, "0")}</span>
                  <span
                    className={`font-display text-[2.2rem] font-semibold leading-tight transition-colors ${slideIndex === index ? "text-[var(--color-white)]" : "text-[var(--color-chalk-55)] group-hover:text-[var(--color-chalk)]"}`}
                  >
                    {slide.place}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* phones and tablets: small bars and arrows to change the slide */}
        <div className="mt-8 flex items-center justify-between gap-4 lg:hidden">
          <div className="flex gap-1.5">
            {data.slides.map((slide, slideIndex) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setIndex(slideIndex)}
                aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                aria-current={slideIndex === index ? "true" : undefined}
                className={`h-[3px] rounded-full transition-[width,background-color] duration-300 ${slideIndex === index ? "w-9 bg-[var(--color-brand-light)]" : "w-4 bg-[var(--color-chalk-30)]"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {[
              { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
              { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
            ].map((control) => (
              <button
                key={control.icon}
                type="button"
                onClick={() => go(control.step)}
                aria-label={control.label}
                className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]"
              >
                <Icon name={control.icon} className="size-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
