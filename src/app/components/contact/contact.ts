import { Component, inject } from '@angular/core';
import { PERSON } from '../../data/portfolio.data';
import { ContactService } from '../../services/contact.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  person = PERSON;
  contactService = inject(ContactService);
  fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['Предложение о работе', Validators.required],
    message: ['', Validators.required],
  });

  onSubmit() {
    if (this.form.invalid) return;

    // Теперь getRawValue() возвращает { name: string; ... }
    this.contactService.submit(this.form.getRawValue());
    this.form.reset({ subject: 'Предложение о работе' });
  }
}
