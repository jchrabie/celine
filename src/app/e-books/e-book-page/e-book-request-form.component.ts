import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';
import { ContactService } from '../../shared/services/contact.service';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

/** Formulaire de demande d'un e-book gratuit (envoi via EmailJS, comme le formulaire de contact). */
@Component({
  selector: 'app-e-book-request-form',
  standalone: true,
  imports: [ReactiveFormsModule, RecaptchaModule, RecaptchaFormsModule, RouterLink],
  templateUrl: './e-book-request-form.component.html',
})
export class EBookRequestFormComponent {
  readonly ebookTitle = input.required<string>();

  #contact = inject(ContactService);
  #host = inject(ElementRef<HTMLElement>);

  readonly submitted = signal(false);
  readonly status = signal<SendStatus>('idle');

  readonly form = inject(FormBuilder).group({
    fullname: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    consent: new FormControl(false, Validators.requiredTrue),
    recaptcha: new FormControl(false, Validators.requiredTrue),
  });

  showError(name: keyof typeof this.form.controls, error?: string): boolean {
    const control = this.form.controls[name];
    if (control.valid || !(control.touched || this.submitted())) {
      return false;
    }
    return error ? control.hasError(error) : true;
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      (this.#host.nativeElement as HTMLElement)
        .querySelector<HTMLElement>('input.ng-invalid')
        ?.focus();
      return;
    }

    this.status.set('sending');
    this.#contact
      .postMessage({
        ...this.form.value,
        // Même libellé qu'auparavant : attendu par le modèle d'e-mail.
        comment: 'Je souhaite ton e-book !',
      })
      .then(() => {
        this.status.set('success');
        this.submitted.set(false);
        this.form.reset({ consent: false, recaptcha: false });
      })
      .catch(() => this.status.set('error'));
  }

  resolved(ok: boolean): void {
    this.form.controls.recaptcha.setValue(ok);
  }
}
