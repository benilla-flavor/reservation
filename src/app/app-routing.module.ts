import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // ── Client portal (lazy) ────────────────────────────────
  {
    path: '',
    loadChildren: () => import('./client/client.module').then(m => m.ClientModule)
  },

  // ── Admin portal (lazy) ─────────────────────────────────
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule)
  },

  // ── Legacy routes → redirect to new equivalents ─────────
  { path: 'list',      redirectTo: '/admin/reservations', pathMatch: 'full' },
  { path: 'new',       redirectTo: '/booking',            pathMatch: 'full' },
  { path: 'edit/:id',  redirectTo: '/admin/reservations', pathMatch: 'full' },

  // ── Catch-all ────────────────────────────────────────────
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
