# Architectuur

Dit document beschrijft hoe Vitaalbegin in elkaar zit. De afzonderlijke keuzes staan in `docs/adr/`.

## Overzicht

```
Browser
  │  Angular 21 (frontend/, :4200)
  │    ├─ Auth0: inloggen, JWT ophalen
  │    └─ HTTP naar de API, met `Authorization: Bearer <JWT>` en/of `x-cart-token`
  ▼
NestJS 11 (backend/, :3000, prefix /api)
  │    ├─ JwtAuthGuard + RolesGuard: Auth0-JWT controleren, rol `admin`
  │    ├─ ValidationPipe: DTO's controleren
  │    └─ TypeORM
  ▼
SQL Server 2022 (Docker, :1433, database vitaalbegin_db)
```

Alles draait lokaal met `docker compose` (zie `docker-compose.yml`): `sqlserver`, `backend` en `frontend`. De broncode van backend en frontend wordt als volume in de containers gekoppeld, dus wijzigingen worden meteen opgepikt.

## Backend (`backend/src/`)

Per onderwerp een NestJS-module met controller, service, entity en (waar nodig) DTO's.

| Module | Taak | Entities |
|--------|------|----------|
| `products` | Producten, ook afbeeldingen uploaden (naar `backend/uploads/products`) | `Product` |
| `categories` | Categorieën (unieke naam) | `Category` |
| `cart` | Winkelmand per `cartToken`, ook zonder login | `Cart`, `CartItem` |
| `orders` | Bestelling plaatsen uit de winkelmand, bestellingen bekijken en beheren | `Order`, `OrderItem` |
| `profile` | Adresgegevens van een ingelogde klant (per Auth0-ID) | `CustomerProfile` |
| `contact` | Contactberichten opslaan en beheren | `ContactMessage` |
| `auth` | Auth0-JWT-strategie, guards en het decorator `@Roles` | geen |

Relaties: `Cart` 1-n `CartItem` n-1 `Product`. `Order` 1-n `OrderItem` n-1 `Product`. Een `Order` bewaart het Auth0-ID (`auth0UserId`) van de klant. Het `Product` heeft een tekstveld `category`; het is niet gekoppeld aan de tabel `Category`.

De API-routes staan in `docs/api.md`.

## Frontend (`frontend/src/app/`)

- `pages/`: één map per pagina, via lazy-loaded routes in `app.routes.ts`. Publieke pagina's: home, diensten, vroedvrouw, acupunctuur, webshop, contact, winkelmand. Voor ingelogde klanten: checkout en mijn-bestellingen (`authGuard`). Voor beheerders: `admin/` (`adminGuard`).
- `services/`: alle HTTP-aanroepen. De basis-URL staat in `core/api-config.ts`.
- `auth/`: `AuthService` rond de Auth0-service, de `authInterceptor` (voegt het token toe) en de guards.
- `components/`: navigatiebalk, footer en FAQ-accordeon.
- `models/`: TypeScript-types voor de data van de API.

## Gegevensstroom bij een bestelling

1. De bezoeker voegt producten toe. De frontend maakt zelf een unieke `cartToken` en stuurt die mee in de header `x-cart-token`. De backend bewaart de winkelmand in de database.
2. Bij afrekenen moet de bezoeker inloggen via Auth0.
3. `POST /api/orders` leest de winkelmand uit, berekent het totaal met de prijzen uit de database, bewaart de bestelling met het Auth0-ID en maakt de winkelmand leeg.
4. Het profiel van de klant wordt bijgewerkt met het adres, zodat het formulier de volgende keer vooraf is ingevuld.
5. Een beheerder zet de status van een bestelling (`pending`, `paid`, `shipped`, `completed`, `cancelled`).

## Beveiliging

- Auth0 geeft een JWT uit. De backend valideert hem met de publieke sleutels van het Auth0-domein (RS256, controle van `audience` en `issuer`).
- De rol zit in de claim `https://vitaalbegin-api/roles`. Beheerroutes vereisen `admin`.
- Een klant kan alleen eigen bestellingen zien: dat wordt gecontroleerd op het `sub` uit het token, niet op een e-mailadres uit de aanvraag.
- Alle input gaat door de `ValidationPipe` (`whitelist` en `forbidNonWhitelisted`).

## Bekende beperkingen

- De databasehost (`sqlserver`), de CORS-origin (`http://localhost:4200`), `API_BASE_URL` en de upload-URL staan hard in de code. De app draait dus alleen lokaal.
- `synchronize: true`: wijzigingen aan een entity passen de database meteen aan, zonder migraties.
- De Dockerfiles starten ontwikkelservers (`nest start --watch`, `ng serve`) en zijn niet bedoeld voor productie.
- Het deploydoel is nog niet gekozen. De releaseworkflow bouwt alleen de build-output (`docs/adr/0005-release-zonder-deploy.md`).
