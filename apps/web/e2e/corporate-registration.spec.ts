import { expect, test } from "@playwright/test";

test("corporate sales menu links to the registration page on desktop", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const navigation = page.getByRole("navigation", {
    name: "Navegación principal",
  });
  await expect(
    navigation.getByRole("link", { name: "Todos los productos" }),
  ).toHaveAttribute("href", "/products");
  const corporateTab = navigation.getByRole("link", {
    name: "Ventas Corporativas",
  });
  await expect(corporateTab).toHaveAttribute(
    "href",
    "/ventas-corporativas/registro",
  );
  const navigationBounds = await navigation.boundingBox();
  const corporateTabBounds = await corporateTab.boundingBox();
  if (!navigationBounds || !corporateTabBounds) {
    throw new Error("Could not measure the corporate navigation tab.");
  }
  expect(corporateTabBounds.x).toBeGreaterThan(
    navigationBounds.x + navigationBounds.width / 2,
  );
  expect(
    navigationBounds.x +
      navigationBounds.width -
      corporateTabBounds.x -
      corporateTabBounds.width,
  ).toBeLessThan(40);
  await corporateTab.hover();

  const registrationLink = navigation.getByRole("link", {
    name: "Registra tu empresa",
  });
  await expect(registrationLink).toBeVisible();
  await registrationLink.click();
  await expect(page).toHaveURL(/\/ventas-corporativas\/registro$/);
  await expect(
    page.getByRole("heading", { name: "Registra tu empresa", level: 1 }),
  ).toBeVisible();
});

test("corporate sales submenu is available in mobile navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const navigation = page.getByRole("navigation", {
    name: "Navegación principal",
  });
  await navigation
    .getByRole("button", { name: "Ventas Corporativas" })
    .click();
  await page.getByRole("link", { name: "Registra tu empresa" }).click();

  await expect(page).toHaveURL(/\/ventas-corporativas\/registro$/);
});

test("registration form validates fictitious data without sending or saving it", async ({
  page,
}) => {
  await page.goto("/ventas-corporativas/registro");
  await expect(page.getByLabel("Razón social")).toHaveAttribute("required", "");
  await expect(page.getByLabel("RUC")).toHaveAttribute("required", "");
  await page.getByRole("button", { name: "Validar datos" }).click();
  await expect(page.getByText("Ingresa la razón social.")).toBeVisible();

  await page.getByRole("button", { name: "Cargar datos ficticios" }).click();
  await expect(page.getByLabel("Razón social")).toHaveValue(
    "Gastronomía Demo S.A.C.",
  );
  await expect(page.getByLabel("RUC")).toHaveValue("20123456789");
  await page.getByRole("button", { name: "Validar datos" }).click();

  const validatedData = page.getByRole("region", { name: "Datos validados" });
  await expect(validatedData).toContainText(
    "Campos validados correctamente",
  );
  await expect(validatedData).toContainText("Gastronomía Demo S.A.C.");
  await expect(validatedData).toContainText(
    "no se enviaron ni se guardaron",
  );
});
