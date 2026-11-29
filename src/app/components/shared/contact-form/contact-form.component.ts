import { Component, ElementRef, Input, OnDestroy, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { I18nService, localized } from '../../../i18n/i18n.service';
import { ContactService } from '../../../services/contact.service';
import { CONTACT_FORM_I18N, DEFAULT_SUBJECT } from './contact-form.i18n';
import { LocalizePipe } from '../../../i18n/localize.pipe';

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Treats whitespace-only input as empty. */
function notBlank(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string | null;
  return value && !value.trim() ? { required: true } : null;
}

/** Optional phone: 10–15 digits, allowing spaces, dashes, parentheses and a leading +. */
function phone(control: AbstractControl): ValidationErrors | null {
  const value = (control.value as string | null)?.trim();
  if (!value) return null;
  const digits = value.replace(/\D/g, '');
  const validChars = /^\+?[\d\s()-]+$/.test(value);
  return validChars && digits.length >= 10 && digits.length <= 15 ? null : { invalid: true };
}

function pdfFile(control: AbstractControl): ValidationErrors | null {
  const file = control.value as File | null;
  if (!file) return null;
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) return { fileType: true };
  if (file.size > MAX_FILE_BYTES) return { fileSize: true };
  return null;
}

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [LocalizePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.scss'
})
export class ContactFormComponent implements OnDestroy {
  /** Prefix for element ids, so the form can appear on several pages without id clashes */
  @Input() idPrefix = 'cf';

  private fb = inject(FormBuilder);
  private host = inject(ElementRef<HTMLElement>);
  private platformId = inject(PLATFORM_ID);
  private i18n = inject(I18nService);
  private contactService = inject(ContactService);
  private router = inject(Router);
  private successTimer?: ReturnType<typeof setTimeout>;

  t = localized(CONTACT_FORM_I18N);
  status = signal<FormStatus>('idle');
  submitted = signal(false);
  /** Too many submissions from this visitor (server answered 429) */
  rateLimited = signal(false);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, notBlank, Validators.minLength(2), Validators.maxLength(100)]],
    company: ['', [Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.pattern(EMAIL_PATTERN)]],
    phone: ['', [phone]],
    subject: [DEFAULT_SUBJECT as string, [Validators.required]],
    message: ['', [Validators.required, notBlank, Validators.minLength(10), Validators.maxLength(2000)]],
    file: this.fb.control<File | null>(null, [pdfFile]),
    consent: [false, [Validators.requiredTrue]],
    // Honeypot: hidden from people, bots tend to fill it in
    website: ['']
  });

  get messageLength(): number {
    return this.form.controls.message.value.length;
  }

  showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  /** Message for the first failing validator of a field */
  errorFor(name: 'name' | 'company' | 'email' | 'phone' | 'subject' | 'message' | 'file' | 'consent'): string {
    const errors = this.form.controls[name].errors;
    if (!errors) return '';
    const messages = this.t()[name] as Record<string, unknown>;
    if (errors['required']) return String(messages['required'] ?? '');
    if (errors['minlength']) return String(messages['minlength'] ?? '');
    if (errors['maxlength']) return String(messages['maxlength'] ?? '');
    if (errors['fileType']) return String(messages['fileType'] ?? '');
    if (errors['fileSize']) return String(messages['fileSize'] ?? '');
    return String(messages['invalid'] ?? '');
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const control = this.form.controls.file;
    control.setValue(input.files?.[0] ?? null);
    control.markAsTouched();
  }

  clearFile(input: HTMLInputElement): void {
    input.value = '';
    this.form.controls.file.setValue(null);
  }

  submit(fileInput: HTMLInputElement): void {
    if (this.status() === 'sending') return;
    this.submitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }

    const value = this.form.getRawValue();
    if (value.website) {
      // Honeypot filled: pretend success without sending anything
      this.onSuccess(fileInput);
      return;
    }

    this.status.set('sending');
    this.rateLimited.set(false);
    this.contactService.send({
      name: value.name.trim(),
      company: value.company.trim(),
      email: value.email.trim(),
      phone: value.phone.trim(),
      subject: value.subject,
      message: value.message.trim(),
      file: value.file,
      lang: this.i18n.lang(),
      page: this.router.url.split(/[?#]/)[0]
    }).subscribe({
      next: () => this.onSuccess(fileInput),
      error: (err: unknown) => {
        this.rateLimited.set(err instanceof HttpErrorResponse && err.status === 429);
        this.status.set('error');
      }
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.successTimer);
  }

  private onSuccess(fileInput: HTMLInputElement): void {
    this.status.set('success');
    this.submitted.set(false);
    fileInput.value = '';
    this.form.reset();
    clearTimeout(this.successTimer);
    this.successTimer = setTimeout(() => this.status.set('idle'), 8000);
  }

  private focusFirstInvalid(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    // Wait for aria-invalid attributes to update after change detection
    setTimeout(() => {
      const el = (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('[aria-invalid="true"]');
      el?.focus();
    });
  }
}
