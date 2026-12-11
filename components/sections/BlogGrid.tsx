"use client";

import { useState } from "react";
import type { BlogGridData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { container, pillClass, pillRow, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BlogGridData;
  tone?: keyof typeof toneClass;
};

/** The blog page: the pills by topic ("All" first), then every story of the chosen topic, three in a row from 1024px up */
export const BlogGrid = ({ data, tone = "main" }: Props) => {
  const [active, setActive] = useState("all");
  if (!data) return null;

  const pills = [{ id: "all", label: data.allLabel }, ...data.filters];
  const shown = active === "all" ? data.items : data.items.filter((item) => item.category === pills.find((pill) => pill.id === active)?.label);

  return (
    <section className={`${toneClass[tone]} ${sectionSpace}`}>
      <div className={container}>
        <div role="group" aria-label={data.filterLabel} className={pillRow}>
          {pills.map((pill) => (
            <button key={pill.id} type="button" aria-pressed={pill.id === active} onClick={() => setActive(pill.id)} className={pillClass(pill.id === active)}>
              {pill.label}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {shown.map((item) => (
            <li key={item.id} className="min-w-0 transition-opacity duration-500 starting:opacity-0">
              <BlogCard item={item} readMoreText={data.readMoreText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
