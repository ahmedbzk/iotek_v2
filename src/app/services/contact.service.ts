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
  page: string;
}

export const CONTACT_ENDPOINT = '/api/contact.php';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private http = inject(HttpClient);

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
