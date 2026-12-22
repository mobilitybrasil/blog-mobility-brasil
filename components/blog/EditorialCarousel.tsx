"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRightIcon } from "@/components/layout/icons";
import { formatDate, stripHtml } from "@/lib/format";
import type { PostListItem } from "@/types/wordpress";
import { WordPressImage } from "./WordPressImage";

interface EditorialCarouselProps {
  /** The three newest articles; all slides remain in the server-rendered HTML. */
  posts: PostListItem[];
}

function postHref(post: PostListItem): string {
  const category = post.categories?.nodes[0]?.slug ?? "sem-categoria";
  return `/${category}/${post.slug}`;
}

export function EditorialCarousel({ posts }: EditorialCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const reduceMotionRef = useRef(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const syncTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.clientWidth || 1;
    const position = track.scrollLeft / slideWidth;
    const selectedSlot = Math.round(position);
    const activeIndex = posts.length
      ? ((selectedSlot % posts.length) + posts.length) % posts.length
      : 0;
    setCurrentIndex(activeIndex);

    track.querySelectorAll<HTMLElement>("[data-editorial-slide]").forEach((slide, index) => {
      const distance = Math.max(-1, Math.min(1, index - position));
      slide.style.setProperty("--editorial-image-shift", `${distance * 7}px`);
      slide.style.setProperty("--editorial-copy-shift", `${distance * -5}px`);
    });
  }, [posts.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || posts.length === 0) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let settleTimer: number | undefined;
    const updateMotion = () => {
      reduceMotionRef.current = motionQuery.matches;
      if (motionQuery.matches) {
        track.querySelectorAll<HTMLElement>("[data-editorial-slide]").forEach((slide) => {
          slide.style.setProperty("--editorial-image-shift", "0px");
          slide.style.setProperty("--editorial-copy-shift", "0px");
        });
      }
    };
    const onScroll = () => {
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const slideWidth = track.clientWidth || 1;
        const selectedSlot = Math.round(track.scrollLeft / slideWidth);
        const firstMiddleSlot = posts.length;
        const afterMiddleSlot = posts.length * 2;

        if (selectedSlot < firstMiddleSlot || selectedSlot >= afterMiddleSlot) {
          const canonicalIndex = ((selectedSlot % posts.length) + posts.length) % posts.length;
          track.scrollTo({
            left: (firstMiddleSlot + canonicalIndex) * slideWidth,
            behavior: "instant",
          });
          syncTrack();
        }
      }, 140);

      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        syncTrack();
      });
    };

    track.scrollLeft = track.clientWidth * posts.length;
    updateMotion();
    syncTrack();
    motionQuery.addEventListener("change", updateMotion);
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (settleTimer !== undefined) window.clearTimeout(settleTimer);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [posts.length, syncTrack]);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.clientWidth || 1;
    const currentSlot = Math.round(track.scrollLeft / slideWidth);
    const canonicalIndex = ((index % posts.length) + posts.length) % posts.length;
    const candidates = [canonicalIndex, canonicalIndex + posts.length, canonicalIndex + posts.length * 2];
    const targetSlot = candidates.reduce((closest, candidate) =>
      Math.abs(candidate - currentSlot) < Math.abs(closest - currentSlot) ? candidate : closest,
    );

    track.scrollTo({
      left: targetSlot * slideWidth,
      behavior: reduceMotionRef.current ? "instant" : "smooth",
    });
  }

  function moveBy(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.clientWidth || 1;
    const currentSlot = Math.round(track.scrollLeft / slideWidth);
    const canonicalIndex = ((currentSlot % posts.length) + posts.length) % posts.length;

    track.scrollTo({
      left: (posts.length + canonicalIndex + direction) * slideWidth,
      behavior: reduceMotionRef.current ? "instant" : "smooth",
    });
  }

  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="recent-stories-heading" className="min-w-0">
      <div className="mb-3 flex items-center justify-between gap-4 sm:mb-4">
        <h2
          id="recent-stories-heading"
          className="font-display text-sm font-medium leading-5 text-[#373435]"
        >
          Publicações recentes
        </h2>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span aria-live="polite" aria-atomic="true" className="sr-only">
            Artigo {currentIndex + 1} de {posts.length}
          </span>
          <div role="group" aria-label="Escolher publicação" className="flex items-center gap-1.5">
            {posts.map((post, index) => (
              <button
                key={post.databaseId}
                type="button"
                aria-label={`Ir para publicação ${index + 1}: ${post.title}`}
                aria-current={currentIndex === index ? "true" : undefined}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2] motion-reduce:transition-none ${currentIndex === index ? "w-6 bg-[#7c05f2]" : "w-1.5 bg-[#b9b7b8] hover:bg-[#555]"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1 rounded-full border border-[#e2dfe1] bg-[#f1efef] p-1">
            <button
              type="button"
              aria-label="Publicação anterior"
              onClick={() => moveBy(-1)}
              className="group flex size-9 items-center justify-center rounded-full text-[#454143] transition-[background-color,color,transform] duration-200 hover:bg-[#7c05f2] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2] motion-reduce:transition-none"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                <path d="M12.5 4.5 7 10l5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Próxima publicação"
              onClick={() => moveBy(1)}
              className="group flex size-9 items-center justify-center rounded-full text-[#454143] transition-[background-color,color,transform] duration-200 hover:bg-[#7c05f2] hover:text-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2] motion-reduce:transition-none"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
                <path d="m7.5 4.5 5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Três artigos mais recentes. Arraste para navegar."
        tabIndex={0}
        className="editorial-track editorial-banner-track flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-[#dedede] bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2]"
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          dragRef.current = {
            startX: event.clientX,
            startScrollLeft: event.currentTarget.scrollLeft,
            moved: false,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 5) drag.moved = true;
          if (drag.moved) {
            event.preventDefault();
            event.currentTarget.scrollLeft = drag.startScrollLeft - delta;
          }
        }}
        onPointerUp={() => {
          if (dragRef.current.moved) {
            suppressClickRef.current = true;
            window.setTimeout(() => { suppressClickRef.current = false; }, 0);
          }
          dragRef.current.moved = false;
        }}
        onPointerCancel={() => { dragRef.current.moved = false; }}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          if (event.key === "ArrowRight") {
            event.preventDefault();
            moveBy(1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            moveBy(-1);
          }
        }}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {[...posts, ...posts, ...posts].map((post, index) => {
          const cycle = Math.floor(index / posts.length);
          const postIndex = index % posts.length;
          const href = postHref(post);
          const image = post.featuredImage?.node;
          const category = post.categories?.nodes[0]?.name;
          const excerpt = stripHtml(post.excerpt);

          return (
            <article
              key={`${cycle}-${post.databaseId}`}
              data-editorial-slide
              role="group"
              aria-roledescription="slide"
              aria-label={`${postIndex + 1} de ${posts.length}`}
              aria-hidden={cycle !== 1}
              className="editorial-banner-slide grid w-full min-w-0 shrink-0 snap-start"
            >
              <Link
                href={href}
                aria-label={`Ler artigo: ${post.title}`}
                tabIndex={cycle === 1 ? undefined : -1}
                draggable={false}
                className="editorial-banner-image relative block aspect-[5/3] overflow-hidden bg-[#f4f3f1] focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#7c05f2]"
              >
                {image?.sourceUrl && (
                  <WordPressImage
                    src={image.sourceUrl}
                    srcSet={image.srcSet}
                    alt={image.altText ?? post.title}
                    fill
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="editorial-banner-art object-contain"
                    priority={cycle === 1 && postIndex === 0}
                    width={image.mediaDetails?.width}
                    height={image.mediaDetails?.height}
                  />
                )}
              </Link>

              <div className="editorial-banner-copy flex min-w-0 flex-col justify-center px-5 py-5 sm:px-7 sm:py-7 md:px-8 lg:px-10">
                <p className="text-xs leading-5 text-[#5a5758] sm:text-sm">
                  {category ? `${category} · ` : ""}
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>
                <h3 className="mt-2 font-display text-[1.45rem] font-medium leading-[1.18] tracking-[-0.02em] text-[#171416] sm:text-[1.8rem] lg:text-[2rem]">
                  <Link
                    href={href}
                    tabIndex={cycle === 1 ? undefined : -1}
                    className="decoration-1 underline decoration-transparent underline-offset-4 transition-colors hover:text-[#6b08ce] hover:decoration-[#6b08ce] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2]"
                  >
                    {post.title}
                  </Link>
                </h3>
                {excerpt && (
                  <p className="mt-3 line-clamp-3 max-w-[50ch] text-sm leading-[1.6] text-[#4d494b] sm:mt-4 sm:text-base">
                    {excerpt}
                  </p>
                )}
                <Link
                  href={href}
                  tabIndex={cycle === 1 ? undefined : -1}
                  className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[#7c05f2] px-5 text-sm font-semibold text-white shadow-[0_5px_16px_rgba(124,5,242,0.18)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#6500c9] hover:shadow-[0_8px_20px_rgba(124,5,242,0.24)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7c05f2] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  Ler artigo
                  <ArrowUpRightIcon className="size-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
