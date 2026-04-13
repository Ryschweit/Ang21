import {
  Component,
  afterNextRender,
  signal,
  computed,
} from '@angular/core';

/**
 * Angular 17 — November 2023
 * ==========================
 *
 * v17 is the release that made Angular look different. It:
 *
 *   1. Shipped built-in control flow (@if / @for / @switch) as a
 *      first-class template feature — no NgIf / NgFor directives.
 *   2. Shipped deferrable views (@defer { ... }) with a rich set of
 *      triggers (idle, viewport, interaction, hover, timer, immediate,
 *      plus when-condition).
 *   3. Promoted the esbuild-based `@angular-devkit/build-angular:application`
 *      builder to the default — dev rebuilds got dramatically faster.
 *   4. Made signals stable.
 *   5. Reshaped `ng new` to emit the flat app.config.ts / main.ts layout
 *      you see in this project.
 *   6. Added afterRender() / afterNextRender() for "after the DOM is
 *      actually painted" logic (replaces manual setTimeout-0 hacks).
 *   7. New angular.dev docs + new logo — cosmetic but worth knowing.
 *
 * We demo #1, #2, and #6 below.
 */
@Component({
  selector: 'app-v17',
  templateUrl: './v17.html',
})
export class V17Page {
  // ──────────────────────────────────────────────────────────────────
  // Built-in control flow demo state
  // ──────────────────────────────────────────────────────────────────
  readonly status = signal<'loading' | 'ready' | 'error'>('loading');
  readonly items = signal([
    { id: 1, name: 'Signals' },
    { id: 2, name: 'Control flow' },
    { id: 3, name: 'Deferrable views' },
    { id: 4, name: 'esbuild dev server' },
  ]);
  readonly itemCount = computed(() => this.items().length);

  cycleStatus() {
    const next: Record<string, 'loading' | 'ready' | 'error'> = {
      loading: 'ready',
      ready: 'error',
      error: 'loading',
    };
    this.status.update((s) => next[s]);
  }

  addItem() {
    this.items.update((arr) => [
      ...arr,
      { id: Date.now(), name: 'Item #' + (arr.length + 1) },
    ]);
  }

  removeLast() {
    this.items.update((arr) => arr.slice(0, -1));
  }

  // ──────────────────────────────────────────────────────────────────
  // Deferrable views state — we flip this to trigger @defer(when ...)
  // ──────────────────────────────────────────────────────────────────
  readonly showHeavy = signal(false);

  // ──────────────────────────────────────────────────────────────────
  // afterNextRender — runs once, after the browser has painted the
  // initial view. Safe place to touch the real DOM, start animations,
  // integrate non-Angular libraries, etc.
  //
  // ── v15 way ──
  //   ngAfterViewInit() { setTimeout(() => { /* real DOM here */ }, 0); }
  //   Had the wrong timing half the time and ran during SSR.
  // ── v17 way ──
  //   afterNextRender(() => { ... });
  //   Skipped entirely on the server, runs exactly after a browser paint.
  // ──────────────────────────────────────────────────────────────────
  readonly mountedAt = signal<string>('(waiting for first paint...)');

  constructor() {
    afterNextRender(() => {
      this.mountedAt.set(new Date().toLocaleTimeString());
    });
  }
}
