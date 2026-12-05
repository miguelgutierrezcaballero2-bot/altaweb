import { test, expect } from '@playwright/test';

/**
 * Facets + PDP depth E2E (Fase 8) — runs against the PRODUCTION build.
 *
 * Determinism anchors: the seeded catalog is fixed (38 active products;
 * cafeterias has 20). Known extremes: cheapest $89.000 (Palas de horno),
 * priciest $4.650.000 (Máquina espresso). All text assertions are scoped
 * (region/main) because the header mega-menu renders page-wide SSR content.
 */

function grid(page: import('@playwright/test').Page) {
  return page.getByRole('region', { name: 'Equipos disponibles' });
}

function facetSidebar(page: import('@playwright/test').Page) {
  return page.getByRole('complementary', { name: 'Filtros del catálogo' });
}

test('category facet navigates to the real rubro with the count', async ({
  page,
}) => {
  await page.goto('/products');
  await facetSidebar(page)
    .getByRole('link', { name: /Cafeter\u00edas/ })
    .click();
  await expect(page).toHaveURL(/category=cafeterias($|&)/);
  await expect(
    page.getByRole('main').getByText(/equipos en Cafeter\u00edas/),
  ).toBeVisible();
});

test('catalog shows all seeded products', async ({
  page,
}) => {
  await page.goto('/products');
  const cards = grid(page).locator('[data-slot="card"]');
  await expect(cards).toHaveCount(38);
  const images = grid(page).locator('img');
  await expect(images).toHaveCount(38);
  await expect(images.first()).toHaveAttribute('src', /^\/img\//);
});

test('offers and promotions appear once in the catalog with their attributes', async ({
  page,
}) => {
  await page.goto('/products');
  const cards = grid(page).locator('[data-slot="card"]');
  const importedProducts = [
    { sku: 'BW-N2O-24', price: '145,000' },
    { sku: '06030CM', price: '125,000' },
    { sku: 'BC340KD-110', price: '680,000' },
    { sku: '0044AL-48', price: '220,000' },
    { sku: 'SPOP11CW-110', price: '110,000' },
    { sku: '61045-210', price: '410,000' },
    { sku: 'VL184J040116', price: '280,000' },
    { sku: 'VL146L040116', price: '270,000' },
    { sku: 'TB-8-6', price: '115,000' },
    { sku: '25688-000', price: '130,000' },
  ];

  for (const product of importedProducts) {
    const card = cards.filter({ hasText: `SKU ${product.sku}` });
    await expect(card).toHaveCount(1);
    await expect(card).toContainText(product.price);
  }
});

test('price band facet applies min bounds and spawns a removal chip', async ({
  page,
}) => {
  await page.goto('/products');
  await facetSidebar(page)
    .getByRole('link', { name: /m\u00e1s de S\/ 1,500,000/ })
    .click();
  await expect(page).toHaveURL(/min=1500000/);
  await expect(
    page.getByRole('link', {
      name: 'Quitar filtro Precio: más de S/ 1,500,000',
    }),
  ).toBeVisible();
  // Default order (relevancia) keeps the freidora first (seed insertion
  // order) for the >S/ 1.5M band.
  await expect(
    grid(page).locator('[data-slot="card"]').first(),
  ).toContainText('1,845,000');
});

test('availability facet filters to in-stock and its chip removes it', async ({
  page,
}) => {
  await page.goto('/products?stock=in');
  await expect(
    page.getByRole('link', { name: 'Quitar filtro Con stock' }),
  ).toBeVisible();
  await page.getByRole('link', { name: 'Quitar filtro Con stock' }).click();
  await expect(page).not.toHaveURL(/stock=in/);
});

test('chip removal preserves the other filter params', async ({ page }) => {
  await page.goto('/products?category=cafeterias&stock=in');
  await page.getByRole('link', { name: 'Quitar filtro Cafeter\u00edas' }).click();
  await expect(page).toHaveURL(/stock=in/);
  await expect(page).not.toHaveURL(/category=/);
});

test('sort is server-side deterministic over the seeded catalog', async ({
  page,
}) => {
  await page.goto('/products?sort=price-asc');
  await expect(page).toHaveURL(/sort=price-asc/);
  await expect(
    grid(page).locator('[data-slot="card"]').first(),
  ).toContainText('89,000');

  await page.goto('/products?sort=price-desc');
  await expect(
    grid(page).locator('[data-slot="card"]').first(),
  ).toContainText('4,650,000');
});

test('empty filters state renders the styled clear-filters CTA', async ({
  page,
}) => {
  await page.goto('/products?search=zzzz-inexistente');
  await expect(
    page
      .getByRole('main')
      .getByText('No encontramos equipos con esos filtros'),
  ).toBeVisible();
  await expect(
    page.getByRole('main').locator('section').getByRole('link', { name: 'Limpiar filtros' }),
  ).toBeVisible();
});

test('PDP shows breadcrumb and a related row from the same rubro', async ({
  page,
}) => {
  await page.goto('/products?category=cafeterias');
  // CAF-MQE-001 remains the rubro's priciest card; the related row is capped
  // at four products even after the category grows.
  const card = grid(page)
    .locator('[data-slot="card"]')
    .filter({ hasText: '4,650,000' })
    .first();
  await card.getByRole('link').first().click();
  await expect(page).toHaveURL(/\/products\//);

  await expect(
    page.getByRole('navigation', { name: 'Rutas de navegaci\u00f3n' }),
  ).toBeVisible();
  await expect(
    page
      .getByRole('navigation', { name: 'Rutas de navegaci\u00f3n' })
      .getByRole('link', { name: 'Cafeter\u00edas' }),
  ).toBeVisible();
  await expect(
    page.getByRole('main').getByText(/En stock|Agotado/).first(),
  ).toBeVisible();

  const related = page.getByRole('region', { name: 'Equipos relacionados' });
  await expect(related).toBeVisible();
  await expect(
    related.locator('[data-slot="card"]'),
  ).toHaveCount(4);
  // Related row must exclude the self product.
  await expect(related).not.toContainText('4,650,000');
});

test('department tab lists the eight curated departments', async ({ page }) => {
  await page.goto('/products');
  const bar = page.getByRole('navigation', { name: 'Navegación principal' });
  await bar.getByRole('link', { name: 'Categorías' }).hover();
  // getByRole ignores the clipped/invisible panel until the hover reveals it.
  await expect(
    page.getByRole('link', { name: 'Panadería Y Repostería' }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Insumos' })).toBeVisible();
});

test('department scope lists only its curated real products', async ({
  page,
}) => {
  await page.goto('/products?department=bar');
  // Bar curation: dispensador, samovar, contenedor isotérmico, sifón.
  await expect(
    page.getByRole('main').getByRole('heading', { level: 1 }),
  ).toHaveText('Bar');
  await expect(
    page.getByRole('main').getByText(/4 equipos en Bar/),
  ).toBeVisible();
  await expect(grid(page).locator('[data-slot="card"]')).toHaveCount(4);
  await expect(
    page.getByRole('link', { name: 'Quitar filtro Bar' }),
  ).toBeVisible();
});

test('department without catalog renders the honest empty state', async ({
  page,
}) => {
  await page.goto('/products?department=insumos');
  await expect(
    page.getByRole('main').getByText('Todavía no tenemos equipos en Insumos'),
  ).toBeVisible();
  await expect(grid(page)).toHaveCount(0);
});
