"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react";
import { useEffect, useState } from "react";

const AUTOPLAY_INTERVAL_MS = 3000;

const BANNERS = [
  {
    src: "/img/banner-stanley-web.webp",
    alt: "Banner Stanley: temperatura que dura, calidad que acompaña.",
  },
  {
    src: "/img/banner-web-buffet-scaled.webp",
    alt: "Equipamiento profesional para buffet y servicio.",
  },
  {
    src: "/img/banner-web-isotermicos-cambro-scaled.webp",
    alt: "Contenedores isotérmicos Cambro para gastronomía.",
  },
  {
    src: "/img/banner-web-sifon-isi-scaled.webp",
    alt: "Sifones profesionales iSi para cocina y cafetería.",
  },
  {
    src: "/img/banner-web-vajilla-pioli-scaled.webp",
    alt: "Vajilla Pioli para la presentación de tu negocio.",
  },
] as const;

export function BannerCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const activeBanner = BANNERS[activeIndex];
  const rotationPaused = isPaused || isHovered || isFocused;

  useEffect(() => {
    if (rotationPaused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % BANNERS.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, rotationPaused]);

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + BANNERS.length) % BANNERS.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % BANNERS.length);
  }

  return (
    <section
      aria-label="Promociones y novedades"
      aria-roledescription="carrusel"
      className="relative overflow-hidden rounded-2xl bg-[#1A1B22] shadow-lg sm:rounded-3xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <h1 className="sr-only">Equipamiento gastronómico para tu negocio</h1>
      <Link
        href="/products"
        aria-label={`Explorar catálogo. ${activeBanner.alt}`}
        className="relative block aspect-[2.8/1] w-full"
      >
        <Image
          key={activeBanner.src}
          src={activeBanner.src}
          alt={activeBanner.alt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 96vw, 1280px"
          className="object-cover"
        />
      </Link>

      <button
        type="button"
        onClick={showPrevious}
        aria-label="Banner anterior"
        className="absolute top-1/2 left-2 flex size-8 -translate-y-1/2 items-center justify-center text-white/90 drop-shadow-md transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-3 sm:size-9"
      >
        <ChevronLeftIcon className="size-4 sm:size-5" />
      </button>
      <button
        type="button"
        onClick={showNext}
        aria-label="Siguiente banner"
        className="absolute top-1/2 right-2 flex size-8 -translate-y-1/2 items-center justify-center text-white/90 drop-shadow-md transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-3 sm:size-9"
      >
        <ChevronRightIcon className="size-4 sm:size-5" />
      </button>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-5">
        <div
          role="group"
          className="flex items-center gap-1.5 p-1.5"
          aria-label="Elegir banner"
        >
          {BANNERS.map((banner, index) => (
            <button
              key={banner.src}
              type="button"
              aria-label={`Mostrar banner ${index + 1} de ${BANNERS.length}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`size-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-3 ${
                index === activeIndex ? "bg-white" : "bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Reanudar carrusel" : "Pausar carrusel"}
            aria-pressed={isPaused}
            className="flex size-9 items-center justify-center text-white drop-shadow-md transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-10"
          >
            {isPaused ? (
              <PlayIcon className="size-4" />
            ) : (
              <PauseIcon className="size-4" />
            )}
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live={rotationPaused ? "polite" : "off"}>
        Banner {activeIndex + 1} de {BANNERS.length}: {activeBanner.alt}
      </p>
    </section>
  );
}
