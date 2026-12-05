/**
 * Campaign strip (Fase 7) — merchandising cards for the REAL seeded
 * promotions. Headline/condition copy is derived from the promotion
 * contract fields only (discountType + minPurchase); nothing is invented.
 */

import { TagIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/components/catalog/product-card";
import { getProductsForPromotionCards } from "@/lib/content/home-merchandising";
import type { Promotion } from "@/lib/types/promotion";
import type { Product } from "@/lib/types/product";

/** Headline straight from the contract values. */
function promoHeadline(promotion: Promotion): string {
  return promotion.discountType === "percentage"
    ? `${promotion.discountValue}% de descuento`
    : `${formatPrice(promotion.discountValue)} de descuento`;
}

/** Purchase condition honestly reflecting minPurchase (or its absence). */
function promoCondition(promotion: Promotion): string {
  return promotion.minPurchase !== null
    ? `Válido en compras desde ${formatPrice(promotion.minPurchase)}`
    : "Válido en todo el catálogo";
}

export function CampaignStrip({
  promotions,
  products,
}: {
  promotions: Promotion[];
  products: Product[];
}) {
  if (promotions.length === 0) return null;
  const promotionProducts = getProductsForPromotionCards(
    products,
    promotions.length,
  );

  return (
    <section
      id="promociones"
      aria-labelledby="campaign-title"
      className="scroll-mt-36 space-y-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            Beneficios para tu compra
          </p>
          <h2
            id="campaign-title"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Promociones vigentes
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-sm text-muted-foreground">
            Aplica el código al confirmar tu pedido.
          </p>
          <Link
            href="/promociones"
            className="text-sm font-semibold text-primary hover:underline underline-offset-4"
          >
            Ver todos los productos
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {promotions.map((promotion, index) => {
          const product =
            promotionProducts.length > 0
              ? promotionProducts[index % promotionProducts.length]
              : undefined;

          return (
            <Card
              key={promotion.id}
              className="group min-h-48 overflow-hidden border-secondary/30 bg-card p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/60 hover:shadow-md"
            >
              <CardContent className="flex h-full min-h-48 items-stretch p-0">
                <div className="flex flex-1 flex-col items-start justify-center gap-2 border-l-4 border-primary bg-gradient-to-r from-primary/5 to-transparent p-5 sm:p-6">
                  <Badge variant="secondary" className="font-mono tracking-wide">
                    Código: {promotion.code}
                  </Badge>
                  <p className="text-xl font-bold tracking-tight sm:text-2xl">
                    {promoHeadline(promotion)}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {promoCondition(promotion)}
                  </p>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <TagIcon className="size-3.5" />
                    Aplícalo al finalizar tu compra
                  </span>
                </div>
                {product?.images[0] && (
                  <div className="relative hidden w-[34%] shrink-0 bg-[#f3e8da] sm:block">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 1024px) 25vw, 16vw"
                      className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
