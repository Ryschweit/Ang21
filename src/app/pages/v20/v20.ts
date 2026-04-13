import { Component, effect, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { RouterLink } from '@angular/router';

/**
 * Angular 20 — May 2025
 * =====================
 *
 *   1. `httpResource()` — HTTP version of resource()      [stable]
 *   2. Zoneless change detection                          [stable]
 *   3. Effects now run as part of change detection        [behavioral change]
 *   4. New style guide — drop `Component` suffix, etc.    [convention]
 *   5. `provideBrowserGlobalErrorListeners()`             [stable]
 *   6. Incremental hydration                              [stable]
 *   7. TypeScript 5.8                                     [toolchain]
 *   8. Vitest support                                     [experimental]
 *
 * We demo #1 live, and walk through the rest as notes.
 */
@Component({
  selector: 'app-v20',
  templateUrl: './v20.html',
  imports: [RouterLink],
})
export class V20Page {
  // ──────────────────────────────────────────────────────────────────
  // httpResource — like resource(), but the loader is an HttpClient
  // request described declaratively. It picks up HttpInterceptors,
  // JSON parsing, and cancellation for free, and re-fetches whenever
  // the URL expression it depends on changes.
  // ──────────────────────────────────────────────────────────────────
  readonly userId = signal(1);

  readonly user = httpResource<User>(
    () => `https://jsonplaceholder.typicode.com/users/${this.userId()}`,
  );

  nextUser() {
    // users 1..10 are valid on JSONPlaceholder
    this.userId.update((n) => (n % 10) + 1);
  }

  // ──────────────────────────────────────────────────────────────────
  // Effects in change detection (v20 behavioral change)
  //
  // Before v20, `effect()` ran asynchronously outside CD, which led to
  // subtle bugs where an effect would fire *after* the template had
  // already rendered once with stale data. In v20, effects run as part
  // of change detection, right before templates are rendered, so the
  // UI is never one tick behind.
  //
  // This logger fires every time `userId` changes and is guaranteed
  // to run before the template observes the new value.
  // ──────────────────────────────────────────────────────────────────
  readonly lastLog = signal('');

  constructor() {
    effect(() => {
      const id = this.userId();
      const msg = `Switched to user #${id} at ${new Date().toLocaleTimeString()}`;
      // Logging into a signal so the template can show it
      this.lastLog.set(msg);
      // Also console.log — open devtools to see these
      console.log('[v20 effect]', msg);
    });
  }
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
}
