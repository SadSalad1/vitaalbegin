# 0002 Inloggen via Auth0 met een rol in het token

Status: vastgelegd achteraf.

## Situatie
Klanten moeten kunnen inloggen om te bestellen. Een beheerder moet producten, bestellingen en berichten kunnen beheren.

## Beslissing
- Inloggen verloopt via Auth0. De frontend gebruikt `@auth0/auth0-angular` met refresh tokens, opgeslagen in `localStorage`.
- De backend controleert het JWT (RS256) met de sleutels van het Auth0-domein (`JwtStrategy`).
- De rol staat in de claim `https://vitaalbegin-api/roles`. `RolesGuard` en `@Roles('admin')` beschermen de beheerroutes. In de frontend doen `authGuard` en `adminGuard` hetzelfde voor de pagina's.

## Gevolgen
- De backend slaat geen wachtwoorden op. Klanten worden herkend aan het Auth0-ID (`sub`).
- De frontend-guards zijn alleen een gemak voor de gebruiker. De echte controle gebeurt in de backend.
- De Auth0-instellingen van de frontend staan in `frontend/src/app/app.config.ts`, die van de backend komen uit `AUTH0_DOMAIN` en `AUTH0_AUDIENCE`.
