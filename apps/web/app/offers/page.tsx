import { ProductReferenceGrid } from '@/components/catalog/product-reference-grid';
import { OFFER_PRODUCT_REFERENCES } from '@/lib/content/product-references';

export default function OffersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-10 sm:py-14">
      <header className="space-y-3">
        <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
          AltaCocina
        </p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ofertas
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Explora los productos seleccionados para la sección de ofertas.
          Consulta en la tienda oficial sus precios, disponibilidad y condiciones.
        </p>
      </header>
      <ProductReferenceGrid
        items={OFFER_PRODUCT_REFERENCES}
        listLabel="Productos de referencia para Ofertas"
        title="Productos de referencia para Ofertas"
        itemLabel="Oferta"
        itemLabelClassName="text-destructive"
        showHeader={false}
      />
    </main>
  );
}
