import { Injectable, inject, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, map, of } from 'rxjs';

export interface ContactPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  file: File | null;
  lang: string;
  /** Path of the page the form was sent from, shown in the email */
  page: string;
}

/**
 * PHP endpoint that emails submissions with PHPMailer (src/api/contact.php, deployed to /api/contact.php).
 * `ng serve` can't run PHP, so in development mode sending is only simulated.
 */
export const CONTACT_ENDPOINT = '/api/contact.php';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

  /** Errors with the HttpErrorResponse; status 429 means too many submissions from this visitor */
  send(payload: ContactPayload): Observable<void> {
    if (isDevMode()) {
      console.info('[contact] Development mode: message not sent', payload);
      return of(undefined).pipe(delay(800));
    }

    const body = new FormData();
    body.append('name', payload.name);
    body.append('company', payload.company);
    body.append('email', payload.email);
    body.append('phone', payload.phone);
    body.append('subject', payload.subject);
    body.append('message', payload.message);
    body.append('lang', payload.lang);
    body.append('page', payload.page);
    body.append('consent', '1');
    if (payload.file) body.append('file', payload.file, payload.file.name);

    return this.http.post(CONTACT_ENDPOINT, body).pipe(map(() => undefined));
  }
}
