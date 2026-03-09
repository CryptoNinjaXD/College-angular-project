import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSignal = signal<User | null>(null);
  private loadingSignal = signal<boolean>(true);

  user = this.userSignal.asReadonly();
  isLoading = this.loadingSignal.asReadonly();
  isLoggedIn = computed(() => !!this.userSignal());

  constructor(private http: HttpClient) {
    this.loadStoredUser();
  }

  private loadStoredUser() {
    try {
      const stored = localStorage.getItem('skill-orbit-user');
      if (stored) {
        this.userSignal.set(JSON.parse(stored));
      }
    } catch {
      // ignore parse errors
    }
    this.loadingSignal.set(false);
  }

  async login(email: string, password: string): Promise<boolean> {
    this.loadingSignal.set(true);
    try {
      const data = await this.http.post<{ user: User }>('/api/auth/login', { email, password }).toPromise();
      if (data?.user) {
        this.userSignal.set(data.user);
        localStorage.setItem('skill-orbit-user', JSON.stringify(data.user));
        this.loadingSignal.set(false);
        return true;
      }
      this.loadingSignal.set(false);
      return false;
    } catch {
      this.loadingSignal.set(false);
      return false;
    }
  }

  updateUser(updates: Partial<User>) {
    const current = this.userSignal();
    if (current) {
      const updated = { ...current, ...updates };
      this.userSignal.set(updated);
      localStorage.setItem('skill-orbit-user', JSON.stringify(updated));
    }
  }

  logout() {
    this.userSignal.set(null);
    localStorage.removeItem('skill-orbit-user');
  }
}
