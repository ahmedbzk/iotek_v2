import { InjectionToken } from '@angular/core';

/** The Express response, provided by server.ts during SSR only (absent in the browser and when prerendering) */
export const RESPONSE = new InjectionToken<{ status(code: number): unknown }>('RESPONSE');
