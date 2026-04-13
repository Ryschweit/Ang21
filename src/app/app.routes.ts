import { Routes } from '@angular/router';

/**
 * ── v15 way ──
 *   const routes: Routes = [
 *     { path: '', component: HomeComponent },
 *     { path: 'v16', loadChildren: () => import('./v16/v16.module').then(m => m.V16Module) }
 *   ];
 *   ...all routes lived inside NgModules, and lazy loading required a *module*.
 *
 * ── v17+ way (what you see here) ──
 *   Lazy load a *component* with `loadComponent`. No NgModules anywhere.
 *
 * ── v18+ feature shown below ──
 *   A function-based redirect. Before v18, `redirectTo` had to be a string.
 *   As of v18 you can pass a function that returns a UrlTree / string /
 *   RedirectCommand based on the current URL, params, queryParams, etc.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
    title: 'Angular 16 → 21 Tour',
  },
  {
    path: 'v16',
    loadComponent: () => import('./pages/v16/v16').then((m) => m.V16Page),
    title: 'v16 · Signals, DestroyRef, Router inputs',
  },
  {
    path: 'v17',
    loadComponent: () => import('./pages/v17/v17').then((m) => m.V17Page),
    title: 'v17 · New control flow, @defer, esbuild',
  },
  {
    path: 'v18',
    loadComponent: () => import('./pages/v18/v18').then((m) => m.V18Page),
    title: 'v18 · Zoneless preview, ng-content fallback',
  },
  {
    path: 'v19',
    loadComponent: () => import('./pages/v19/v19').then((m) => m.V19Page),
    title: 'v19 · @let, linkedSignal, resource()',
  },
  {
    path: 'v20',
    loadComponent: () => import('./pages/v20/v20').then((m) => m.V20Page),
    title: 'v20 · httpResource, zoneless stable, style guide',
  },
  {
    path: 'v21',
    loadComponent: () => import('./pages/v21/v21').then((m) => m.V21Page),
    title: 'v21 · Signal forms, Vitest, zoneless default',
  },
  // v18+ function-based redirect. Any unknown path lands back on Home.
  {
    path: '**',
    redirectTo: () => '',
  },
];
