# Bijdragen aan Vitaalbegin

Deze richtlijnen gelden voor iedereen die aan de code werkt, mensen en AI-agents.

## Ontwikkelomgeving opzetten

1. Gebruik Node 22 (zie `.nvmrc`): `nvm use`.
2. Installeer alles met `npm run setup`.
3. Kopieer `.env.example` naar `.env` en vul de waarden in.
4. Start de volledige omgeving (database, backend, frontend) met `npm run dev`.

## Werkwijze

- Werk nooit rechtstreeks op `main`. Maak een branch per wijziging: `feature/korte-naam`, `fix/korte-naam` of `docs/korte-naam`.
- Houd een wijziging klein en gericht op één onderwerp.
- Commit-berichten zijn kort en in de gebiedende wijs, bijvoorbeeld `Voeg zoekfilter toe aan webshop`.
- Open een pull request naar `main`. Beschrijf wat er verandert en waarom, en hoe je het getest hebt.

## Branch protection

`main` is een beschermde branch (protected branch). De regels zijn:

- Wijzigingen komen alleen via een pull request.
- Minstens één review is verplicht (required review) voor de merge.
- De CI-workflow (lint, test en build) moet slagen voor je mag mergen.
- Force-pushes naar `main` zijn niet toegestaan.

Deze regels moeten in de GitHub-instellingen van de repository (Settings, Branches) aangezet worden.

## Codestandaarden

- **Taal:** TypeScript in zowel backend als frontend. Nieuwe code gebruikt expliciete types. Vermijd `any`.
- **Stijl:** Prettier regelt de opmaak (enkele quotes, max. 100 tekens per regel). Zie `.prettierrc` en `.editorconfig`.
- **Lint:** ESLint moet zonder fouten slagen. Waarschuwingen over bestaande code mogen blijven staan, maar voeg er geen nieuwe toe.
- **Backend:** één module per onderwerp (`products`, `orders`, ...) met controller, service, entity en DTO's. Valideer input met `class-validator` in DTO's. Beveilig routes met `JwtAuthGuard` en voor beheerders met `RolesGuard` en `@Roles('admin')`.
- **Frontend:** standalone-componenten met lazy-loaded routes. HTTP-aanroepen horen in een service in `services/`, niet in de component. Gebruik `API_BASE_URL` uit `core/api-config.ts`.
- **Taal in de UI en commentaar:** Nederlands.
- **Geheimen:** zet nooit wachtwoorden, tokens of `.env`-bestanden in git.

## Commando's

Voer deze in de root uit:

| Commando | Wat het doet |
|----------|--------------|
| `npm run setup` | Installeert de dependencies van root, backend en frontend |
| `npm run dev` | Start de omgeving met Docker Compose |
| `npm run lint` | Controleert de code met ESLint |
| `npm run format` | Formatteert de code met Prettier |
| `npm test` | Draait de tests van backend en frontend |
| `npm run test:coverage` | Draait de backend-tests met coverage-rapport |
| `npm run build` | Bouwt backend en frontend |

## Voor je een pull request opent

1. `npm run lint` geeft geen fouten.
2. `npm test` slaagt.
3. `npm run build` slaagt.
4. Je hebt tests toegevoegd of aangepast voor nieuw gedrag.
