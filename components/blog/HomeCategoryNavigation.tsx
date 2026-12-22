"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/types/wordpress";

interface HomeCategoryNavigationProps {
  categories: Category[];
}

export function HomeCategoryNavigation({ categories }: HomeCategoryNavigationProps) {
  const visibleCategories = categories.filter(
    (category) => category.slug !== "uncategorized",
  );
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  if (visibleCategories.length === 0) return null;

  return (
    <nav aria-labelledby="home-categories-heading" className="min-w-0">
      <div className="mb-3 flex items-end justify-between gap-3 sm:mb-4">
        <h2
          id="home-categories-heading"
          className="font-display text-lg font-medium leading-tight tracking-[-0.01em] text-[#171416] sm:text-xl"
        >
          Explore por categoria
        </h2>
        <Link
          href="/categorias"
          className="shrink-0 text-sm text-[#373435] underline decoration-[#a6a6a6] underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          Todas as categorias
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-2 md:grid-cols-5">
        {visibleCategories.map((category) => {
          const children = (category.children?.nodes ?? []).filter(
            (child) => child.slug !== "uncategorized",
          );
          const isOpen = openSlug === category.slug;
          const menuId = `home-category-${category.databaseId}`;

          return (
            <li
              key={category.databaseId}
              className={`relative min-w-0 rounded-xl border bg-white transition-colors duration-200 motion-reduce:transition-none ${isOpen ? "border-[#aaa] md:z-20" : "border-[#dedede] hover:border-[#aaa]"}`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && children.length > 0) {
                  setOpenSlug(category.slug);
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse") setOpenSlug(null);
              }}
              onFocusCapture={() => {
                if (children.length > 0) setOpenSlug(category.slug);
              }}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setOpenSlug(null);
                }
              }}
              onKeyDownCapture={(event) => {
                if (event.key === "Escape") {
                  setOpenSlug(null);
                  (event.currentTarget.querySelector("button") as HTMLButtonElement | null)?.focus();
                }
              }}
            >
              {children.length > 0 ? (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  onClick={(event) => {
                    const mouseClick = event.detail > 0 && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
                    if (mouseClick) {
                      setOpenSlug(category.slug);
                      return;
                    }
                    setOpenSlug((current) => current === category.slug ? null : category.slug);
                  }}
                  className="flex min-h-[3.75rem] w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left font-display text-sm font-medium leading-[1.35] text-[#171416] transition-colors duration-200 hover:bg-[#f7f6f5] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7c05f2] motion-reduce:transition-none sm:px-4 md:min-h-[4rem] md:text-[13px]"
                >
                  <span>{category.name}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`size-3.5 shrink-0 text-[#6b6668] transition-transform duration-200 ${isOpen ? "rotate-180" : ""} motion-reduce:transition-none`}
                  >
                    <path d="m3.5 6 4.5 4 4.5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ) : (
                <Link
                  href={`/${category.slug}`}
                  className="flex min-h-[3.75rem] items-center rounded-xl px-3.5 py-3 font-display text-sm font-medium leading-[1.35] text-[#171416] transition-colors duration-200 hover:bg-[#f7f6f5] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7c05f2] motion-reduce:transition-none sm:px-4 md:min-h-[4rem] md:text-[13px]"
                >
                  {category.name}
                </Link>
              )}

              {children.length > 0 && (
                <div
                  id={menuId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:absolute md:left-0 md:top-[calc(100%+0.5rem)] md:z-30 md:w-72 ${isOpen ? "visible translate-y-0 opacity-100 md:visible md:translate-y-0 md:opacity-100" : "invisible pointer-events-none -translate-y-1 opacity-0 md:invisible"} ${visibleCategories.indexOf(category) >= visibleCategories.length - 2 ? "md:right-0 md:left-auto" : ""}`}
                >
                  <div className="min-h-0 overflow-hidden rounded-xl border border-[#dedede] bg-white p-4 md:p-5">
                    <Link
                      href={`/${category.slug}`}
                      onClick={() => setOpenSlug(null)}
                      className="inline-block text-sm font-medium text-[#171416] underline decoration-[#aaa] underline-offset-4 hover:text-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                    >
                      Ver todos em {category.name}
                    </Link>
                    <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2 md:grid-cols-1">
                      {children.map((child) => (
                        <li key={child.databaseId}>
                          <Link
                            href={`/${child.slug}`}
                            onClick={() => setOpenSlug(null)}
                            className="block text-sm leading-5 text-[#494547] underline decoration-transparent underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                          >
                            {child.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
