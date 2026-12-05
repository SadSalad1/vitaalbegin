# 0003 Winkelmand met token, afrekenen met login

Status: vastgelegd achteraf, volgens de opmerkingen in de code.

## Situatie
Bezoekers moeten kunnen winkelen zonder account, maar een bestelling moet aan een klant gekoppeld zijn.

## Beslissing
- De winkelmand wordt in de database bewaard, onder een `cartToken` die de frontend zelf maakt en meestuurt in de header `x-cart-token`. Zonder die header geeft de API een 400.
- Een bestelling plaatsen (`POST /api/orders`) vereist login. Gasten kunnen de mand vullen, maar niet afrekenen.
- Een klant ziet alleen eigen bestellingen, gekoppeld via het `sub` uit het token. Een admin mag alles zien.

## Gevolgen
- Wie het `cartToken` kent, kan die mand bekijken en aanpassen. Het token moet dus onvoorspelbaar zijn.
- Bij een bestelling wordt het adres in het klantprofiel bewaard om het formulier de volgende keer in te vullen.
