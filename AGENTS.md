# AGENTS.md

Instructies voor AI-agents (en mensen) die in deze repository werken. Lees ook `README.md`, `CONTRIBUTING.md` en `ARCHITECTURE.md` (als die bestaat).

## Project in één alinea

Vitaalbegin is de website en webshop van een vroedvrouw- en acupunctuurpraktijk. Frontend: Angular 21 (`frontend/`, poort 4200). Backend: NestJS 11 met TypeORM (`backend/`, poort 3000, prefix `/api`). Database: SQL Server 2022 in Docker. Login: Auth0, met rol `admin` voor beheerders. De UI en de commentaar in de code zijn in het Nederlands.

## Commando's (vanuit de root)

| Doel | Commando |
|------|----------|
| Alles installeren | `npm run setup` |
| Omgeving starten (db, backend, frontend) | `npm run dev` (= `docker compose up --build`) |
| Lint | `npm run lint` |
| Tests (backend en frontend) | `npm test` |
| Build | `npm run build` |

Voor één app: `npm --prefix backend <script>` of `npm --prefix frontend <script>`. Gebruik Node 22 (`.nvmrc`).

Draai `npm run lint`, `npm test` en `npm run build` voordat je klaar bent. Dat doet de CI ook.

## Structuur

- `backend/src/<onderwerp>/`: per onderwerp een module met controller, service, entity en DTO. Onderwerpen: `products`, `categories`, `cart`, `orders`, `profile`, `contact`, `auth`.
- `frontend/src/app/pages/`: één map per pagina, lazy-loaded via `app.routes.ts`. Beheerpagina's staan onder `pages/admin/`.
- `frontend/src/app/services/`: alle HTTP-aanroepen naar de backend. `core/api-config.ts` bevat `API_BASE_URL`.
- `docker/`: init-script voor de database. `docker-compose.yml` start alles.

## Conventies

- TypeScript met strict mode. Gebruik expliciete types en vermijd `any`.
- Nieuwe backend-routes: DTO met `class-validator`, `JwtAuthGuard` voor ingelogde gebruikers, `RolesGuard` met `@Roles('admin')` voor beheerders. De rol zit in de Auth0-claim `https://vitaalbegin-api/roles`.
- Nieuwe frontend-pagina's: standalone component, lazy route, `authGuard` of `adminGuard` waar nodig.
- Formattering volgt Prettier (`.prettierrc`) en `.editorconfig`. Enkele quotes.
- Houd wijzigingen klein. Voeg een test toe voor nieuw gedrag.

## Let op, dit is bewust zo of nog niet opgelost

- TypeORM staat op `synchronize: true` (`backend/src/app.module.ts`): een wijziging aan een entity past de database meteen aan, zonder migratie. Voeg geen kolommen toe of hernoem er geen zonder dit te melden.
- De databasehost `sqlserver`, de CORS-origin `http://localhost:4200`, `API_BASE_URL` en de upload-URL `http://localhost:3000/uploads/...` staan hard in de code. Dat werkt alleen lokaal.
- De Auth0-instellingen van de frontend staan in `frontend/src/app/app.config.ts`.
- ESLint geeft nu 28 waarschuwingen, vooral constructor-injectie en een enkele `any`. Voeg er geen toe.
- De testdekking is laag. De backend heeft één test (`app.controller.spec.ts`).
- Het winkelmandje werkt zonder login via de header `x-cart-token`. Afrekenen vraagt wel login.
- De backend-`tsconfig.json` herhaalt de strict-opties van de root-`tsconfig.json` bewust, omdat de Docker-image alleen `backend/` bevat.

## Niet doen

- Geen geheimen of `.env`-bestanden committen. Lees of kopieer `.claude/settings.local.json` niet: dat bevat persoonlijke instellingen.
- Raak `uploads/` niet aan: daar staan door beheerders geüploade productafbeeldingen.
- Gebruik `docker compose down -v` niet: het wist het databasevolume.
- Raak de map `_to_delete/` niet aan.
