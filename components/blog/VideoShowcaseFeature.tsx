"use client";

import { useState } from "react";
import Image from "next/image";
import { AngleLeftIcon, AngleRightIcon } from "@/components/layout/icons";
import type { VideoShowcaseItem } from "@/lib/parseVideoShowcase";
import { WordPressImage } from "./WordPressImage";

interface VideoShowcaseFeatureProps {
  items: VideoShowcaseItem[];
}

export function VideoShowcaseFeature({ items }: VideoShowcaseFeatureProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playerRequested, setPlayerRequested] = useState(false);
  const [playError, setPlayError] = useState(false);
  const activeItem = items[activeIndex];

  if (!activeItem) return null;

  function selectVideo(index: number) {
    setActiveIndex((index + items.length) % items.length);
    setPlayerRequested(false);
    setPlayError(false);
  }

  return (
    <section
      aria-labelledby="video-showcase-heading"
      className="grid grid-cols-[minmax(0,1fr)_6.5rem] items-center gap-4 border-t border-[#d9d9d9] pt-5 sm:grid-cols-[minmax(0,1fr)_7rem] sm:gap-5"
    >
      <div className="min-w-0">
        <h3
          id="video-showcase-heading"
          className="font-display text-lg font-bold leading-tight tracking-[-0.015em] text-[#0d0d0d] sm:text-xl"
        >
          Seu lado #ILIMITADO
        </h3>
        <p className="mt-1.5 max-w-[42ch] text-xs leading-5 text-[#555] sm:text-sm">
          Histórias reais e experiências com tecnologia assistiva.
        </p>

        <h4
          className="mt-3 line-clamp-2 font-display text-sm font-semibold leading-snug text-[#0d0d0d] sm:text-base"
          aria-live="polite"
          aria-atomic="true"
        >
          {activeItem.title ?? `Vídeo ${activeIndex + 1}`}
        </h4>

        <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Alternar vídeos">
          <button
            type="button"
            onClick={() => selectVideo(activeIndex - 1)}
            aria-label="Vídeo anterior"
            disabled={items.length < 2}
            className="flex size-10 items-center justify-center rounded-full border border-[#a6a6a6] text-[#0d0d0d] transition-colors hover:border-[#0d0d0d] hover:bg-[#f1f1f1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
          >
            <AngleLeftIcon className="size-4" />
          </button>
          <span className="min-w-10 text-center text-xs tabular-nums text-[#555]" aria-live="off">
            {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => selectVideo(activeIndex + 1)}
            aria-label="Próximo vídeo"
            disabled={items.length < 2}
            className="flex size-10 items-center justify-center rounded-full border border-[#a6a6a6] text-[#0d0d0d] transition-colors hover:border-[#0d0d0d] hover:bg-[#f1f1f1] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2]"
          >
            <AngleRightIcon className="size-4" />
          </button>
        </div>
        {items.length > 1 && (
          <div className="mt-2 flex items-center gap-1.5" role="group" aria-label="Selecionar vídeo">
            {items.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Mostrar vídeo: ${item.title ?? `Vídeo ${index + 1}`}`}
                aria-pressed={activeIndex === index}
                onClick={() => selectVideo(index)}
                className={`h-1.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c05f2] ${activeIndex === index ? "w-7 bg-[#7c05f2]" : "w-3 bg-[#bdbdbd] hover:bg-[#737373]"}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[4px] bg-[#f1f1f1]">
        {activeItem.poster ? (
          <WordPressImage
            src={activeItem.poster}
            alt={`Capa do vídeo: ${activeItem.title ?? "Mobility Brasil"}`}
            sizes="(min-width: 768px) 112px, 104px"
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col justify-between bg-[#0d0d0d] p-2.5 text-white">
            <Image
              src="/logo-mobility-white.svg"
              alt=""
              width="76"
              height="20"
              loading="lazy"
              className="h-auto w-14"
            />
            <span className="border-l-2 border-[#7c05f2] pl-2 text-xs font-semibold leading-snug">
              {activeItem.title ?? "Vídeo Mobility Brasil"}
            </span>
          </div>
        )}

        {playerRequested ? (
          <video
            key={activeItem.src}
            src={activeItem.src}
            poster={activeItem.poster ?? undefined}
            controls
            autoPlay
            playsInline
            preload="none"
            aria-label={activeItem.title ?? `Vídeo ${activeIndex + 1}`}
            className="absolute inset-0 z-10 size-full bg-[#0d0d0d] object-contain"
            onError={() => {
              setPlayError(true);
              setPlayerRequested(false);
            }}
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlayError(false);
              setPlayerRequested(true);
            }}
            aria-label={`${playError ? "Tentar novamente" : "Reproduzir"}: ${activeItem.title ?? `Vídeo ${activeIndex + 1}`}`}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/10 text-white transition-colors hover:bg-black/25 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#7c05f2]"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#7c05f2] text-white shadow-[0_3px_14px_rgba(0,0,0,0.25)] sm:size-11">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-0.5 size-5">
                <path d="M8 5.8c0-.8.9-1.3 1.6-.9l9.2 5.3a1 1 0 0 1 0 1.7l-9.2 5.3c-.7.4-1.6-.1-1.6-.9V5.8Z" />
              </svg>
            </span>
          </button>
        )}
        {playError && (
          <p role="status" className="absolute inset-x-1 bottom-1 z-30 bg-black/85 px-2 py-1 text-center text-[10px] leading-4 text-white">
            Falha ao carregar. Tente novamente.
          </p>
        )}
      </div>
    </section>
  );
}
