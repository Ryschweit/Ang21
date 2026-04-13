import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Root shell.
 *
 * ── v15 way ──
 *   @Component({ selector: 'app-root', templateUrl: './app.component.html' })
 *   export class AppComponent { title = 'ang-tour'; }
 *
 *   Declared inside @NgModule({ declarations: [AppComponent] }).
 *
 * ── v21 way (you're looking at it) ──
 *   - Class is `App`, file is `app.ts` (v20 style guide: drop the
 *     `Component` suffix and the `.component.` segment in file names).
 *   - `standalone: true` is implicit — it's the default since v19, so
 *     the CLI no longer writes the flag. To make a NON-standalone
 *     component you now have to opt out with `standalone: false`.
 *   - `imports: [...]` on the component itself replaces NgModule's
 *     `declarations`/`imports` arrays.
 *   - `title` is a signal, because v16+ reactivity is signal-first.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('Angular 16 → 21 Tour');

  protected readonly versions = [
    { path: '/v16', label: 'v16', sub: 'Signals preview · DestroyRef' },
    { path: '/v17', label: 'v17', sub: 'New control flow · @defer' },
    { path: '/v18', label: 'v18', sub: 'Zoneless preview · fn redirects' },
    { path: '/v19', label: 'v19', sub: '@let · linkedSignal · resource' },
    { path: '/v20', label: 'v20', sub: 'httpResource · style guide' },
    { path: '/v21', label: 'v21', sub: 'Signal forms · Vitest default' },
  ];
}
