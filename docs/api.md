# API-documentatie

Basis-URL lokaal: `http://localhost:3000/api`. Alle routes hebben het prefix `/api`.

**Toegang**
- **Publiek:** geen login nodig.
- **Login:** geldige Auth0-JWT in de header `Authorization: Bearer <token>`.
- **Admin:** login met de rol `admin` (claim `https://vitaalbegin-api/roles`).

Fouten zijn standaard NestJS-fouten (`400` bij ongeldige input, `401` zonder geldig token, `403` zonder juiste rol, `404` als iets niet bestaat).

## Producten

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| GET | `/products` | Publiek | Lijst van producten |
| GET | `/products/:id` | Publiek | Eén product |
| GET | `/products/admin` | Admin | Alle producten, ook niet-gepubliceerde |
| POST | `/products` | Admin | Product aanmaken (velden volgens `backend/src/products/product.entity.ts`) |
| PUT | `/products/:id` | Admin | Product aanpassen |
| DELETE | `/products/:id` | Admin | Product verwijderen |
| POST | `/products/upload` | Admin | Afbeelding uploaden (`multipart/form-data`, veld `file`; JPG, PNG of WEBP, max. 5 MB). Antwoord: `{ "url": "..." }` |

## Categorieën

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| GET | `/categories` | Publiek | Lijst van categorieën |
| POST | `/categories` | Admin | Categorie aanmaken. Body: `{ "name": string }` (max. 60 tekens) |
| PUT | `/categories/:id` | Admin | Categorie hernoemen. Zelfde body |
| DELETE | `/categories/:id` | Admin | Categorie verwijderen |

## Winkelmand

Alle winkelmandroutes vereisen de header `x-cart-token` (een door de frontend gegenereerde unieke waarde). Zonder die header volgt een `400`. Geen login nodig.

| Methode | Route | Beschrijving |
|---------|-------|--------------|
| GET | `/cart` | Winkelmand ophalen (wordt aangemaakt als ze nog niet bestaat) |
| POST | `/cart/items` | Product toevoegen. Body: `{ "productId": number, "quantity": number }` |
| PUT | `/cart/items/:id` | Hoeveelheid aanpassen. Body: `{ "quantity": number }` |
| DELETE | `/cart/items/:id` | Regel verwijderen |
| DELETE | `/cart` | Winkelmand leegmaken |

## Bestellingen

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| POST | `/orders` | Login | Bestelling plaatsen uit de winkelmand (header `x-cart-token`). Body: `customerName`, `customerEmail`, `customerPhone?`, `street`, `postalCode`, `city` |
| GET | `/orders/my` | Login | Eigen bestellingen |
| GET | `/orders/:id` | Login | Eén bestelling, alleen voor de eigenaar of een admin |
| GET | `/orders` | Admin | Alle bestellingen |
| PUT | `/orders/:id/status` | Admin | Status aanpassen. Body: `{ "status": "pending" \| "paid" \| "shipped" \| "completed" \| "cancelled" }` |
| DELETE | `/orders/:id` | Admin | Bestelling verwijderen |

## Profiel

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| GET | `/profile/me` | Login | Eigen profiel |
| PUT | `/profile/me` | Login | Profiel aanpassen. Body (alles optioneel): `phone`, `street`, `postalCode`, `city` |

## Contact

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| POST | `/contact` | Publiek | Contactbericht opslaan in de database (er wordt geen e-mail verstuurd). Body: `naam`, `email`, `telefoon?`, `bericht`. Antwoord: `{ "message": "Bericht succesvol verzonden." }` |
| GET | `/contact` | Admin | Alle berichten |
| PUT | `/contact/:id/gelezen` | Admin | Bericht als gelezen markeren |
| DELETE | `/contact/:id` | Admin | Bericht verwijderen |

## Overig

| Methode | Route | Toegang | Beschrijving |
|---------|-------|---------|--------------|
| GET | `/` | Publiek | Geeft de tekst "Hello World!" terug; handig om te zien dat de API draait |
| GET | `/uploads/products/<bestand>` | Publiek | Geüploade productafbeeldingen (statisch, zonder `/api`-prefix) |
