import {
  ProductCard,
  type ProductCardDisplayData,
} from '@/components/catalog/product-card';
import type { ProductReference } from '@/lib/content/product-references';

export function ProductReferenceCard({
  item,
  eager = false,
  label = 'Promoción',
  labelClassName = 'text-muted-foreground',
}: {
  item: ProductReference;
  eager?: boolean;
  label?: string;
  labelClassName?: string;
}) {
  const product: ProductCardDisplayData = {
    name: item.name,
    price: item.catalogProduct.price,
    compareAtPrice: null,
    images: [item.imageUrl],
    sku: item.catalogProduct.sku,
    stock: item.catalogProduct.stock,
    rating: item.catalogProduct.rating,
  };

  return (
    <ProductCard
      product={product}
      externalHref={item.href}
      eager={eager}
      label={label}
      labelClassName={labelClassName}
    />
  );
}
