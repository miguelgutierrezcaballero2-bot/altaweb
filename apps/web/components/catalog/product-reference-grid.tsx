import { ProductReferenceCard } from '@/components/catalog/product-reference-card';
import type { ProductReference } from '@/lib/content/product-references';

export function ProductReferenceGrid({
  items,
  listLabel,
  title = 'Ofertas',
  itemLabel = 'Promoción',
  itemLabelClassName = 'text-muted-foreground',
  showHeader = true,
  eyebrow,
}: {
  items: ProductReference[];
  listLabel: string;
  title?: string;
  itemLabel?: string;
  itemLabelClassName?: string;
  showHeader?: boolean;
  eyebrow?: string;
}) {
  return (
    <section className="space-y-4">
      {showHeader && (
        <div className="space-y-1">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              {eyebrow}
            </p>
          )}
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {title}
          </h2>
          <p className="text-sm text-muted-foreground">
            Referencias de la tienda oficial. Consulta allí precios, disponibilidad
            y condiciones vigentes.
          </p>
        </div>
      )}
      <ul
        aria-label={listLabel}
        className="grid gap-4 sm:grid-cols-3"
      >
        {items.map((item, index) => (
          <li key={item.href}>
            <ProductReferenceCard
              item={item}
              eager={index < 3}
              label={itemLabel}
              labelClassName={itemLabelClassName}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
