import type { Product } from '@/lib/types/product';

export function getFeaturedProductsForHome(products: Product[]): Product[] {
  return products
    .toSorted(
      (a, b) =>
        b.rating - a.rating || a.price - b.price || a.id.localeCompare(b.id),
    )
    .slice(0, 4);
}

export function getProductsForPromotionCards(
  products: Product[],
  promotionCount: number,
): Product[] {
  return products.slice(0, Math.min(products.length, promotionCount));
}
