"use client";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ProductReferenceCard } from '@/components/catalog/product-reference-card';
import type { ProductReference } from '@/lib/content/product-references';

const AUTOPLAY_INTERVAL_MS = 3000;
const VISIBLE_PRODUCT_COUNT = 3;

export function ProductReferenceCarousel({
  items,
  listLabel,
  eyebrow,
  itemLabel = 'Promoción',
  itemLabelClassName = 'text-muted-foreground',
}: {
  items: ProductReference[];
  listLabel: string;
  eyebrow?: string;
  itemLabel?: string;
  itemLabelClassName?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const visibleCount = Math.min(VISIBLE_PRODUCT_COUNT, items.length);
  const hasOverflow = items.length > visibleCount;
  const rotationPaused = isPaused || isHovered || isFocused || !hasOverflow;

  useEffect(() => {
    if (rotationPaused) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % items.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, items.length, rotationPaused]);

  if (items.length === 0) return null;

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    const itemIndex = (activeIndex + offset) % items.length;
    return { item: items[itemIndex], itemIndex };
  });

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + items.length) % items.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % items.length);
  }

  return (
    <section
      aria-label="Carrusel de ofertas"
      aria-roledescription="carrusel"
      className="space-y-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div className="space-y-1">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ofertas</h2>
        <p className="text-sm text-muted-foreground">
          Ofertas de la tienda oficial. Hacemos envíos a Lima y a nivel
          nacional; consulta las condiciones vigentes.
        </p>
      </div>
      <div className="relative">
        <ul
          aria-label={listLabel}
          className="grid grid-cols-1 gap-3 px-11 sm:grid-cols-2 sm:px-12 lg:grid-cols-3"
        >
          {visibleItems.map(({ item }, slot) => (
            <li
              key={item.href}
              className={
                slot === 1 ? 'hidden sm:block' : slot === 2 ? 'hidden lg:block' : ''
              }
            >
              <ProductReferenceCard
                item={item}
                eager
                label={itemLabel}
                labelClassName={itemLabelClassName}
              />
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Oferta anterior"
          className="absolute top-1/2 left-0 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Siguiente oferta"
          className="absolute top-1/2 right-0 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Elegir grupo de ofertas"
          className="flex items-center gap-1.5"
        >
          {items.map((item, index) => (
            <button
              key={item.href}
              type="button"
              aria-label={`Mostrar ofertas desde el producto ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
              className={`size-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                index === activeIndex
                  ? 'bg-primary'
                  : 'bg-muted-foreground/35 hover:bg-muted-foreground/60'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground">
            Producto {activeIndex + 1} de {items.length}
          </p>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
            aria-pressed={isPaused}
            className="flex size-9 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {isPaused ? (
              <PlayIcon className="size-4" />
            ) : (
              <PauseIcon className="size-4" />
            )}
          </button>
        </div>
      </div>
      <p className="sr-only" aria-live={rotationPaused ? 'polite' : 'off'}>
        Productos desde {activeIndex + 1} de {items.length}
      </p>
    </section>
  );
}
