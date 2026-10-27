import { Injectable, inject } from '@angular/core';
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
}

/**
 * Endpoint that receives contact form submissions as multipart/form-data.
 * While it is null, submissions are NOT delivered anywhere; the form only
 * simulates a successful send. Set it before going live.
 */
export const CONTACT_ENDPOINT: string | null = null;

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

  send(payload: ContactPayload): Observable<void> {
    if (!CONTACT_ENDPOINT) {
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
    if (payload.file) body.append('file', payload.file, payload.file.name);

    return this.http.post(CONTACT_ENDPOINT, body).pipe(map(() => undefined));
  }
}
