import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaqAccordionComponent, FaqItem } from '../../components/faq-accordion/faq-accordion.component';

@Component({
  selector: 'app-acupunctuur',
  standalone: true,
  imports: [RouterLink, FaqAccordionComponent],
  templateUrl: './acupunctuur.html',
  styleUrl: './acupunctuur.css',
})
export class AcupunctuurComponent {
  // LET OP: de originele tekst op vitaalbegin.be liet de naam van de
  // beroepsvereniging open ("……"). Vul dit hieronder aan met de juiste naam
  // voordat de pagina online gaat.
  faqs: FaqItem[] = [
    {
      vraag: 'Waarvoor kan acupunctuur gebruikt worden?',
      antwoord:
        'Acupunctuur kan helpen bij veel klachten, zoals pijnklachten (rug, nek, hoofdpijn, gewrichten), stress, ' +
        'burn-out en slaapproblemen, spijsverteringsproblemen, menstruatieklachten en overgangsklachten, ' +
        'vruchtbaarheidsproblemen, en allergieën of hooikoorts. Vraag gerust naar jouw specifieke klacht.',
    },
    {
      vraag: 'Wat is acupunctuur precies?',
      antwoord:
        'Acupunctuur is een behandelmethode uit de traditionele Chinese geneeskunde waarbij hele dunne naaldjes ' +
        'op specifieke punten in het lichaam worden geplaatst. Het doel is om de energiebalans (Qi) in het ' +
        'lichaam te herstellen en zo gezondheid en welzijn te bevorderen. De meeste mensen voelen weinig tot geen ' +
        'pijn: de naaldjes zijn heel dun, veel dunner dan injectienaalden. Soms voel je een klein prikje of een ' +
        'dof gevoel, tinteling of warmte — dat is meestal een teken dat de energie wordt geactiveerd. Volgens de ' +
        'traditionele Chinese geneeskunde stroomt energie (Qi) door meridianen in het lichaam; als deze ' +
        'energiestroom verstoord is, kunnen klachten ontstaan. Door naalden op specifieke punten te plaatsen, ' +
        'wordt deze energiestroom weer in balans gebracht. Ook vanuit westers perspectief kan acupunctuur de ' +
        'doorbloeding verbeteren, het zenuwstelsel beïnvloeden en pijn verlichten.',
    },
    {
      vraag: 'Is acupunctuur veilig?',
      antwoord:
        'Ja, als het wordt uitgevoerd door een goed opgeleide en erkende acupuncturist, is acupunctuur zeer ' +
        'veilig. Er worden altijd steriele wegwerpnaalden gebruikt. Bijwerkingen zijn zeldzaam en meestal mild, ' +
        'zoals een klein blauw plekje, lichte vermoeidheid of kortdurende duizeligheid. Deze verdwijnen ' +
        'doorgaans snel.',
    },
    {
      vraag: 'Hoeveel behandelingen heb ik nodig?',
      antwoord:
        'Dat hangt af van de aard en duur van de klacht. Bij acute klachten zijn soms 3 tot 5 behandelingen ' +
        'voldoende, bij chronische klachten kan een langer traject nodig zijn. We bespreken dit tijdens het ' +
        'intakegesprek. Sommige mensen voelen al verbetering na één of twee sessies; bij anderen duurt het iets ' +
        'langer. Het effect bouwt meestal geleidelijk op.',
    },
    {
      vraag: 'Hoe lang duurt een behandeling?',
      antwoord:
        'Een eerste consult duurt meestal 60 tot 75 minuten, inclusief intakegesprek. Vervolgbehandelingen duren ' +
        'meestal 45 tot 60 minuten.',
    },
    {
      vraag: 'Wat kan ik verwachten tijdens mijn eerste afspraak?',
      antwoord:
        'We starten met een uitgebreide intake waarin we jouw klachten, leefstijl en gezondheid bespreken. ' +
        'Daarna volgt de eerste behandeling. Er is altijd ruimte om vragen te stellen.',
    },
    {
      vraag: 'Wordt acupunctuur vergoed door mijn zorgverzekering?',
      antwoord: 'Sommige ziekenfondsen betalen een klein gedeelte terug.',
    },
    {
      vraag: 'Bent u aangesloten bij een beroepsvereniging?',
      antwoord:
        'Ja, ik ben aangesloten bij [naam beroepsvereniging], wat betekent dat ik werk volgens strikte ' +
        'kwaliteitseisen en dat mijn behandelingen in aanmerking komen voor vergoeding.',
    },
    {
      vraag: 'Is acupunctuur geschikt als ik al medicijnen gebruik of andere behandelingen volg?',
      antwoord:
        'Ja, acupunctuur is goed te combineren met reguliere zorg. Het is belangrijk om altijd te melden welke ' +
        'medicijnen je gebruikt, zodat we hier rekening mee kunnen houden.',
    },
  ];
}
