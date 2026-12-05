# 0004 TypeORM met `synchronize: true`

Status: vastgelegd achteraf. Beslissing is voorlopig.

## Situatie
De databasetabellen volgen de entities in `backend/src/**/*.entity.ts`.

## Beslissing
`TypeOrmModule` staat op `synchronize: true` (`backend/src/app.module.ts`), met als opmerking in de code "automatisch tabellen aanmaken". Er zijn geen migraties.

## Gevolgen
- Een wijziging aan een entity past de database meteen aan. Een kolom hernoemen of verwijderen kan data kosten.
- Er is geen geschiedenis van schemawijzigingen.
- Dit is geschikt voor lokaal ontwikkelen. Voor een echte productieomgeving zijn migraties nodig (een latere beslissing).
