import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService, Service } from '../../services/api.service';

@Component({
  selector: 'app-diensten',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './diensten.html',
  styleUrl: './diensten.css',
})
export class DienstenComponent implements OnInit {
  services: Service[] = [];
  loading = true;
  error = false;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getServices().subscribe({
      next: (data) => {
        this.services = data;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }
}
