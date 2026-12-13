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
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function notBlank(control: AbstractControl): ValidationErrors | null {
  const value = control.value as string | null;
  return value && !value.trim() ? { required: true } : null;
}

function trimmedMinLength(min: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const length = ((control.value as string | null) ?? '').trim().length;
    return length > 0 && length < min ? { minlength: { requiredLength: min, actualLength: length } } : null;
  };
}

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
  rateLimited = signal(false);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, notBlank, trimmedMinLength(2), Validators.maxLength(100)]],
    company: ['', [Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.maxLength(254), Validators.pattern(EMAIL_PATTERN)]],
    phone: ['', [phone]],
    subject: [DEFAULT_SUBJECT as string, [Validators.required]],
    message: ['', [Validators.required, notBlank, trimmedMinLength(10), Validators.maxLength(2000)]],
    file: this.fb.control<File | null>(null, [pdfFile]),
    consent: [false, [Validators.requiredTrue]],
    website: ['']
  });

  get messageLength(): number {
    return this.form.controls.message.value.length;
  }

  showError(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  errorFor(name: 'name' | 'company' | 'email' | 'phone' | 'subject' | 'message' | 'file' | 'consent'): string {
    const errors = this.form.controls[name].errors;
    if (!errors) return '';
    const messages = this.t()[name] as Record<string, unknown>;
    const key = ['required', 'minlength', 'maxlength', 'fileType', 'fileSize'].find(k => errors[k] && messages[k]);
    return String(messages[key ?? 'invalid'] ?? '');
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
    setTimeout(() => {
      const el = (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('[aria-invalid="true"]');
      el?.focus();
    });
  }
}
