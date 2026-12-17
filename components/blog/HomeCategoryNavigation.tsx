"use client";

import Link from "next/link";
import { useState } from "react";
import type { Category } from "@/types/wordpress";

interface HomeCategoryNavigationProps {
  categories: Category[];
}

export function HomeCategoryNavigation({
  categories,
}: HomeCategoryNavigationProps) {
  const visibleCategories = categories.filter(
    (category) => category.slug !== "uncategorized",
  );
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  if (visibleCategories.length === 0) return null;

  return (
    <nav aria-label="Categorias do blog">
      <ul className="grid grid-cols-2 gap-px bg-[#d9d9d9] md:grid-cols-5">
        {visibleCategories.map((category, index) => {
          const children = (category.children?.nodes ?? []).filter(
            (child) => child.slug !== "uncategorized",
          );
          const isOpen = openSlug === category.slug;
          const menuId = `home-category-${category.databaseId}`;

          return (
            <li
              key={category.databaseId}
              className={`relative min-w-0 bg-white ${index === visibleCategories.length - 1 && visibleCategories.length % 2 === 1 ? "col-span-2 md:col-span-1" : ""}`}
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
                    const isTouchLayout = window.matchMedia("(hover: none)").matches;
                    if (event.detail === 0 || !isTouchLayout) {
                      setOpenSlug(category.slug);
                    } else {
                      setOpenSlug((current) =>
                        current === category.slug ? null : category.slug,
                      );
                    }
                  }}
                  className={`flex min-h-[4.25rem] w-full items-center px-4 py-3 text-left font-display text-sm font-normal leading-[1.4] transition-colors duration-200 motion-reduce:transition-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7c05f2] sm:px-5 md:min-h-[4.5rem] md:text-[13px] ${isOpen ? "bg-[#0d0d0d] text-white" : "bg-white text-[#0d0d0d] hover:bg-[#f1f1f1]"}`}
                >
                  {category.name}
                </button>
              ) : (
                <Link
                  href={`/${category.slug}`}
                  className="flex min-h-[4.25rem] items-center px-4 py-3 font-display text-sm font-normal leading-[1.4] text-[#0d0d0d] transition-colors duration-200 motion-reduce:transition-none hover:bg-[#f1f1f1] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7c05f2] sm:px-5 md:min-h-[4.5rem] md:text-[13px]"
                >
                  {category.name}
                </Link>
              )}

              {children.length > 0 && (
                <div
                  id={menuId}
                  aria-hidden={!isOpen}
                  className={`${isOpen ? "grid" : "hidden"} gap-3 bg-white px-4 py-4 shadow-[0_10px_24px_rgba(13,13,13,0.14)] md:absolute md:left-0 md:top-full md:z-30 md:w-72 md:border md:border-[#d9d9d9] md:px-5 ${index >= visibleCategories.length - 2 ? "md:right-0 md:left-auto" : ""}`}
                >
                  <Link
                    href={`/${category.slug}`}
                    onClick={() => setOpenSlug(null)}
                    className="text-sm font-normal text-[#0d0d0d] underline underline-offset-4 hover:text-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                  >
                    Ver todas: {category.name}
                  </Link>
                  <ul className="grid gap-x-4 gap-y-2 sm:grid-cols-2 md:grid-cols-1">
                    {children.map((child) => (
                      <li key={child.databaseId}>
                        <Link
                          href={`/${child.slug}`}
                          onClick={() => setOpenSlug(null)}
                          className="block text-sm leading-5 text-[#373435] underline decoration-transparent underline-offset-4 hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                        >
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
