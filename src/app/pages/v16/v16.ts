import {
  Component,
  DestroyRef,
  Input,
  inject,
  signal,
  computed,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

/**
 * Angular 16 — May 2023
 * =====================
 *
 * v16 was the turning point. It didn't change how most apps looked yet,
 * but it introduced the primitives that every later version builds on:
 *
 *   1. signal() / computed() / effect()        [developer preview]
 *   2. DestroyRef + takeUntilDestroyed()       [stable]
 *   3. Required inputs                         [stable]
 *   4. Router data → component inputs          [stable, opt-in]
 *   5. Self-closing tags in templates          [stable]
 *   6. Non-destructive hydration (SSR)         [stable, not shown here]
 *   7. esbuild-based dev server                [developer preview]
 *
 * Below we demo #1, #2, #3, #4 and #5 in one component.
 */
@Component({
  selector: 'app-v16',
  templateUrl: './v16.html',
})
export class V16Page {
  // ──────────────────────────────────────────────────────────────────
  // 1. SIGNALS (preview in v16, stable in v17)
  // ──────────────────────────────────────────────────────────────────
  //
  // ── v15 way ──
  //   export class CounterComponent {
  //     count = 0;
  //     double = 0;
  //     increment() {
  //       this.count++;
  //       this.double = this.count * 2;
  //     }
  //   }
  //   Template:  {{ count }}  and  {{ double }}
  //   Change detection: Zone.js noticed the click, then dirty-checked
  //   every binding in the entire component tree.
  //
  // ── v16+ way ──
  //   A `signal` is a reactive container. Read it like a function
  //   (count()) and Angular knows which templates depend on it.
  //   `computed` recalculates lazily from its dependencies.
  //   Change detection only re-runs the views that actually read the
  //   signals that changed. This is what enables zoneless.
  readonly count = signal(0);
  readonly double = computed(() => this.count() * 2);

  increment() {
    // .update() is the functional way — safer than .set() for deltas
    this.count.update((n) => n + 1);
  }
  reset() {
    this.count.set(0);
  }

  // ──────────────────────────────────────────────────────────────────
  // 2. DestroyRef + takeUntilDestroyed()
  // ──────────────────────────────────────────────────────────────────
  //
  // ── v15 way ──
  //   private destroy$ = new Subject<void>();
  //   ngOnInit() {
  //     interval(1000).pipe(takeUntil(this.destroy$)).subscribe(t => this.tick = t);
  //   }
  //   ngOnDestroy() { this.destroy$.next(); this.destroy$.complete(); }
  //   (Every single component that subscribed to anything needed this
  //   five-line ritual. Forgetting it leaked subscriptions.)
  //
  // ── v16+ way ──
  //   `takeUntilDestroyed()` captures the current injection context's
  //   DestroyRef automatically when called in a constructor/field
  //   initializer. One operator, no Subject, no ngOnDestroy.
  readonly tick = signal(0);
  // Capturing DestroyRef explicitly isn't required here (takeUntilDestroyed
  // grabs it from the injection context), but it's the same token you can
  // `inject(DestroyRef)` anywhere to register cleanup callbacks manually:
  //   inject(DestroyRef).onDestroy(() => cleanup());
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((t) => this.tick.set(t));
  }

  // ──────────────────────────────────────────────────────────────────
  // 3. REQUIRED INPUTS
  // ──────────────────────────────────────────────────────────────────
  //
  // ── v15 way ──
  //   @Input() userId!: string;    // the `!` is a lie to the compiler.
  //                                // Nothing enforced the caller passed it.
  //
  // ── v16 way (decorator-style, stable) ──
  //   @Input({ required: true }) userId!: string;
  //   The template compiler now ERRORS if a consumer forgets this input.
  //
  // ── v17.1+ way (signal-style — shown on the v21 page) ──
  //   userId = input.required<string>();
  //
  // v16 ROUTER DEMO: this `id` comes from /v16/:id via
  // `withComponentInputBinding()` in app.config.ts. Because the route
  // is /v16 (no :id), it will be undefined here — that's the point.
  // Navigate manually to show the binding wiring.
  @Input() id?: string;

  // ──────────────────────────────────────────────────────────────────
  // 4. ROUTER INPUT BINDING
  // ──────────────────────────────────────────────────────────────────
  //
  // ── v15 way ──
  //   constructor(private route: ActivatedRoute) {}
  //   ngOnInit() {
  //     this.route.paramMap.subscribe(p => this.id = p.get('id'));
  //   }
  //   Every param-driven component needed a subscription.
  //
  // ── v16 way ──
  //   Opt in once in app.config.ts with `withComponentInputBinding()`
  //   (we did). Now route params, query params, and `data` become
  //   plain @Input() (or input()) on the component. No subscription.
  //   Look at the `id` field above.
}
