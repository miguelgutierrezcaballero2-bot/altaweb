/**
 * Storefront header — server component, three-row rebuild (Fase 7).
 *
 * Row 1 (utility): B2B tagline + Mis pedidos + user menu + cart.
 * Row 2 (search):  brand + prominent full-width search (?search= contract).
 * Row 3 (categories): bar with "Todos los productos" + a "Categorías" tab whose
 * hover panel lists the curated departments; the rubro accordions stay in the
 * mobile drawer. Seed is guaranteed before manager reads (render-worker graphs).
 */

import Link from "next/link";
import {
  ReceiptTextIcon,
  TruckIcon,
} from "lucide-react";
import { categoryManager } from "@/lib/managers/category-manager";
import { productManager } from "@/lib/managers/product-manager";
import { ensureCatalogSeeded } from "@/lib/seed/catalog-seed";
import { CartButton } from "@/components/layout/cart-drawer";
import { HeaderSearch } from "@/components/layout/header-search";
import { UserMenu } from "@/components/layout/user-menu";
import {
  CategoryMegamenu,
  type MegaCategory,
  type MegaDepartment,
} from "@/components/layout/category-megamenu";
import { DEPARTMENTS } from "@/lib/content/departments";
import { getSessionClaims } from "@/lib/auth/session";

/**
 * Mega-menu data from the REAL contract: category fields as-is, and the
 * supporting list is the category's actual products (top-rated first, cap
 * 6). The contract has no subcategories in the data, so none are faked.
 */
function loadMegaCategories(): MegaCategory[] {
  // Render workers may boot with empty singleton maps; guarantee the seed.
  ensureCatalogSeeded();
  const categories = categoryManager
    .findAll()
    .toSorted((a, b) => a.sortOrder - b.sortOrder);
  return categories.map((category) => ({
    name: category.name,
    slug: category.slug,
    description: category.description,
    products: productManager
      .findByCategory(category.id)
      .filter((product) => product.isActive)
      .toSorted((a, b) => b.rating - a.rating)
      .slice(0, 6)
      .map((product) => ({ id: product.id, name: product.name })),
  }));
}

export async function Header() {
  const megaCategories = loadMegaCategories();
  const megaDepartments: MegaDepartment[] = DEPARTMENTS.map(
    ({ name, slug, description }) => ({ name, slug, description }),
  );
  // Cookie claims for display; gated routes verify against the users contract.
  const session = await getSessionClaims();

  return (
    <header className="relative z-40 border-b border-border bg-background">
      {/* Row 1 — utility: the only band carrying the dark brand color */}
      <div className="bg-[#06060A] text-white/85">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-3 px-4">
          <p className="hidden min-w-0 items-center gap-1.5 text-xs font-medium sm:flex">
            <TruckIcon className="size-3.5 shrink-0" />
            Ventas por mayor y envíos a nivel nacional
          </p>
          <nav
            aria-label="Cuenta y pedidos"
            className="flex items-center gap-2 sm:gap-3"
          >
            <Link
              href="/orders"
              className="flex items-center gap-1.5 text-xs font-semibold hover:underline underline-offset-4"
            >
              <ReceiptTextIcon className="size-3.5" />
              Mis pedidos
            </Link>
            <UserMenu
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
              session={
                session && {
                  fullName: session.fullName,
                  email: session.email,
                  role: session.role,
                }
              }
            />
            <CartButton className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" />
          </nav>
        </div>
      </div>

      {/* Row 2 — brand + prominent search */}
      <HeaderSearch />

      {/* Row 3 — category bar: mega-menu desktop / accordion drawer mobile */}
      <nav
        aria-label="Navegación principal"
        className="border-t border-border bg-[#FFEE32]"
      >
        <CategoryMegamenu
          categories={megaCategories}
          departments={megaDepartments}
        />
      </nav>
    </header>
  );
}
