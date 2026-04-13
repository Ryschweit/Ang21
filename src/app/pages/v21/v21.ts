import { Component, input, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import {
  form,
  FormField,
  email,
  minLength,
  required,
  submit,
} from '@angular/forms/signals';

/**
 * Angular 21 — November 2025
 * ==========================
 *
 *   1. Signal Forms                                    [experimental 21.0]
 *      — a completely new forms story, built on signals from day one.
 *        Schema-based validation, first-class async/HTTP validators,
 *        type-safe field access, and no FormBuilder / AbstractControl
 *        ceremony. Lives in its own subpath: @angular/forms/signals.
 *
 *   2. Zoneless is the DEFAULT for new apps           [default]
 *      — `ng new` ships without `zone.js` in dependencies. See
 *        package.json: nothing about zones. Our app.config.ts doesn't
 *        provide anything for change detection.
 *
 *   3. Vitest is the DEFAULT test runner              [default]
 *      — Karma + Jasmine is out. `ng test` now runs Vitest under the
 *        `@angular/build:unit-test` builder. Check angular.json:
 *          "test": { "builder": "@angular/build:unit-test" }
 *        And package.json devDependencies has vitest ^4, jsdom ^28 —
 *        no karma packages at all.
 *
 *   4. Selectorless components                         [experimental]
 *      — a new syntax where you can use a component class directly in
 *        a template without declaring it in `imports: [...]` and
 *        without having a selector. Still experimental; covered as
 *        notes below, not as a running demo.
 *
 *   5. New signal-based input()/output()/model() are the default
 *      — `@Input()` and `@Output()` still work but the CLI and docs
 *        now emit the signal versions everywhere.
 *
 * We demo #1 and #5 live, with notes on the rest.
 */

interface SignupModel {
  name: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-v21',
  templateUrl: './v21.html',
  imports: [FormField, JsonPipe],
})
export class V21Page {
  // ──────────────────────────────────────────────────────────────────
  // SIGNAL FORMS
  // ──────────────────────────────────────────────────────────────────
  //
  // A Signal Form is literally a FieldTree wrapped around a
  // WritableSignal model. The model is the source of truth — mutate
  // the form and the signal updates; update the signal and the form
  // reflects it. No FormBuilder, no FormGroup, no get('email').value.
  readonly model = signal<SignupModel>({
    name: '',
    email: '',
    password: '',
  });

  // The schema function receives a "path proxy" over the model shape
  // and you attach validators to its properties. Validators are plain
  // functions imported from @angular/forms/signals.
  readonly signup = form(this.model, (f) => {
    required(f.name);
    minLength(f.name, 2);

    required(f.email);
    email(f.email);

    required(f.password);
    minLength(f.password, 8);
  });

  readonly submittedAt = signal<string | null>(null);
  readonly submitError = signal<string | null>(null);

  async onSubmit() {
    this.submitError.set(null);

    // `submit()` marks the form as submitted, runs validation, and if
    // valid invokes the action callback. Returns a Promise<boolean>
    // that resolves true on success, false if validation failed.
    const ok = await submit(this.signup, async () => {
      // In a real app you'd POST this.model() to a backend here.
      // Fake 400ms delay to show the button-disabled state:
      await new Promise((r) => setTimeout(r, 400));
    });

    if (ok) {
      this.submittedAt.set(new Date().toLocaleTimeString());
    } else {
      this.submitError.set(
        'Please fix the validation errors above and try again.',
      );
    }
  }

  // ──────────────────────────────────────────────────────────────────
  // Signal-based input() / output() / model() — shown via a tiny
  // child component right below. This is the v21-idiomatic way to
  // declare component APIs.
  // ──────────────────────────────────────────────────────────────────
}

/**
 * A tiny child component demonstrating `input()` and `input.required()`.
 *
 * ── v15 way ──
 *   @Input() label = 'click me';
 *   @Input() disabled = false;
 *   @Output() clicked = new EventEmitter<void>();
 *
 * ── v21 way (what you see here) ──
 *   Signal-based. `label` is a Signal — reading it in a template or
 *   computed auto-subscribes. `disabled` is required at the type level
 *   (parents that forget it get a compile error).
 */
@Component({
  selector: 'app-fancy-button',
  template: `
    <button [disabled]="disabled()" (click)="clicked()">
      {{ label() }}
    </button>
  `,
})
export class FancyButton {
  // Required input — parents MUST pass it. Compile error if they don't.
  readonly label = input.required<string>();
  // Optional input with default.
  readonly disabled = input(false);

  clicked() {
    console.log('clicked', this.label());
  }
}
