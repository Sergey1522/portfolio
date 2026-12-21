import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ContactService {
  readonly sending = signal(false);
  readonly sent = signal(false);

  submit(data: { name: string; email: string; subject: string; message: string }) {
    this.sending.set(true);
    // Здесь можно вызвать HttpClient.post к вашему API
    setTimeout(() => {
      this.sending.set(false);
      this.sent.set(true);
      setTimeout(() => this.sent.set(false), 4000);
    }, 600);
  }
}
