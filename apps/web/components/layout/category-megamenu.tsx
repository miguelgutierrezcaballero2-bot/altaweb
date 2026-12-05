/**
 * Category mega-menu (Fase 7) — populated from the REAL category contract.
 *
 * The seeded data has 3 root categories with descriptions and no
 * subcategories, so panels honestly show the description plus the
 * category's own products (top-rated) as supporting links — no fake
 * taxonomy. Desktop = CSS hover/focus-within panels; mobile = a Sheet
 * drawer with native <details> accordions.
 *
 * Server component: all data arrives rendered; the only client island is
 * the Sheet primitive.
 */

import Link from 'next/link';
import {
  Building2Icon,
  ChevronDownIcon,
  ListFilterIcon,
  TagIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export interface MegaCategory {
  name: string;
  slug: string;
  description: string;
  products: { id: string; name: string }[];
}

const barLinkClass =
  'flex h-10 items-center gap-1 border-b-2 border-transparent px-2.5 text-sm font-medium text-foreground/80 transition-none hover:border-primary hover:text-foreground focus-visible:border-primary focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-1';

const OFFER_LINKS = [
  { href: '/offers', label: 'Ofertas' },
  { href: '/promociones', label: 'Promociones Vigentes' },
] as const;

const CORPORATE_LINKS = [
  { href: '/ventas-corporativas/registro', label: 'Registra tu empresa' },
] as const;

/** Mobile accordion-supported drawer content (native details/summary). */
function CategoryAccordion({ categories }: { categories: MegaCategory[] }) {
  return (
    <div className="space-y-2">
      {categories.map((category) => (
        <details key={category.slug} className="rounded-lg border border-border">
          <summary className="cursor-pointer list-none px-3 py-2.5 text-sm font-semibold select-none [&::-webkit-details-marker]:hidden">
            {category.name}
          </summary>
          <div className="space-y-3 border-t border-border bg-muted/30 px-3 py-3">
            <p className="text-xs leading-relaxed text-muted-foreground">
              {category.description}
            </p>
            <ul className="space-y-1.5">
              {category.products.map((product) => (
                <li key={product.id} className="min-w-0">
                  <Link
                    href={`/products/${product.id}`}
                    className="block truncate text-sm hover:text-primary"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/products?category=${category.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              <TagIcon className="size-3.5" />
              Ver todos los equipos de {category.name}
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}

export interface MegaDepartment {
  name: string;
  slug: string;
  description: string;
}

function OffersPanel() {
  return (
    <div className="invisible pointer-events-none absolute top-full left-0 z-50 w-72 opacity-0 transition-opacity duration-100 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
      <div className="mt-0 rounded-b-xl border border-t-0 border-border bg-card p-5 shadow-lg">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <TagIcon className="size-3.5" />
          Ofertas
        </h3>
        <ul className="mt-3 space-y-1.5">
          {OFFER_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded px-2 py-1.5 text-sm hover:bg-muted hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CorporateSalesPanel() {
  return (
    <div className="invisible pointer-events-none absolute top-full left-0 z-50 w-72 opacity-0 transition-opacity duration-100 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
      <div className="mt-0 rounded-b-xl border border-t-0 border-border bg-card p-5 shadow-lg">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <Building2Icon className="size-3.5" />
          Ventas Corporativas
        </h3>
        <ul className="mt-3 space-y-1.5">
          {CORPORATE_LINKS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded px-2 py-1.5 text-sm hover:bg-muted hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Desktop hover panel listing the curated storefront departments. */
function DepartmentsPanel({
  departments,
}: {
  departments: MegaDepartment[];
}) {
  return (
    <div className="invisible pointer-events-none absolute top-full left-0 z-50 w-[34rem] translate-y-0 opacity-0 transition-opacity duration-100 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
      <div className="mt-0 rounded-b-xl border border-t-0 border-border bg-card p-5 shadow-lg">
        <h3 className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <TagIcon className="size-3.5" />
          Departamentos
        </h3>
        <ul className="mt-3 grid grid-cols-2 gap-x-5 gap-y-1.5">
          {departments.map((department) => (
            <li key={department.slug} className="min-w-0">
              <Link
                href={`/products?department=${department.slug}`}
                className="block truncate text-sm hover:text-primary"
              >
                {department.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          Cada departamento agrupa equipos del catálogo real.
        </p>
      </div>
    </div>
  );
}

/** Mobile drawer block: departments as a plain link list (two columns). */
function DepartmentLinks({
  departments,
}: {
  departments: MegaDepartment[];
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        Departamentos
      </p>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5">
        {departments.map((department) => (
          <li key={department.slug} className="min-w-0">
            <Link
              href={`/products?department=${department.slug}`}
              className="block truncate text-sm hover:text-primary"
            >
              {department.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CategoryMegamenu({
  categories,
  departments,
}: {
  categories: MegaCategory[];
  departments: MegaDepartment[];
}) {
  return (
    <>
      {/* Mobile: drawer with accordions */}
      <div className="flex items-center gap-1 overflow-x-auto lg:hidden">
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="sm" className="shrink-0 lg:hidden" />
            }
          >
            <ListFilterIcon data-icon="inline-start" />
            Categorías
          </SheetTrigger>
          <SheetContent side="left" className="inset-y-0 left-0 h-full w-80 p-0">
            <SheetHeader className="border-b border-border">
              <SheetTitle>Categorías</SheetTitle>
              <SheetDescription>
                Equipamiento por rubro gastronómico
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              <DepartmentLinks departments={departments} />
              <CategoryAccordion categories={categories} />
            </div>
          </SheetContent>
        </Sheet>
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="sm" className="shrink-0 lg:hidden" />
            }
          >
            <TagIcon data-icon="inline-start" />
            Ofertas
          </SheetTrigger>
          <SheetContent side="left" className="inset-y-0 left-0 h-full w-80 p-0">
            <SheetHeader className="border-b border-border">
              <SheetTitle>Ofertas</SheetTitle>
              <SheetDescription>
                Explora ofertas y promociones vigentes
              </SheetDescription>
            </SheetHeader>
            <ul className="space-y-1 p-4">
              {OFFER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
        <Sheet>
          <SheetTrigger
            render={
              <Button variant="ghost" size="sm" className="shrink-0 lg:hidden" />
            }
          >
            <Building2Icon data-icon="inline-start" />
            Ventas Corporativas
          </SheetTrigger>
          <SheetContent side="left" className="inset-y-0 left-0 h-full w-80 p-0">
            <SheetHeader className="border-b border-border">
              <SheetTitle>Ventas Corporativas</SheetTitle>
              <SheetDescription>
                Registra tu negocio para recibir atención comercial
              </SheetDescription>
            </SheetHeader>
            <ul className="space-y-1 p-4">
              {CORPORATE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-muted hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: category bar — departments only; rubros live in the drawer
          and the PLP facet sidebar (bar entries removed on request). */}
      <ul className="mx-auto hidden h-auto max-w-7xl items-stretch px-4 lg:flex">
        <li className="flex">
          <Link href="/products" className={barLinkClass}>
            Todos los productos
          </Link>
        </li>
        <li className="group flex">
          <Link
            href="/products"
            className={barLinkClass}
            aria-haspopup="true"
          >
            Categorías
            <ChevronDownIcon className="size-3.5 opacity-60 transition-transform group-hover:rotate-180" />
          </Link>
          <DepartmentsPanel departments={departments} />
        </li>
        <li className="group relative flex">
          <Link
            href="/#ofertas"
            className={barLinkClass}
            aria-haspopup="true"
          >
            Ofertas
            <ChevronDownIcon className="size-3.5 opacity-60 transition-transform group-hover:rotate-180" />
          </Link>
          <OffersPanel />
        </li>
        <li className="group relative ml-auto flex">
          <Link
            href={CORPORATE_LINKS[0].href}
            className={barLinkClass}
            aria-haspopup="true"
          >
            Ventas Corporativas
            <ChevronDownIcon className="size-3.5 opacity-60 transition-transform group-hover:rotate-180" />
          </Link>
          <CorporateSalesPanel />
        </li>
      </ul>
    </>
  );
}
