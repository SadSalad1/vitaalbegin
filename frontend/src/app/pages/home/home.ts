import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService, Service, Product } from '../../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  services: Service[] = [];
  products: Product[] = [];

  blogPosts = [
    {
      title: 'Wat mag je wel en niet eten tijdens je zwangerschap?',
      excerpt: 'Zwanger zijn brengt veel vragen met zich mee — en voeding is daar zeker één van. Misschien vraag je je af: mag ik nog sushi eten? Hoe zit het met koffie?',
      image: 'https://vitaalbegin.be/wp-content/uploads/2026/03/Gezonde-voeding-voor-de-zwangerschap-klein.png',
      url: 'https://vitaalbegin.be/voeding-tijdens-zwangerschap/',
    },
    {
      title: 'Het huilen van je baby begrijpen',
      excerpt: 'Elke baby huilt. Huilen is de eerste manier waarop een baby communiceert met zijn ouders. Toch kan het voor veel ouders onzeker voelen.',
      image: 'https://vitaalbegin.be/wp-content/uploads/2026/03/babytaal-begrijpen.png',
      url: 'https://vitaalbegin.be/huilen-baby-begrijpen/',
    },
    {
      title: 'Acupunctuur bij stuitligging',
      excerpt: 'Soms blijft een baby in stuitligging zitten. Acupunctuur en moxibustie kunnen helpen om de baby te laten draaien naar de hoofdligging.',
      image: 'https://vitaalbegin.be/wp-content/uploads/2026/03/Moxibustie-therapie-tijdens-zwangerschap-1-1-1170x780.png',
      url: 'https://vitaalbegin.be/acupunctuur-stuitligging/',
    },
    {
      title: 'Fertiliteit via acupunctuur in Westerlo regio Herentals',
      excerpt: 'Heb je een kinderwens en blijft een zwangerschap uit? Acupunctuur kan een waardevolle ondersteuning zijn bij fertiliteit.',
      image: 'https://vitaalbegin.be/wp-content/uploads/2026/03/ChatGPT-Image-16-mrt-2026-15_15_23-1-1170x780.png',
      url: 'https://vitaalbegin.be/fertiliteit-acupunctuur/',
    },
  ];

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getServices().subscribe({
      next: (data) => (this.services = data.slice(0, 3)),
      error: () => {},
    });
    this.api.getProducts().subscribe({
      next: (data) => (this.products = data.slice(0, 4)),
      error: () => {},
    });
  }
}
