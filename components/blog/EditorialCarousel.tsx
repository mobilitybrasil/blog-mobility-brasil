"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { formatDate, stripHtml } from "@/lib/format";
import type { PostListItem } from "@/types/wordpress";
import { WordPressImage } from "./WordPressImage";

interface EditorialCarouselProps {
  /** Artigos em ordem cronológica; todos permanecem no HTML renderizado no servidor. */
  posts: PostListItem[];
}

function buildPostHref(post: PostListItem): string {
  const category = post.categories?.nodes[0]?.slug ?? "sem-categoria";
  return `/${category}/${post.slug}`;
}

export function EditorialCarousel({ posts }: EditorialCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);
  const frameRef = useRef<number | null>(null);
  const reduceMotionRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(posts.length > 3);
  const [current, setCurrent] = useState(1);

  const syncTrack = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const percent = maxScroll === 0 ? 0 : track.scrollLeft / maxScroll;
    setProgress(Math.round(percent * 100));
    setCanGoBack(track.scrollLeft > 2);
    setCanGoForward(track.scrollLeft < maxScroll - 2);

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>("[data-editorial-card]"),
    );
    const center = track.scrollLeft + track.clientWidth / 2;
    let firstVisibleIndex = -1;
    for (const [index, card] of cards.entries()) {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      if (firstVisibleIndex === -1 && card.offsetLeft + card.offsetWidth > track.scrollLeft + 2) {
        firstVisibleIndex = index;
      }
      if (!reduceMotionRef.current) {
        const offset = Math.max(-1, Math.min(1, (cardCenter - center) / track.clientWidth));
        card.style.setProperty("--editorial-parallax", `${offset * 2}px`);
      }
    }
    setCurrent(Math.max(1, firstVisibleIndex + 1));
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      reduceMotionRef.current = motionQuery.matches;
      if (motionQuery.matches) {
        track.querySelectorAll<HTMLElement>("[data-editorial-card]").forEach((card) => {
          card.style.setProperty("--editorial-parallax", "0px");
        });
      }
    };
    const onScroll = () => {
      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        syncTrack();
      });
    };
    updateMotion();
    syncTrack();
    motionQuery.addEventListener("change", updateMotion);
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    };
  }, [syncTrack, posts.length]);

  function moveTrack(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({
      left: direction * track.clientWidth * 0.76,
      behavior: reduceMotionRef.current ? "instant" : "smooth",
    });
  }

  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="recent-stories-heading" className="min-w-0">
      <div className="mb-4 flex items-end justify-between gap-4 border-b border-[#d9d9d9] pb-3 sm:mb-5">
        <div>
          <p className="mb-1 text-xs leading-5 tracking-[0.06em] text-[#555]">Leituras recentes</p>
          <h2
            id="recent-stories-heading"
            className="font-display text-[1.55rem] font-normal leading-[1.2] tracking-[-0.015em] text-[#0d0d0d] sm:text-[1.8rem]"
          >
            Publicações recentes
          </h2>
        </div>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span aria-live="off" className="hidden min-w-[3.25rem] text-right font-display text-xs tabular-nums text-[#555] sm:block">
            {String(current).padStart(2, "0")} / {String(posts.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Ver publicações anteriores"
            disabled={!canGoBack}
            onClick={() => moveTrack(-1)}
            className="flex size-10 items-center justify-center rounded-full border border-[#c8c8c8] text-lg text-[#0d0d0d] transition-colors hover:border-[#0d0d0d] hover:bg-[#f1f1f1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Ver próximas publicações"
            disabled={!canGoForward}
            onClick={() => moveTrack(1)}
            className="flex size-10 items-center justify-center rounded-full border border-[#c8c8c8] text-lg text-[#0d0d0d] transition-colors hover:border-[#0d0d0d] hover:bg-[#f1f1f1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Artigos recentes"
        tabIndex={0}
        className="editorial-track -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-3 sm:gap-5 lg:gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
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
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {posts.map((post, index) => {
          const href = buildPostHref(post);
          const image = post.featuredImage?.node;
          const category = post.categories?.nodes[0]?.name;
          const excerpt = stripHtml(post.excerpt);

          return (
            <article
              key={post.databaseId}
              data-editorial-card
              className="editorial-card min-w-0 shrink-0 basis-[84%] snap-start sm:basis-[47%] lg:basis-[31%]"
            >
              <Link
                href={href}
                aria-label={`Ler artigo: ${post.title}`}
                draggable={false}
                className="group mb-3 block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2] sm:mb-4"
              >
                <span className="relative block aspect-[5/3] overflow-hidden bg-[#f1f1f1]">
                  {image?.sourceUrl && (
                    <WordPressImage
                      src={image.sourceUrl}
                      srcSet={image.srcSet}
                      alt={image.altText ?? post.title}
                      fill
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 84vw"
                      className="object-contain transition-opacity duration-300 ease-out group-hover:opacity-90 motion-reduce:transition-none"
                      priority={index === 0}
                      width={image.mediaDetails?.width}
                      height={image.mediaDetails?.height}
                    />
                  )}
                </span>
              </Link>
              <p className="text-xs leading-[1.5] text-[#555]">
                {category ? `${category} · ` : ""}
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
              <h3 className="mt-1.5 font-display text-lg font-normal leading-[1.3] tracking-[-0.01em] text-[#0d0d0d] sm:text-xl">
                <Link
                  href={href}
                  className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
                >
                  {post.title}
                </Link>
              </h3>
              {excerpt && (
                <p className="mt-2 line-clamp-3 text-sm leading-[1.55] text-[#555]">
                  {excerpt}
                </p>
              )}
            </article>
          );
        })}
      </div>

      <div className="mt-2 flex items-center gap-4">
        <div
          role="progressbar"
          aria-label="Progresso pelas publicações"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-px flex-1 overflow-hidden bg-[#d9d9d9]"
        >
          <div
            className="h-full bg-[#555] transition-[width] duration-150 motion-reduce:transition-none"
            style={{ width: `${posts.length > 3 ? Math.max(8, progress) : 100}%` }}
          />
        </div>
        <Link
          href="/buscar"
          className="shrink-0 text-sm text-[#0d0d0d] underline decoration-[#a6a6a6] underline-offset-4 transition-colors hover:text-[#7c05f2] hover:decoration-[#7c05f2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c05f2]"
        >
          Buscar outros artigos
        </Link>
      </div>
    </section>
  );
}
