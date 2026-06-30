import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SupabaseService } from '../../services/supabase.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html'
})
export class AuthComponent {
  mode: 'login' | 'signup' = 'login';
  authForm: FormGroup;
  loading = false;
  errorMsg = '';
  successMsg = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private supabase: SupabaseService
  ) {
    this.authForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      fullName: [''],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // If already logged in, redirect
    if (this.supabase.isLoggedIn) {
      this.router.navigate(['/my-reservations']);
    }
  }

  get isSignup() { return this.mode === 'signup'; }

  toggleMode(m: 'login' | 'signup') {
    this.mode = m;
    this.errorMsg = '';
    this.successMsg = '';
    if (m === 'signup') {
      this.authForm.get('fullName')?.setValidators(Validators.required);
    } else {
      this.authForm.get('fullName')?.clearValidators();
    }
    this.authForm.get('fullName')?.updateValueAndValidity();
  }

  async onSubmit() {
    if (this.authForm.invalid) {
      this.authForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMsg = '';
    this.successMsg = '';

    const { email, password, fullName } = this.authForm.value;

    if (this.isSignup) {
      const { data, error } = await this.supabase.signUp(email, password, fullName);
      this.loading = false;
      if (error) {
        this.errorMsg = error.message;
      } else {
        // Supabase may require email confirmation
        this.successMsg = 'Account created! Check your email to confirm, then sign in.';
        this.toggleMode('login');
      }
    } else {
      const { data, error } = await this.supabase.signIn(email, password);

      if (error) {
        this.loading = false;
        this.errorMsg = error.message === 'Invalid login credentials'
          ? 'Incorrect email or password.'
          : error.message;
      } else {
        // Wait for profile to load before navigating so guards have the role
        if (data.user) {
          await this.supabase.loadProfile(data.user.id);
        }
        this.loading = false;

        // If admin, go straight to admin portal
        if (this.supabase.isAdmin) {
          this.router.navigate(['/admin']);
          return;
        }

        // Otherwise go to returnUrl or My Reservations
        const returnUrl = sessionStorage.getItem('returnUrl') || '/my-reservations';
        sessionStorage.removeItem('returnUrl');
        this.router.navigate([returnUrl]);
      }
    }
  }

  goHome() { this.router.navigate(['/']); }
}
