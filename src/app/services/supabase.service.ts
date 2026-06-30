import { Injectable } from '@angular/core';
import { createClient, SupabaseClient, User, Session, AuthError } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Profile {
  id: string;
  role: 'client' | 'admin' | 'staff';
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {

  private supabase: SupabaseClient;

  private _user$ = new BehaviorSubject<User | null>(null);
  private _profile$ = new BehaviorSubject<Profile | null>(null);

  readonly user$: Observable<User | null> = this._user$.asObservable();
  readonly profile$: Observable<Profile | null> = this._profile$.asObservable();

  constructor() {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey);

    // Restore session on load
    this.supabase.auth.getSession().then(({ data }) => {
      this._user$.next(data.session?.user ?? null);
      if (data.session?.user) this.loadProfile(data.session.user.id);
    });

    // Listen for auth state changes
    this.supabase.auth.onAuthStateChange((_event, session) => {
      this._user$.next(session?.user ?? null);
      if (session?.user) {
        this.loadProfile(session.user.id);
      } else {
        this._profile$.next(null);
      }
    });
  }

  // ── Auth ────────────────────────────────────────────────────

  get currentUser(): User | null { return this._user$.value; }
  get currentProfile(): Profile | null { return this._profile$.value; }
  get isLoggedIn(): boolean { return !!this._user$.value; }
  get isAdmin(): boolean {
    return this._profile$.value?.role === 'admin' || this._profile$.value?.role === 'staff';
  }

  /** Reliably get the current user — waits for session restore on page load */
  async getSessionUser(): Promise<User | null> {
    // If already in memory, return immediately
    if (this._user$.value) return this._user$.value;
    // Otherwise fetch fresh from Supabase (handles page refresh)
    try {
      const { data } = await this.supabase.auth.getSession();
      const user = data.session?.user ?? null;
      if (user) {
        this._user$.next(user);
        await this.loadProfile(user.id);
      }
      return user;
    } catch (err) {
      // NavigatorLockAcquireTimeoutError — safe to ignore, treat as not logged in
      console.warn('Supabase session lock timeout — treating as unauthenticated');
      return null;
    }
  }

  async signUp(email: string, password: string, fullName: string) {
    const { data, error } = await this.supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    });
    return { data, error };
  }

  async signIn(email: string, password: string) {
    const { data, error } = await this.supabase.auth.signInWithPassword({ email, password });
    return { data, error };
  }

  async signInWithGoogle() {
    return this.supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/my-reservations` }
    });
  }

  async signOut() {
    await this.supabase.auth.signOut();
    this._user$.next(null);
    this._profile$.next(null);
  }

  // ── Profile ─────────────────────────────────────────────────

  async loadProfile(userId: string): Promise<void> {
    const { data } = await this.supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (data) this._profile$.next(data as Profile);
  }

  // ── Reservations ────────────────────────────────────────────

  /** Fetch reservations for the currently logged-in user */
  async getMyReservations() {
    const user = this._user$.value;
    if (!user) return { data: [], error: null };
    const { data, error } = await this.supabase
      .from('reservations')
      .select('*, rooms(room_number, room_types(name))')
      .eq('guest_id', user.id)
      .order('check_in_date', { ascending: false });
    return { data: data ?? [], error };
  }

  /** Fetch ALL reservations (admin only) */
  async getAllReservations() {
    const { data, error } = await this.supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false });
    return { data: data ?? [], error };
  }

  /** Create a new reservation */
  async createReservation(payload: {
    room_id: string;
    check_in_date: string;
    check_out_date: string;
    adult_count: number;
    child_count: number;
    total_price: number;
    guest_name: string;
    guest_email: string;
    guest_phone?: string;
    notes?: string;
  }) {
    const user = this._user$.value;
    const { data, error } = await this.supabase
      .from('reservations')
      .insert({ ...payload, guest_id: user?.id ?? null })
      .select()
      .single();
    return { data, error };
  }

  /** Update dates/guests on a pending reservation (client) */
  async updateReservation(id: string, updates: {
    check_in_date?: string;
    check_out_date?: string;
    adult_count?: number;
    child_count?: number;
    notes?: string;
  }) {
    const { data, error } = await this.supabase
      .from('reservations')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    return { data, error };
  }

  /** Cancel a reservation (sets status = cancelled) */
  async cancelReservation(id: string) {
    return this.supabase
      .from('reservations')
      .update({ status: 'cancelled' })
      .eq('id', id);
  }

  /** Admin: update reservation status */
  async updateReservationStatus(id: string, status: string) {
    return this.supabase
      .from('reservations')
      .update({ status })
      .eq('id', id);
  }

  /** Admin: delete reservation permanently */
  async deleteReservation(id: string) {
    return this.supabase.from('reservations').delete().eq('id', id);
  }

  // ── Room Types ──────────────────────────────────────────────

  async getRoomTypes() {
    const { data, error } = await this.supabase
      .from('room_types')
      .select('*, room_images(*), room_type_amenities(amenities(*))')
      .order('base_price');
    return { data: data ?? [], error };
  }

  async getRoomType(id: string) {
    const { data, error } = await this.supabase
      .from('room_types')
      .select('*, room_images(*), room_type_amenities(amenities(*))')
      .eq('id', id)
      .single();
    return { data, error };
  }

  // ── Rooms ───────────────────────────────────────────────────

  async getRooms() {
    const { data, error } = await this.supabase
      .from('rooms')
      .select('*, room_types(name, base_price)')
      .order('room_number');
    return { data: data ?? [], error };
  }

  // ── Amenities ───────────────────────────────────────────────

  async getAmenities() {
    const { data, error } = await this.supabase
      .from('amenities')
      .select('*')
      .order('category');
    return { data: data ?? [], error };
  }

  // ── Seasonal Pricing ────────────────────────────────────────

  async getSeasonalPricing() {
    const { data, error } = await this.supabase
      .from('seasonal_pricing')
      .select('*')
      .order('start_date');
    return { data: data ?? [], error };
  }

  // ── Dashboard KPIs (admin) ──────────────────────────────────

  async getDashboardStats() {
    const [reservations, rooms] = await Promise.all([
      this.supabase.from('reservations').select('status, total_price'),
      this.supabase.from('rooms').select('status')
    ]);

    const allRes = reservations.data ?? [];
    const allRooms = rooms.data ?? [];

    return {
      totalBookings:  allRes.length,
      totalRevenue:   allRes.filter(r => r.status !== 'cancelled').reduce((s, r) => s + (r.total_price || 0), 0),
      pendingCount:   allRes.filter(r => r.status === 'pending').length,
      confirmedCount: allRes.filter(r => r.status === 'confirmed').length,
      occupiedRooms:  allRooms.filter(r => r.status === 'occupied').length,
      availableRooms: allRooms.filter(r => r.status === 'available').length
    };
  }
}
