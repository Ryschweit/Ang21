import {
  Component,
  linkedSignal,
  resource,
  signal,
} from '@angular/core';

/**
 * Angular 19 — November 2024
 * ==========================
 *
 *   1. `@let` template variables                       [stable]
 *   2. `linkedSignal()` — writable derived state       [preview]
 *   3. `resource()` — reactive async data              [preview]
 *   4. Incremental hydration                           [preview, SSR only]
 *   5. Hot Module Replacement for styles/templates     [default on in dev]
 *   6. Standalone enforced for new generators          [schematic default]
 *   7. Route-level `renderMode` (server vs client)     [SSR only]
 *
 * We demo #1, #2, #3, and explain #5 + #6 in text.
 */
@Component({
  selector: 'app-v19',
  templateUrl: './v19.html',
})
export class V19Page {
  // ──────────────────────────────────────────────────────────────────
  // linkedSignal — writable state that tracks a source but can be
  // overridden locally. Think "useState(initial) where initial is itself
  // reactive and resets you if it changes unless you've overridden it".
  //
  // Use case: a selected-item signal that resets when the list changes.
  // ──────────────────────────────────────────────────────────────────
  readonly users = signal(['Ada', 'Grace', 'Linus', 'Margaret']);

  // `selected` is writable AND auto-resets to users()[0] whenever
  // the users list changes. If you just used computed() you couldn't
  // .set() it. If you just used signal() it wouldn't reset.
  readonly selected = linkedSignal(() => this.users()[0]);

  pickAnother() {
    const all = this.users();
    const current = this.selected();
    const next = all[(all.indexOf(current) + 1) % all.length];
    this.selected.set(next);
  }

  shuffleUsers() {
    // Changing the source list — note that `selected` gets recomputed
    // back to users()[0] unless we actively defend it.
    this.users.update((arr) => [...arr].reverse());
  }

  // ──────────────────────────────────────────────────────────────────
  // resource() — reactive async data. The loader re-runs whenever
  // its inputs (the `params` signal reads) change, cancelling the
  // previous run via an AbortSignal.
  //
  // This demo uses a fake async (no HTTP) so it works offline.
  // The v20 page has a real HTTP version using httpResource().
  // ──────────────────────────────────────────────────────────────────
  readonly query = signal('angular');

  readonly search = resource({
    // `params` is the reactive bit. The loader re-runs when it changes.
    params: () => ({ q: this.query() }),
    loader: async ({ params, abortSignal }) => {
      // Simulated network delay
      await new Promise((resolve, reject) => {
        const t = setTimeout(resolve, 500);
        abortSignal.addEventListener('abort', () => {
          clearTimeout(t);
          reject(new DOMException('aborted', 'AbortError'));
        });
      });
      // Fake results
      return [
        `${params.q} — signals`,
        `${params.q} — control flow`,
        `${params.q} — zoneless`,
        `${params.q} — resource()`,
      ];
    },
  });

  setQuery(value: string) {
    this.query.set(value);
  }
}
