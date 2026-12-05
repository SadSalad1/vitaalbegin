import { expect, test } from '@playwright/test';

// Rooktests voor de frontend: laden de publieke pagina's en is de backend bereikbaar?

test('homepage toont de hero en de contactknop', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Vitaal Begin/);
  await expect(page.getByRole('heading', { level: 1, name: /Een vitaal begin/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Contacteer mij' }).first()).toBeVisible();
});

for (const pad of ['/diensten', '/vroedvrouw', '/acupunctuur', '/contact']) {
  test(`pagina ${pad} laadt`, async ({ page }) => {
    await page.goto(pad);
    await expect(page).toHaveURL(new RegExp(`${pad}$`));
    await expect(page.locator('main')).toBeVisible();
  });
}

test('contactformulier heeft een verzendknop', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.getByRole('button', { name: 'Bericht versturen' })).toBeVisible();
});

test('webshop kan de producten ophalen bij de backend', async ({ page }) => {
  await page.goto('/webshop');
  await expect(page.getByText('Kwalitatieve producten voor borstvoeding')).toBeVisible();
  // Deze melding verschijnt als de aanroep naar de backend mislukt.
  await expect(page.getByText('De producten konden niet worden geladen')).toHaveCount(0);
});

test('beheerpagina stuurt een niet-ingelogde bezoeker naar de homepage', async ({ page }) => {
  await page.goto('/admin/producten');
  await expect(page).toHaveURL(/localhost:4200\/$|\/$/);
});
