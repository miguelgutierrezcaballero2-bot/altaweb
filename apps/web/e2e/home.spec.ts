import { test, expect } from '@playwright/test';

test('home banner carousel cycles through the local campaign banners', async ({
  page,
}) => {
  await page.goto('/');

  const carousel = page.getByRole('region', {
    name: 'Promociones y novedades',
  });
  const banner = carousel.getByRole('link', { name: /Explorar catálogo/ });

  await expect(banner).toHaveAttribute('aria-label', /stanley/i);
  await expect(banner.locator('img')).toHaveAttribute(
    'src',
    /\/img\/banner-stanley-web\.webp/,
  );

  await carousel.getByRole('button', { name: 'Pausar carrusel' }).click();
  await carousel.getByRole('button', { name: 'Siguiente banner' }).click();
  await expect(banner).toHaveAttribute('aria-label', /buffet/i);
  await expect(banner.locator('img')).toHaveAttribute(
    'src',
    /\/img\/banner-web-buffet-scaled\.webp/,
  );

  await carousel.getByRole('button', { name: 'Banner anterior' }).click();
  await expect(banner).toHaveAttribute('aria-label', /stanley/i);
});

test('header search bar uses a gray shadow on hover', async ({ page }) => {
  await page.goto('/');
  const searchBar = page.locator('form[action="/products"]');
  await searchBar.hover();

  const boxShadow = await searchBar.evaluate(
    (element) => getComputedStyle(element).boxShadow,
  );
  expect(boxShadow).toMatch(/(?:rgb|rgba)\(\s*0[,\s]+0[,\s]+0/);
});

test('banner carousel advances automatically and can be paused', async ({
  page,
}) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const carousel = page.getByRole('region', {
    name: 'Promociones y novedades',
  });
  const banner = carousel.getByRole('link', { name: /Explorar catálogo/ });

  await expect(banner).toHaveAttribute('aria-label', /stanley/i);
  await page.clock.fastForward(2999);
  await expect(banner).toHaveAttribute('aria-label', /stanley/i);
  await page.clock.fastForward(1);
  await expect(banner).toHaveAttribute('aria-label', /buffet/i);
  await carousel.getByRole('button', { name: 'Pausar carrusel' }).click();
  await page.clock.fastForward(3000);
  await expect(banner).toHaveAttribute('aria-label', /buffet/i);
  await expect(
    carousel.getByRole('button', { name: 'Reanudar carrusel' }),
  ).toHaveAttribute('aria-pressed', 'true');
});

test('offers submenu links to the offers and promotions pages', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect
    .poll(() =>
      page.evaluate(() => {
        const promotions = document.querySelector('#promociones');
        const offers = document.querySelector('#ofertas');
        return Boolean(
          promotions &&
            offers &&
            (promotions.compareDocumentPosition(offers) &
              Node.DOCUMENT_POSITION_FOLLOWING),
        );
      }),
    )
    .toBe(true);

  const navigation = page.getByRole('navigation', {
    name: 'Navegación principal',
  });
  const homepagePromotionProductNames = await page
    .locator('#promociones img')
    .evaluateAll((images) => images.map((image) => image.getAttribute('alt')));
  await expect(
    page
      .locator('#promociones')
      .getByRole('link', { name: 'Ver todos los productos' }),
  ).toHaveAttribute('href', '/promociones');
  await navigation.getByRole('link', { name: 'Ofertas', exact: true }).hover();

  const offersLinks = navigation.getByRole('link', {
    name: 'Ofertas',
    exact: true,
  });
  await expect(offersLinks.nth(1)).toHaveAttribute('href', '/offers');
  await expect(
    navigation.getByRole('link', { name: 'Promociones Vigentes' }),
  ).toHaveAttribute('href', '/promociones');
  await offersLinks.nth(1).click();

  await expect(page).toHaveURL(/\/offers$/);
  await expect(
    page.getByRole('heading', { name: 'Ofertas', level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', {
      name: 'Productos de referencia para Ofertas',
      level: 2,
    }),
  ).toHaveCount(0);
  await expect(
    page.getByText(
      'Referencias de la tienda oficial. Consulta allí precios, disponibilidad y condiciones vigentes.',
      { exact: true },
    ),
  ).toHaveCount(0);
  const offerReferences = page.getByRole('list', {
    name: 'Productos de referencia para Ofertas',
  });
  await expect(offerReferences.getByRole('link')).toHaveCount(5);
  await expect(offerReferences.getByRole('img')).toHaveCount(5);
  const offerCards = offerReferences.locator('[data-slot="card"]');
  await expect(offerCards).toHaveCount(5);
  await expect(offerCards.first()).toContainText('SKU BW-N2O-24');
  await expect(offerCards.first()).toContainText('145,000');
  await expect(offerCards.first()).toContainText('4.7');
  const offerLabels = offerReferences.getByText('Oferta', { exact: true });
  await expect(offerLabels).toHaveCount(5);
  await expect(offerLabels.first()).toHaveClass(/text-destructive/);
  await navigation.getByRole('link', { name: 'Ofertas', exact: true }).first().hover();
  await navigation.getByRole('link', { name: 'Promociones Vigentes' }).click();
  await expect(page).toHaveURL(/\/promociones$/);
  await expect(
    page.getByRole('heading', { name: 'Promociones', level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', {
      name: 'Productos de referencia',
      level: 2,
    }),
  ).toHaveCount(0);
  await expect(
    page.getByText(
      'Referencias de la tienda oficial. Consulta allí precios, disponibilidad y condiciones vigentes.',
      { exact: true },
    ),
  ).toHaveCount(0);
  const promotionReferences = page.getByRole('list', {
    name: 'Productos de referencia para Promociones Vigentes',
  });
  const featuredPromotionProducts = page.getByRole('region', {
    name: 'Productos destacados en promociones vigentes',
  });
  await expect(featuredPromotionProducts.getByRole('link')).toHaveCount(2);
  const promotionsPageProductNames = await featuredPromotionProducts
    .locator('img')
    .evaluateAll((images) => images.map((image) => image.getAttribute('alt')));
  expect(promotionsPageProductNames).toEqual(homepagePromotionProductNames);
  await expect(promotionReferences.getByRole('link')).toHaveCount(5);
  await expect(promotionReferences.getByRole('img')).toHaveCount(5);
  const promotionReferenceCards = promotionReferences.locator(
    '[data-slot="card"]',
  );
  await expect(promotionReferenceCards).toHaveCount(5);
  await expect(promotionReferenceCards.first()).toContainText('SKU 61045-210');
  await expect(promotionReferenceCards.first()).toContainText('410,000');
  await expect(promotionReferenceCards.first()).toContainText('4.8');
  await expect(promotionReferences.getByText('Promoción', { exact: true })).toHaveCount(5);
  await expect(promotionReferences).not.toContainText(/Promoción \d/);
});

test('offers section shows three products without carousel controls', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/#ofertas');

  const offersSection = page.locator('#ofertas');
  const references = offersSection.getByRole('list', {
    name: 'Productos de referencia para Ofertas',
  });

  await expect(references.getByRole('link')).toHaveCount(3);
  await expect(references.getByRole('img')).toHaveCount(3);
  const offerCards = references.locator('[data-slot="card"]');
  await expect(offerCards).toHaveCount(3);
  await expect(offerCards.first()).toContainText('SKU BW-N2O-24');
  await expect(offerCards.first()).toContainText('145,000');
  const offerLabels = references.getByText('Oferta', { exact: true });
  await expect(offerLabels).toHaveCount(3);
  await expect(offerLabels.first()).toHaveClass(/text-destructive/);
  await expect(offersSection.getByRole('button')).toHaveCount(0);
  const offersHeading = offersSection.getByRole('heading', {
    name: 'Ofertas',
  });
  const promotionsHeading = page
    .locator('#promociones')
    .getByRole('heading', { name: 'Promociones vigentes' });
  await expect(offersHeading).toBeVisible();
  await expect(offersHeading).toHaveClass(/text-2xl.*sm:text-3xl/);
  await expect(promotionsHeading).toHaveClass(/text-2xl.*sm:text-3xl/);
  await expect(
    offersSection.getByText('DESCUBRE LAS OFERTAS QUE TENEMOS PARA TI', {
      exact: true,
    }),
  ).toBeVisible();
});

test('offers section links to a page with all five products', async ({
  page,
}) => {
  await page.goto('/#ofertas');

  await page
    .locator('#ofertas')
    .getByRole('link', { name: 'Ver todos los productos' })
    .click();
  await expect(page).toHaveURL(/\/offers$/);
  await expect(
    page.getByRole('heading', { name: 'Ofertas', level: 1 }),
  ).toBeVisible();
  const offerReferences = page.getByRole('list', {
    name: 'Productos de referencia para Ofertas',
  });
  await expect(offerReferences.getByRole('link')).toHaveCount(5);
  await expect(offerReferences.getByRole('img')).toHaveCount(5);
  const offerLabels = offerReferences.getByText('Oferta', { exact: true });
  await expect(offerLabels).toHaveCount(5);
  await expect(offerLabels.first()).toHaveClass(/text-destructive/);
});

test('offers submenu is available from the mobile navigation', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await page.getByRole('button', { name: 'Ofertas', exact: true }).click();
  await expect(
    page.getByRole('link', { name: 'Promociones Vigentes' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Promociones Vigentes' }),
  ).toHaveAttribute('href', '/promociones');
  await expect(page.getByRole('link', { name: 'Ofertas', exact: true })).toHaveAttribute(
    'href',
    '/offers',
  );
});
