import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}
@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://formspree.io/f/xnpvgojg'; // ваш ID

  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly error = signal<string | null>(null);

  submit(data: ContactPayload): void {
    this.sending.set(true);
    this.error.set(null);

    this.http
      .post(this.apiUrl, data, {
        headers: { Accept: 'application/json' },
      })
      .subscribe({
        next: () => {
          this.sending.set(false);
          this.sent.set(true);
          setTimeout(() => this.sent.set(false), 4000);
        },
        error: (err: HttpErrorResponse) => {
          this.sending.set(false);
          this.error.set(err.error?.error || 'Не удалось отправить сообщение');
        },
      });
  }
}
