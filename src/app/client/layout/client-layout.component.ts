import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { SupabaseService } from '../../services/supabase.service';
import { User } from '@supabase/supabase-js';

@Component({
  selector: 'app-client-layout',
  templateUrl: './client-layout.component.html'
})
export class ClientLayoutComponent implements OnInit, OnDestroy {
  user: User | null = null;
  private sub: Subscription | null = null;

  constructor(public supabase: SupabaseService, private router: Router) {}

  ngOnInit() {
    this.sub = this.supabase.user$.subscribe(u => this.user = u);
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  goToAuth() {
    sessionStorage.setItem('returnUrl', this.router.url);
    this.router.navigate(['/auth']);
  }

  async signOut() {
    await this.supabase.signOut();
    this.router.navigate(['/']);
  }
}
