/**
 * Product card — server component for the catalog grid.
 * Price/rating formatting and stock signaling happen on the server; the only
 * client island inside is the add-to-cart CTA.
 */

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import type { ReactNode } from "react";
import { AddToCartButton } from "@/components/catalog/add-to-cart-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { formatPrice, formatRating } from "@/lib/format";
import type { Product } from "@/lib/types/product";

export { formatPrice };

export type ProductCardDisplayData = Pick<
  Product,
  "name" | "price" | "compareAtPrice" | "images" | "sku" | "stock" | "rating"
>;

type ProductCardOptions = {
  eager?: boolean;
  label?: string;
  labelClassName?: string;
};

type ProductCardProps =
  | (ProductCardOptions & { product: Product; externalHref?: undefined })
  | (ProductCardOptions & {
      product: ProductCardDisplayData;
      externalHref: string;
    });

export function ProductCard(props: ProductCardProps) {
  const { product, eager = true, label, labelClassName = "text-muted-foreground" } =
    props;
  const discountPct =
    product.compareAtPrice && product.price < product.compareAtPrice
      ? Math.round((1 - product.price / product.compareAtPrice) * 100)
      : null;

  const renderCard = (title: ReactNode, action: ReactNode) => (
    <Card className="group flex h-full flex-col overflow-hidden border-border/80 p-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
      <div className="relative aspect-[4/3] bg-card">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105 sm:p-5"
          />
        )}
        {label ? (
          <span className="absolute top-2 left-2">
            <Badge variant="outline" className={labelClassName}>
              {label}
            </Badge>
          </span>
        ) : discountPct ? (
          <span className="absolute top-2 left-2">
            <Badge variant="destructive">-{discountPct}%</Badge>
          </span>
        ) : null}
        <span className="absolute top-2 right-2">
          <Badge variant="secondary" className="gap-1">
            <StarIcon className="fill-current text-current size-3" />
            {formatRating(product.rating)}
          </Badge>
        </span>
      </div>

      <CardContent className="flex-1 space-y-1.5 pt-4">
        {title}
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <p className="text-xs text-muted-foreground">SKU {product.sku}</p>
        {product.stock === 0 && <Badge variant="destructive">Agotado</Badge>}
        {product.stock > 0 && product.stock <= 3 && (
          <Badge variant="outline">Últimas {product.stock} unidades</Badge>
        )}
      </CardContent>

      <CardFooter className="pt-0">
        {action}
      </CardFooter>
    </Card>
  );

  if ("externalHref" in props && props.externalHref) {
    return (
      <a
        href={props.externalHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ver ${product.name} en AltaCocina.com.pe`}
        className="group block h-full"
      >
        {renderCard(
          <span className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug group-hover:text-primary">
            {product.name}
          </span>,
          <span className="inline-flex h-7 w-full items-center justify-center gap-1 rounded-lg bg-[#5C677D] px-2.5 text-[0.8rem] font-medium text-white transition-colors group-hover:bg-[#4D576B]">
            Ver en AltaCocina.com.pe
            <ArrowUpRightIcon className="size-3.5" />
          </span>,
        )}
      </a>
    );
  }

  if (!("id" in product)) {
    throw new Error("A product ID is required for the catalog action.");
  }

  return renderCard(
    <Link
      href={`/products/${product.id}`}
      className="line-clamp-2 min-h-10 text-sm font-semibold leading-snug hover:text-primary"
    >
      {product.name}
    </Link>,
    <AddToCartButton
      className="w-full"
      product={{
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0] ?? null,
      }}
      stock={product.stock}
    />,
  );
}
