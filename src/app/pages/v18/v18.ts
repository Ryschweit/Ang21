import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Angular 18 — May 2024
 * =====================
 *
 *   1. Zoneless change detection                      [experimental]
 *   2. Material 3 stable                              [not shown — no Material]
 *   3. Signal-based forms                             [preview → stabilized later]
 *   4. Fallback content for <ng-content>              [stable]
 *   5. Route `redirectTo` as a function               [stable]
 *   6. Event replay in SSR                            [opt-in]
 *   7. Hydration support for i18n blocks              [stable]
 *
 * We demo #1 (note), #4 (child component below), and #5
 * (look at the `path: '**'` entry in app.routes.ts).
 */

/**
 * Child used to show <ng-content> fallback content.
 * Defined inline in the same file to keep the demo readable.
 */
@Component({
  selector: 'app-v18-card',
  template: `
    <div class="demo-output">
      <strong>{{ title }}</strong>
      <div>
        <!--
          ── v15 way ──
            <ng-content></ng-content>
            If the parent projected nothing, you saw nothing. To show a
            default you had to check if content was projected (ugly) or
            provide an *ngIf-wrapped fallback next to the ng-content and
            toggle it from the parent.

          ── v18 way ──
            <ng-content> now accepts FALLBACK children that render when
            nothing is projected into that slot.
        -->
        <ng-content>
          <em class="muted">(nothing was projected into this card — this is the v18 fallback)</em>
        </ng-content>
      </div>
    </div>
  `,
})
export class V18Card {
  // Old-style @Input still works and is the smallest possible demo here.
  // The v21 page uses the new signal-based input() instead.
  title = 'Card';
  // Required prop pattern shown below
}

@Component({
  selector: 'app-v18',
  templateUrl: './v18.html',
  imports: [V18Card, RouterLink],
})
export class V18Page {
  readonly fillCard = signal(false);
}
