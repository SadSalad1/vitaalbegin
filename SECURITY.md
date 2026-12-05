# Beveiligingsbeleid

## Een kwetsbaarheid melden

Heb je een beveiligingsprobleem gevonden in Vitaalbegin? Meld het dan **niet** in een openbaar issue.

- Gebruik op GitHub de knop **Security, Report a vulnerability** van deze repository (private vulnerability reporting).
- Of neem rechtstreeks contact op met de eigenaar van de repository (zie `.github/CODEOWNERS`).

Beschrijf wat je gevonden hebt, hoe het te reproduceren is en wat de mogelijke impact is. Je krijgt zo snel mogelijk een reactie.

## Ondersteunde versies

Alleen de laatste versie op de branch `main` wordt onderhouden.

## Wat hoort in dit project niet in git

- Wachtwoorden, API-sleutels en tokens, ook niet in commentaar of testbestanden.
- Het bestand `.env`. Gebruik `.env.example` met placeholders.
- Lokale AI-instellingen met persoonlijke gegevens, zoals `.claude/settings.local.json`.

Is er toch een geheim in git terechtgekomen, vervang het dan meteen. Het uit de laatste commit verwijderen is niet genoeg, want het blijft in de geschiedenis staan.

## Beveiligingsmaatregelen in de code

- Login verloopt via Auth0. De backend controleert JWT's (RS256) met `JwtAuthGuard`.
- Beheerdersroutes zijn beveiligd met `RolesGuard` en `@Roles('admin')`.
- Binnenkomende data wordt gevalideerd met `class-validator` (`whitelist` en `forbidNonWhitelisted`).
- Uploads zijn beperkt tot JPG, PNG en WEBP van maximaal 5 MB.
