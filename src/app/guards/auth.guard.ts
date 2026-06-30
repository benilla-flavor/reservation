import { Injectable } from '@angular/core';
import {
  CanActivate, Router, UrlTree,
  ActivatedRouteSnapshot, RouterStateSnapshot
} from '@angular/router';
import { SupabaseService } from '../services/supabase.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private supabase: SupabaseService, private router: Router) {}

  async canActivate(_route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Promise<boolean | UrlTree> {
    // Wait for session to resolve on page load
    const user = await this.supabase.getSessionUser();
    if (user) return true;
    sessionStorage.setItem('returnUrl', state.url);
    return this.router.createUrlTree(['/auth']);
  }
}

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private supabase: SupabaseService, private router: Router) {}

  async canActivate(): Promise<boolean | UrlTree> {
    // Get session user (waits for async restore)
    const user = await this.supabase.getSessionUser();

    if (!user) {
      return this.router.createUrlTree(['/auth']);
    }

    // Load fresh profile from Supabase
    await this.supabase.loadProfile(user.id);
    const profile = this.supabase.currentProfile;

    if (profile?.role === 'admin' || profile?.role === 'staff') {
      return true;
    }

    return this.router.createUrlTree(['/']);
  }
}
