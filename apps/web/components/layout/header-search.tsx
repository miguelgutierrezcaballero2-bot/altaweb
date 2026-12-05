"use client";

import Image from "next/image";
import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";

const STICKY_SEARCH_THRESHOLD = 80;

export function HeaderSearch() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateScrollState() {
      setIsScrolled(window.scrollY > STICKY_SEARCH_THRESHOLD);
    }

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <>
      {isScrolled && <div aria-hidden="true" className="h-16" />}
      <div
        className={
          isScrolled
            ? "fixed inset-x-0 top-0 z-50 border-b border-border bg-background shadow-md"
            : ""
        }
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:gap-8">
          <Link
            href="/"
            aria-label="AltaCocina — inicio"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/img/alta_logo.png"
              alt="AltaCocina"
              width={56}
              height={56}
              priority
              className="size-14 object-contain"
            />
          </Link>

          <form
            action="/products"
            method="get"
            className="flex h-11 min-w-0 flex-1 items-center overflow-hidden rounded-lg border border-input bg-card transition-[border-color,box-shadow] hover:border-muted-foreground/40 hover:shadow-sm focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/20"
          >
            <div className="relative min-w-0 flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                name="search"
                placeholder="¿Qué está buscando? Equipos, freidoras, hornos…"
                aria-label="Buscar productos"
                className="h-10 w-full bg-transparent pl-9 pr-3 text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="submit"
              aria-label="Buscar"
              className="flex h-full shrink-0 items-center gap-2 bg-[#FFEE32] px-4 text-sm font-semibold text-foreground transition-colors hover:bg-[#f2df1f] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-foreground"
            >
              <SearchIcon className="size-4" />
              <span className="hidden sm:inline">Buscar</span>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
