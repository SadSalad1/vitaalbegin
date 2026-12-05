# 0005 Release zonder deploy

Status: voorlopig.

## Situatie
Er is nog geen plek gekozen waar de app draait. De Dockerfiles starten ontwikkelservers (`nest start --watch`, `ng serve`) en zijn niet bedoeld voor productie.

## Beslissing
`.github/workflows/release.yml` bouwt backend en frontend wanneer er een tag `vX.Y.Z` wordt gepusht, en voegt de build-output toe aan een GitHub Release. Er wordt niets automatisch uitgerold.

## Gevolgen
- Er is een herhaalbare, gecontroleerde build per versie.
- Voor een echte deploy moeten later een doel en productie-Dockerfiles worden gekozen. Daarbij horen ook de vaste adressen die nu in de code staan (zie `ARCHITECTURE.md`, "Bekende beperkingen").
