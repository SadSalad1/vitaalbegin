import { Component, Input, signal } from '@angular/core';

export interface FaqItem {
  vraag: string;
  antwoord: string;
}

/**
 * Herbruikbare FAQ-accordion. Wordt gebruikt op de dienstenpagina's
 * (vroedvrouw, acupunctuur, ...) zodat elke pagina zijn eigen lijst van
 * vragen/antwoorden kan doorgeven zonder de accordion-logica te herhalen.
 */
@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  imports: [],
  templateUrl: './faq-accordion.component.html',
  styleUrl: './faq-accordion.component.css',
})
export class FaqAccordionComponent {
  @Input({ required: true }) items: FaqItem[] = [];

  private openIndex = signal<number | null>(null);

  toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? null : index);
  }

  isOpen(index: number): boolean {
    return this.openIndex() === index;
  }
}
