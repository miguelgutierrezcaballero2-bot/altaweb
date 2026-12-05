import { ProductCard } from '@/components/catalog/product-card';
import { ProductReferenceGrid } from '@/components/catalog/product-reference-grid';
import { getFeaturedProductsForHome, getProductsForPromotionCards } from '@/lib/content/home-merchandising';
import { productManager } from '@/lib/managers/product-manager';
import { promotionManager } from '@/lib/managers/promotion-manager';
import { PROMOTION_PRODUCT_REFERENCES } from '@/lib/content/product-references';
import { ensureCatalogSeeded } from '@/lib/seed/catalog-seed';

export default function PromotionsPage() {
  ensureCatalogSeeded();
  const activePromotionCount = promotionManager.getActivePromotions().length;
  const featuredProducts = getFeaturedProductsForHome(
    productManager.getFeatured(),
  );
  const promotionProducts = getProductsForPromotionCards(
    featuredProducts,
    activePromotionCount,
  );

  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:py-14">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          AltaCocina
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Promociones
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Consulta los productos destacados de las promociones vigentes y las
          referencias de la tienda oficial.
        </p>
      </header>
      {promotionProducts.length > 0 && (
        <section
          aria-label="Productos destacados en promociones vigentes"
          className="space-y-5"
        >
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Productos destacados en promociones vigentes
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {promotionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
      <ProductReferenceGrid
        items={PROMOTION_PRODUCT_REFERENCES}
        listLabel="Productos de referencia para Promociones Vigentes"
        title="Productos de referencia"
        showHeader={false}
      />
    </main>
  );
}
