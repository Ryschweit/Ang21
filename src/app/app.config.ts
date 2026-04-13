import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';

/**
 * Angular 21 application config.
 *
 * ── v15 way ──
 *   You used an NgModule (AppModule) with:
 *     imports: [BrowserModule, HttpClientModule, RouterModule.forRoot(routes), ...]
 *   and bootstrapped it via platformBrowserDynamic().bootstrapModule(AppModule).
 *
 * ── v16+ way (what you see here) ──
 *   No NgModule. A plain object of providers, passed to bootstrapApplication()
 *   in main.ts. Each `provideXxx()` is a tree-shakable provider factory.
 *
 * Notes by version:
 *   - v16: standalone APIs + bootstrapApplication() went stable.
 *   - v17: this file name / shape became the default for `ng new`.
 *   - v18+: `withComponentInputBinding()` lets route params flow into
 *           component inputs directly (we use it below).
 *   - v20: `provideBrowserGlobalErrorListeners()` added — wires
 *           window `error`/`unhandledrejection` into Angular's ErrorHandler.
 *   - v21: zoneless is the DEFAULT for new apps. Notice there is no
 *           `provideZoneChangeDetection()` here and no `zone.js` in
 *           package.json. You can opt back in if you need it.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withFetch()),
  ],
};
