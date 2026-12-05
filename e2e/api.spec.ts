import { expect, test } from '@playwright/test';

// Tests van de API zelf, zonder browser. Basis-URL aanpasbaar via API_URL.
const API = process.env.API_URL ?? 'http://localhost:3000/api';

test('GET /products geeft een lijst', async ({ request }) => {
  const res = await request.get(`${API}/products`);
  expect(res.status()).toBe(200);
  expect(Array.isArray(await res.json())).toBe(true);
});

test('GET /categories geeft een lijst', async ({ request }) => {
  const res = await request.get(`${API}/categories`);
  expect(res.status()).toBe(200);
  expect(Array.isArray(await res.json())).toBe(true);
});

test('winkelmand vereist de header x-cart-token', async ({ request }) => {
  const zonder = await request.get(`${API}/cart`);
  expect(zonder.status()).toBe(400);

  const met = await request.get(`${API}/cart`, {
    headers: { 'x-cart-token': `e2e-${Date.now()}` },
  });
  expect(met.status()).toBe(200);
  expect(Array.isArray((await met.json()).items)).toBe(true);
});

test('contactformulier weigert een ongeldig bericht', async ({ request }) => {
  const res = await request.post(`${API}/contact`, { data: {} });
  expect(res.status()).toBe(400);
});

for (const route of ['/products/admin', '/orders', '/orders/my', '/profile/me', '/contact']) {
  test(`GET ${route} vraagt een token`, async ({ request }) => {
    const res = await request.get(`${API}${route}`);
    expect(res.status()).toBe(401);
  });
}
