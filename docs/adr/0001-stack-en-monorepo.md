# 0001 Angular, NestJS en SQL Server in één repository

Status: vastgelegd achteraf.

## Situatie
De site heeft publieke pagina's, een webshop met winkelmand en bestellingen, en een beheerdersgedeelte.

## Beslissing
- Frontend in Angular 21 (`frontend/`), backend in NestJS 11 (`backend/`), data in SQL Server 2022 via TypeORM.
- Beide apps staan in één repository. `docker-compose.yml` start database, backend en frontend samen.

## Gevolgen
- De scanner en tools kijken naar de root van de repository. Daarom staan scripts en configuratie die voor beide apps gelden ook in de root (`package.json`, ESLint, Prettier, `tsconfig.json`).
- De Docker-build van de backend en de frontend gebruikt alleen de eigen map als context. Bestanden in de root zijn daar niet bereikbaar. Daarom kan `backend/tsconfig.json` de root niet met `extends` gebruiken.
- De reden voor de keuze van deze stack is niet in de code vastgelegd.
