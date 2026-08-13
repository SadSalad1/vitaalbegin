import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  model = { naam: '', email: '', telefoon: '', bericht: '' };
  sending = false;
  success = false;
  error = false;

  constructor(private api: ApiService) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) return;

    this.sending = true;
    this.success = false;
    this.error = false;

    this.api.sendContact(this.model).subscribe({
      next: () => {
        this.success = true;
        this.sending = false;
        form.resetForm();
        this.model = { naam: '', email: '', telefoon: '', bericht: '' };
      },
      error: () => {
        this.error = true;
        this.sending = false;
      },
    });
  }
}
