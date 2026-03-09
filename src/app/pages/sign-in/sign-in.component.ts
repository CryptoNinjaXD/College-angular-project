import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="bg-[var(--background)] border border-gray-200 rounded-lg shadow-lg p-8">
      <h2 class="text-2xl font-semibold text-[var(--foreground)] mb-6 text-center">
        Welcome back
      </h2>

      <form (ngSubmit)="onSubmit()" class="space-y-4">
        @if (loginError) {
          <div class="p-3 rounded-md bg-red-50 border border-red-200">
            <p class="text-sm text-red-600">{{ loginError }}</p>
          </div>
        }

        <div>
          <label for="email" class="block text-sm font-medium text-[var(--foreground)] mb-1">
            Email Address
          </label>
          <input
            [(ngModel)]="email"
            name="email"
            type="email"
            id="email"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            style="--tw-ring-color: rgba(37, 99, 235, 0.5)"
            placeholder="john&#64;example.com"
            required
          />
          @if (submitted && !email) {
            <p class="mt-1 text-sm text-red-500">Email is required</p>
          }
        </div>

        <div>
          <label for="password" class="block text-sm font-medium text-[var(--foreground)] mb-1">
            Password
          </label>
          <input
            [(ngModel)]="password"
            name="password"
            type="password"
            id="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            style="--tw-ring-color: rgba(37, 99, 235, 0.5)"
            placeholder="••••••••"
            required
          />
          @if (submitted && !password) {
            <p class="mt-1 text-sm text-red-500">Password is required</p>
          }
        </div>

        <button
          type="submit"
          [disabled]="isSubmitting"
          class="w-full py-2 px-4 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {{ isSubmitting ? 'Signing in...' : 'Sign in' }}
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-gray-500">
          Don't have an account?
          <a routerLink="/sign-up" class="hover:underline font-medium" style="color: var(--primary)">
            Sign up
          </a>
        </p>
      </div>

      <div class="mt-4 text-center space-y-1">
        <p class="text-xs text-gray-400">
          Employee demo: employee&#64;test.com / password123
        </p>
        <p class="text-xs text-gray-400">
          Employer demo: employer&#64;test.com / password123
        </p>
        <p class="text-xs text-gray-400">
          Admin: admin&#64;skillorbit.com / admin&#64;123
        </p>
      </div>
    </div>
  `,
})
export class SignInComponent {
  email = '';
  password = '';
  loginError = '';
  isSubmitting = false;
  submitted = false;

  constructor(private auth: AuthService, private router: Router, private cdr: ChangeDetectorRef) {}

  async onSubmit() {
    this.submitted = true;
    if (!this.email || !this.password) return;

    this.loginError = '';
    this.isSubmitting = true;

    const success = await this.auth.login(this.email, this.password);

    if (success) {
      const user = this.auth.user();
      this.router.navigate([user?.role === 'admin' ? '/admin' : '/dashboard']);
    } else {
      this.loginError = 'Invalid email or password';
    }

    this.isSubmitting = false;
    this.cdr.markForCheck();
  }
}
