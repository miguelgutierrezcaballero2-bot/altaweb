"use client";

/** Category cards use catalog photos, with an icon fallback for new categories. */

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CookingPotIcon,
} from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import type { Department } from "@/lib/content/departments";

export function CategoryTiles({
  departments,
  imageByDepartment,
}: {
  departments: Department[];
  imageByDepartment: Record<string, string>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (departments.length === 0) return null;

  const visibleCount = Math.min(2, departments.length);
  const visibleDepartments = Array.from({ length: visibleCount }, (_, offset) => {
    const departmentIndex = (activeIndex + offset) % departments.length;
    return departments[departmentIndex];
  });

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + departments.length) % departments.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % departments.length);
  }

  return (
    <section
      aria-label="Equipamiento por especialidad"
      aria-roledescription="carrusel"
      className="space-y-5"
    >
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          Encuentra según tu especialidad
        </p>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Equipamiento por especialidad
        </h2>
      </div>
      <div className="relative px-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleDepartments.map((department, slot) => {
            return (
              <Card
                key={department.slug}
                className={`group overflow-hidden p-0 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  slot === 1 ? "hidden sm:block" : ""
                }`}
              >
                <Link
                  href={`/products?department=${department.slug}`}
                  className="flex h-full flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-white">
                    {imageByDepartment[department.slug] ? (
                      <Image
                        src={imageByDepartment[department.slug]}
                        alt={department.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 400px"
                        className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-secondary/15 to-primary/10 text-primary">
                        <CookingPotIcon className="size-16 opacity-60" />
                      </div>
                    )}
                    <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-card/95 text-primary shadow-sm">
                      <CookingPotIcon className="size-5" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="text-lg font-bold tracking-tight">
                      {department.name}
                    </h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {department.description}
                    </p>
                    <span className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Ver equipos
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Card>
            );
          })}
        </div>
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Especialidad anterior"
          className="absolute left-0 top-[18%] flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-sm transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-9"
        >
          <ChevronLeftIcon className="size-4 sm:size-5" />
        </button>
        <button
          type="button"
          onClick={showNext}
          aria-label="Siguiente especialidad"
          className="absolute right-0 top-[18%] flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground shadow-sm transition-colors hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:size-9"
        >
          <ChevronRightIcon className="size-4 sm:size-5" />
        </button>
      </div>
    </section>
  );
}
