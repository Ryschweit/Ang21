# Angular 16 → 21 Version Tour

A working Angular 21 project that walks you through every major change
between Angular 15 (which you know) and Angular 21 (the current version).

One route per major version. Each page is a **real running demo** of that
version's headline features, sitting next to **side-by-side code
comparisons** showing the v15 way and the modern way, with heavy comments
explaining *why* the new API exists — not just *what* the syntax is.

## Running it

```bash
cd ang-tour
npm start          # dev server on http://localhost:4200
npm run build      # production build
npm test           # unit tests (Vitest — new in v21!)
```

## How to walk it

Open the app and click through the sidebar in order:

| Route | Released | Headlines |
|-------|----------|-----------|
| `/`    | —        | Overview, mental model shift, what's still the same as v15 |
| `/v16` | May 2023 | Signals (preview), `DestroyRef` + `takeUntilDestroyed`, required inputs, router params as component inputs, self-closing tags |
| `/v17` | Nov 2023 | Built-in `@if`/`@for`/`@switch`, `@defer` blocks, esbuild dev server, the flat `app.config.ts` layout, `afterNextRender` |
| `/v18` | May 2024 | Zoneless change detection (experimental), `<ng-content>` fallback, function-based route redirects, Material 3 |
| `/v19` | Nov 2024 | `@let` template variables, `linkedSignal()`, `resource()`, HMR for templates & styles, standalone enforced |
| `/v20` | May 2025 | `httpResource()` stable, zoneless stable, effects inside CD, new naming style guide, `provideBrowserGlobalErrorListeners` |
| `/v21` | Nov 2025 | **Signal Forms**, Vitest as default test runner, **zoneless by default**, selectorless components (experimental), `input()`/`output()`/`model()` everywhere |

Every page has at least one working interactive widget, plus `<pre>` blocks
showing the v15 equivalent side-by-side so you can see exactly what changed.

## The three mental shifts from v15

If you read nothing else, read this.

1. **NgModules are gone.** Components, directives, and pipes are
   *standalone* by default. You `imports: [...]` things right on the
   `@Component` itself and bootstrap via `bootstrapApplication()` with a
   plain providers array. This project has zero `@NgModule` declarations
   — see [`src/app/app.config.ts`](src/app/app.config.ts) and
   [`src/app/app.routes.ts`](src/app/app.routes.ts).

2. **Signals replaced RxJS for UI state.** `signal()`, `computed()`,
   `effect()`, and their friends (`linkedSignal`, `resource`,
   `httpResource`) are the new primitives for reactive component state.
   RxJS is still great for event streams, but for "this value changes
   over time and the template should re-render" you now reach for a
   signal. Template reads are fine-grained: only bindings that read a
   changed signal re-render.

3. **Zone.js is off by default.** Since v21, `ng new` doesn't install
   `zone.js` at all. Change detection is driven by signals, DOM events,
   and explicit scheduling instead of monkey-patching every async API.
   Your bundle is ~100 KB smaller, startup is faster, and the only thing
   you need to remember is: **mutating a plain class field no longer
   triggers CD.** Put mutable UI state in a signal.

## What's still the same

You don't need to re-learn the whole framework. These are all the same:

- `@Component` / `@Injectable` / `@Pipe` / `@Directive` decorators
- Dependency injection (the `inject()` function is additive, not a replacement)
- Reactive forms, template-driven forms, and every existing form API
- RxJS, the HttpClient, the router, lifecycle hooks, pipes
- TypeScript, SCSS, the CLI, the general project layout
- Your v15 code: it still runs on v21 with minimal changes. Most of the
  new stuff is additive — things you reach for when writing *new* code.

## What's in this repo

```
ang-tour/
├── src/
│   ├── app/
│   │   ├── app.config.ts      ← providers (provideRouter, provideHttpClient)
│   │   ├── app.routes.ts      ← lazy-loaded routes, one per version
│   │   ├── app.ts             ← root shell with sidebar nav
│   │   ├── app.html
│   │   ├── app.scss
│   │   └── pages/
│   │       ├── home/          ← overview & mental-model shift
│   │       ├── v16/           ← signals preview, DestroyRef, router inputs
│   │       ├── v17/           ← new control flow, @defer, afterNextRender
│   │       ├── v18/           ← zoneless preview, ng-content fallback
│   │       ├── v19/           ← @let, linkedSignal, resource()
│   │       ├── v20/           ← httpResource, effects in CD, style guide
│   │       └── v21/           ← signal forms, Vitest, selectorless notes
│   ├── styles.scss
│   └── main.ts                ← bootstrapApplication(App, appConfig)
├── angular.json               ← look at the "test" builder — it's Vitest now
├── package.json               ← note: no zone.js, yes vitest
└── README.md                  ← you are here
```

Each `pages/vNN/vNN.ts` file starts with a comment block listing every
headline feature of that version and marking which are stabilized,
preview, or behavioral changes. The body of the file is the live demo
for 2–4 of those features. The matching `.html` file adds the side-by-side
v15-vs-modern snippets and a "also in this version, not demoed here"
section for the rest.

## Important caveats

- **Signal Forms (v21) are marked `@experimental 21.0.0`** in the
  TypeScript types shipped with `@angular/forms`. The API works and the
  demo runs, but expect small changes in 21.x minors. Reactive forms are
  still fully supported and not deprecated.
- **`resource()` and streaming variants are also `@experimental`** in
  v21.2.x. `httpResource()` is stable.
- **Selectorless components** are still experimental in v21, so this
  project only discusses them in comments — they aren't wired up as a
  running demo.

## Recommended reading order

1. Open `/` (the Home page) in the browser and read the three mental shifts.
2. Read `src/app/app.config.ts` and `src/app/app.routes.ts` — these
   replace your v15 `AppModule`.
3. Walk the sidebar routes `/v16` → `/v21` in order. Each page references
   the source file at the top.
4. When a page shows something interesting, open the `.ts` file next to
   it. The inline comments are where the real explanations live.

## One-shot migration schematics you can run on a v15 codebase

When you're ready to upgrade an actual v15 project, these do most of
the mechanical work:

```bash
# Convert NgModule-based code to standalone (v15 → v16+)
ng g @angular/core:standalone

# Convert *ngIf / *ngFor / *ngSwitch to @if / @for / @switch (v17+)
ng g @angular/core:control-flow

# Convert @Input / @Output to input() / output() (v17.1+)
ng g @angular/core:signal-input-migration
ng g @angular/core:output-migration

# Convert @ViewChild / @ContentChild to viewChild() / contentChild() (v17.2+)
ng g @angular/core:signal-queries-migration
```

Run them in that order, commit between each, and you're most of the way
to a modern Angular codebase without writing any of it by hand.
