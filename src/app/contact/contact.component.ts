import { AfterContentChecked, Component, ElementRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { AbstractLayoutComponent } from '../shared/layout/abstract-layout.component';
import { ContactService } from '../shared/services/contact.service';
import { LayoutService } from '../shared/services/layout.service';

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const TITLE_ERROR_PREFIX = 'Erreur sur le formulaire | ';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent extends AbstractLayoutComponent implements AfterContentChecked {
  #builder = inject(FormBuilder);
  #contact = inject(ContactService);
  #layoutService = inject(LayoutService);
  #titleService = inject(Title);
  #host = inject(ElementRef<HTMLElement>);

  readonly submitted = signal(false);
  readonly status = signal<SendStatus>('idle');

  formData: FormGroup = this.#builder.group({
    fullname: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phone: new FormControl(''),
    comment: new FormControl('', [Validators.required]),
    consent: new FormControl(false, [Validators.requiredTrue]),
    recaptcha: new FormControl(false, [Validators.requiredTrue]),
  });

  constructor() {
    super();
    // Un seul abonnement, fermé à la destruction du composant.
    // Le préfixe d'erreur dans le <title> (bonne pratique RGAA) n'apparaît qu'après une tentative d'envoi.
    this.formData.statusChanges.pipe(takeUntilDestroyed()).subscribe(() => this.#syncTitle());
  }

  ngAfterContentChecked() {
    this.#layoutService.updateConfig({
      title: 'Me <strong>contacter</strong>',
      backgroundImage: 'plage.webp',
      body: this.bodyLayout,
      subtitle: this.subtitleLayout,
    });
  }

  /** Affiche l'erreur d'un champ après qu'il a été quitté ou après une tentative d'envoi. */
  showError(name: string, error?: string): boolean {
    const control = this.formData.controls[name];
    if (!control || control.valid || !(control.touched || this.submitted())) {
      return false;
    }
    return error ? control.hasError(error) : true;
  }

  onSubmit() {
    this.submitted.set(true);
    this.formData.markAllAsTouched();
    this.#syncTitle();

    if (this.formData.invalid) {
      this.#focusFirstInvalid();
      return;
    }

    this.status.set('sending');
    this.#contact
      .postMessage(this.formData.value)
      .then(() => {
        this.status.set('success');
        this.submitted.set(false);
        this.formData.reset({ consent: false, recaptcha: false });
      })
      .catch(() => this.status.set('error'));
  }

  resolved(captchaResponse: boolean) {
    this.formData.controls['recaptcha'].setValue(captchaResponse);
  }

  #syncTitle() {
    const current = this.#titleService.getTitle().replace(TITLE_ERROR_PREFIX, '');
    const hasError = this.submitted() && this.formData.invalid;
    this.#titleService.setTitle(hasError ? TITLE_ERROR_PREFIX + current : current);
  }

  #focusFirstInvalid() {
    const first = (this.#host.nativeElement as HTMLElement).querySelector<HTMLElement>(
      'input.ng-invalid, textarea.ng-invalid'
    );
    first?.focus();
  }
}
