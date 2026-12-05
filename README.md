# Vitaalbegin

Vitaalbegin is een website met webshop voor een praktijk voor vroedvrouw- en acupunctuurzorg. Bezoekers vinden er informatie over de diensten, kunnen producten bestellen en een contactbericht sturen. Beheerders (rol `admin`) beheren de producten, bestellingen, gebruikers en contactberichten.

## Technologie

| Onderdeel | Technologie |
|-----------|-------------|
| Frontend  | Angular 21, Tailwind CSS 4, Vitest |
| Backend   | NestJS 11, TypeORM, Jest |
| Database  | Microsoft SQL Server 2022 (Docker) |
| Login     | Auth0 (JWT, rol `admin` voor beheerders) |

## Mapstructuur

```
backend/    NestJS API (poort 3000, prefix /api)
frontend/   Angular-app (poort 4200)
docker/     Initialisatie van de SQL Server-database
docker-compose.yml   Start database, backend en frontend samen
```

De backend heeft modules voor `products`, `categories`, `cart`, `orders`, `profile`, `contact` en `auth`. De frontend heeft pagina's voor de dienstenpagina's, de webshop, winkelmand, checkout, "mijn bestellingen" en het beheerdersgedeelte onder `/admin`.

## Aan de slag

Vereisten: Docker met Docker Compose.

1. Maak in de root van het project een bestand `.env` met de variabelen uit de tabel hieronder.
2. Start alles met `docker compose up --build`.
3. Open de frontend op http://localhost:4200. De API draait op http://localhost:3000/api.

De database `vitaalbegin_db` wordt bij de eerste start automatisch aangemaakt (`docker/init-db.sql`). De tabellen worden door TypeORM aangemaakt (`synchronize: true`).

### Omgevingsvariabelen

| Variabele | Doel |
|-----------|------|
| `DB_PASSWORD` | Wachtwoord van de SQL Server-gebruiker `sa` |
| `DB_NAME` | Naam van de database (`vitaalbegin_db`) |
| `AUTH0_DOMAIN` | Auth0-domein voor het valideren van tokens |
| `AUTH0_AUDIENCE` | Auth0 API-audience |

`docker-compose.yml` geeft ook `MAIL_*`-variabelen door, maar de backend gebruikt ze niet: contactberichten worden alleen in de database bewaard en zijn te lezen onder `/admin/contact`.

Zet nooit echte waarden in git. `.env` staat in `.gitignore`.

## Tests en kwaliteit

Voer de commando's uit in de map van de app (`backend/` of `frontend/`):

```bash
# backend
npm run test        # unit tests (Jest)
npm run test:e2e    # e2e-tests
npm run lint        # ESLint
npm run format      # Prettier

# frontend
npm test            # unit tests (Vitest via Angular)
npm run build
```

## Rollen en beveiliging

Routes in de frontend zijn beschermd met `authGuard` (ingelogd) en `adminGuard` (rol `admin`). De backend controleert hetzelfde met `JwtAuthGuard` en `RolesGuard`. De rol komt uit de Auth0-claim `https://vitaalbegin-api/roles`.

## Licentie

Alle rechten voorbehouden, zie [LICENSE](LICENSE).
