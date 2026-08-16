import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqAccordionComponent, FaqItem } from '../../components/faq-accordion/faq-accordion.component';

@Component({
  selector: 'app-vroedvrouw',
  standalone: true,
  imports: [RouterLink, FaqAccordionComponent],
  templateUrl: './vroedvrouw.html',
  styleUrl: './vroedvrouw.css',
})
export class VroedvrouwComponent {
  faqs: FaqItem[] = [
    {
      vraag: 'Wat doet een zelfstandige vroedvrouw precies?',
      antwoord:
        'Als zelfstandige vroedvrouw begeleid ik jou en je partner tijdens de zwangerschap en na de bevalling. ' +
        'Ik bied medische opvolging, informatie, praktische tips en emotionele ondersteuning. Ik werk aanvullend ' +
        'op je gynaecoloog of huisarts en zorg voor continuïteit en persoonlijke aandacht.',
    },
    {
      vraag: 'Begeleid je ook bevallingen thuis?',
      antwoord:
        'Nee, ik begeleid geen thuisbevallingen. Mijn focus ligt op pre- en postnatale zorg, voorbereiding op de ' +
        'bevalling en opvolging na de geboorte. Ik werk wel nauw samen met ziekenhuizen en gynaecologen. Maar je ' +
        'mag me gerust bellen als je wat langer thuis wilt blijven voordat je naar het ziekenhuis gaat om te ' +
        'bevallen. Ik kan dan bij je thuis langskomen om een onderzoek te doen en naar de harttonen van de baby ' +
        'te luisteren.',
    },
    {
      vraag: 'Vanaf wanneer kan ik bij jou terecht?',
      antwoord:
        'Je bent welkom vanaf het prille begin van je zwangerschap. Of je nu net een positieve test hebt of al ' +
        'verder bent, ik bied begeleiding op maat, aangepast aan jouw noden.',
    },
    {
      vraag: 'Welke prenatale consultaties bied je aan?',
      antwoord:
        'Ik bied onder andere: medische opvolging van je zwangerschap (zoals bloeddruk, gewicht, harttonen van de ' +
        'baby), informatiesessies over de bevalling, informatiesessies over borstvoeding of flesvoeding, en ' +
        'begeleiding bij kwaaltjes of onzekerheden.',
    },
    {
      vraag: 'Wat houdt de postnatale begeleiding in?',
      antwoord:
        'Na de bevalling kom ik bij jullie thuis of zien we elkaar in de praktijk. Ik controleer je herstel, ' +
        'beantwoord vragen over voeding, slaap, huilen en verzorging van je baby. Ook jouw mentale welzijn is ' +
        'hierbij belangrijk. Het aantal bezoeken hangt af van je behoeften. Meestal zijn dat maximaal acht in de ' +
        'eerste weken. Bij borstvoedingsproblemen of andere zorgen kan dat meer zijn. Alles gebeurt in overleg.',
    },
    {
      vraag: 'Wat als ik borstvoedingsproblemen heb?',
      antwoord:
        'Ik ben ook geschoold in lactatiebegeleiding en help je graag bij opstart, aanleg, stuwing of twijfel. ' +
        'Samen zoeken we wat werkt voor jou en je baby, ook als je overstapt naar flesvoeding.',
    },
    {
      vraag: 'Heb ik een voorschrift nodig van mijn arts of gynaecoloog?',
      antwoord:
        'Voor vroedvrouwenzorg is geen voorschrift nodig. Je kan rechtstreeks contact met mij opnemen voor een ' +
        'afspraak.',
    },
    {
      vraag: 'Begeleid je ook moeders na een keizersnede?',
      antwoord:
        'Zeker. Of je nu vaginaal bevallen bent of via keizersnede, ik help je bij je herstel, wondverzorging, ' +
        'voeding en verwerking van je bevallingservaring.',
    },
    {
      vraag: 'Waar vinden de consultaties plaats?',
      antwoord:
        'Tijdens de zwangerschap en voor eventuele acupunctuurbehandelingen verwelkom ik je in mijn thuispraktijk ' +
        'Acupunctuur & Vroedvrouw: Vitaal Begin in Westerlo. Is verplaatsing moeilijk of onmogelijk? Dan kom ik ' +
        'graag bij jou aan huis. Na de bevalling kom ik standaard bij jou thuis voor de postnatale zorg. Geef je ' +
        'de voorkeur aan een consultatie in mijn praktijk? Dan ben je uiteraard ook daar welkom.',
    },
  ];
}
