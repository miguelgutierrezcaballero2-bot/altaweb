/**
 * Storefront home merchandising, backed by the seeded catalog and promotions.
 */

import Link from "next/link";
import { ClockIcon, ShieldCheckIcon, TagIcon, TruckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/catalog/product-card";
import { productManager } from "@/lib/managers/product-manager";
import { promotionManager } from "@/lib/managers/promotion-manager";
import { ensureCatalogSeeded } from "@/lib/seed/catalog-seed";
import { CampaignStrip } from "@/components/home/campaign-strip";
import { BannerCarousel } from "@/components/home/banner-carousel";
import { CategoryTiles } from "@/components/home/category-tiles";
import { ProductReferenceCarousel } from "@/components/catalog/product-reference-carousel";
import { QuoteTeaser } from "@/components/home/quote-teaser";
import { getFeaturedProductsForHome } from "@/lib/content/home-merchandising";
import { OFFER_PRODUCT_REFERENCES } from "@/lib/content/product-references";
import { DEPARTMENTS } from "@/lib/content/departments";

/** Trust strip copy sourced from the footer contract (existing business facts). */
const TRUST_POINTS = [
  { icon: TagIcon, label: "Cotizaciones para empresas" },
  { icon: ClockIcon, label: "Atención comercial: Lun a Vie, 9 a 18 h" },
  { icon: TruckIcon, label: "Flete e instalación en todo el país" },
  { icon: ShieldCheckIcon, label: "Garantía oficial y repuestos" },
];

const SPECIALTY_IMAGES: Record<string, string> = {
  limpieza: "/img/1limpieza-1536x1536.png",
  equipos: "/img/2equipos-1536x1536.png",
  "panaderia-reposteria": "/img/3panaderia-y-resposteria-1536x1536.png",
  cuberteria: "/img/4cuberteria-1536x1536.png",
  vajilla: "/img/5vajilla-1536x1536.png",
  cristaleria: "/img/6cristaleria-1536x1536.png",
  cafeteria: "/img/7cafeteria-1536x1536.png",
  insumos: "/img/8insumos-1536x1536.png",
  bar: "/img/9bar-scaled.png",
  "comedor-servicio": "/img/10comedor-y-servicio-scaled.png",
};

export default function HomePage() {
  // Render workers may boot with empty singleton maps; guarantee the seed.
  ensureCatalogSeeded();
  // Active promotions (isActive + validity window per contract), stable by code.
  const campaigns = promotionManager
    .getActivePromotions()
    .toSorted((a, b) => a.code.localeCompare(b.code));
  const specialtyDepartments = Object.keys(SPECIALTY_IMAGES).flatMap((slug) => {
    const department = DEPARTMENTS.find((item) => item.slug === slug);
    return department ? [department] : [];
  });
  const destacados = getFeaturedProductsForHome(productManager.getFeatured());
  const campaignProducts = destacados;

  return (
    <main className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:space-y-14 sm:py-8">
      <BannerCarousel />
      <CampaignStrip promotions={campaigns} products={campaignProducts} />
      <div id="ofertas" className="scroll-mt-36 space-y-3">
        <ProductReferenceCarousel
          items={OFFER_PRODUCT_REFERENCES}
          listLabel="Productos de referencia para Ofertas"
          itemLabel="Oferta"
          itemLabelClassName="text-destructive"
          eyebrow="DESCUBRE LAS OFERTAS QUE TENEMOS PARA TI"
        />
        <Link
          href="/offers"
          className="inline-flex text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          Ver todos los productos
        </Link>
      </div>

      <div className="space-y-10 sm:space-y-14">
        <CategoryTiles
          departments={specialtyDepartments}
          imageByDepartment={SPECIALTY_IMAGES}
        />

        {destacados.length > 0 && (
          <section aria-label="Equipos destacados" className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                  Selección AltaCocina
                </p>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Equipos destacados
                </h2>
                <p className="text-sm text-muted-foreground sm:text-base">
                  Soluciones elegidas para el trabajo de todos los días.
                </p>
              </div>
              <Button
                variant="outline"
                nativeButton={false}
                render={<Link href="/products" />}
              >
                Ver todo el catálogo
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {destacados.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        <QuoteTeaser />

        <section
          aria-label="Beneficios de comprar en AltaCocina"
          className="grid gap-3 rounded-xl border border-border bg-card p-5 text-sm text-muted-foreground sm:grid-cols-2 sm:p-6 lg:grid-cols-4"
        >
          {TRUST_POINTS.map((point) => (
            <span
              key={point.label}
              className="flex items-center gap-3 rounded-lg px-2 py-2"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <point.icon className="size-5" />
              </span>
              <span className="font-medium text-foreground/80">
                {point.label}
              </span>
            </span>
          ))}
        </section>
      </div>
    </main>
  );
}
