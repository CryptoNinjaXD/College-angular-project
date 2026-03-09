import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <div class="bg-[var(--background)] border border-gray-200 rounded-lg shadow-lg p-8">
      <h2 class="text-2xl font-semibold text-[var(--foreground)] mb-6 text-center">
        Create your account
      </h2>

      <form (ngSubmit)="onSubmit()" class="space-y-4">
        <div>
          <label for="name" class="block text-sm font-medium text-[var(--foreground)] mb-1">Full Name</label>
          <input [(ngModel)]="formData.name" name="name" type="text" id="name"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            placeholder="John Doe" required />
          @if (submitted && !formData.name) {
            <p class="mt-1 text-sm text-red-500">Name is required</p>
          }
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-[var(--foreground)] mb-1">Email Address</label>
          <input [(ngModel)]="formData.email" name="email" type="email" id="email"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            placeholder="john&#64;example.com" required />
          @if (submitted && !formData.email) {
            <p class="mt-1 text-sm text-red-500">Email is required</p>
          }
        </div>

        <div>
          <label for="userType" class="block text-sm font-medium text-[var(--foreground)] mb-1">I am a</label>
          <select [(ngModel)]="formData.userType" name="userType" id="userType"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent">
            <option value="employee">Employee looking for work</option>
            <option value="employer">Employer hiring employees</option>
          </select>
        </div>

        @if (formData.userType === 'employee') {
          <div>
            <label for="university" class="block text-sm font-medium text-[var(--foreground)] mb-1">University</label>
            <input [(ngModel)]="formData.university" name="university" type="text" id="university"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
              placeholder="University of Technology" />
            @if (submitted && formData.userType === 'employee' && !formData.university) {
              <p class="mt-1 text-sm text-red-500">University is required for employees</p>
            }
          </div>
        } @else {
          <div>
            <label for="company" class="block text-sm font-medium text-[var(--foreground)] mb-1">Company Name</label>
            <input [(ngModel)]="formData.company" name="company" type="text" id="company"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
              placeholder="Tech Startup Inc." />
            @if (submitted && formData.userType === 'employer' && !formData.company) {
              <p class="mt-1 text-sm text-red-500">Company name is required for employers</p>
            }
          </div>
        }

        <div>
          <label for="password" class="block text-sm font-medium text-[var(--foreground)] mb-1">Password</label>
          <input [(ngModel)]="formData.password" name="password" type="password" id="password"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            placeholder="••••••••" required />
          @if (submitted && formData.password.length < 8) {
            <p class="mt-1 text-sm text-red-500">Password must be at least 8 characters</p>
          }
        </div>

        <div>
          <label for="confirmPassword" class="block text-sm font-medium text-[var(--foreground)] mb-1">Confirm Password</label>
          <input [(ngModel)]="formData.confirmPassword" name="confirmPassword" type="password" id="confirmPassword"
            class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
            placeholder="••••••••" required />
          @if (submitted && formData.password !== formData.confirmPassword) {
            <p class="mt-1 text-sm text-red-500">Passwords don't match</p>
          }
        </div>

        <button type="submit" [disabled]="isLoading"
          class="w-full py-2 px-4 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          style="background-color: var(--primary)">
          {{ isLoading ? 'Creating account...' : 'Sign up' }}
        </button>
      </form>

      <div class="mt-6 text-center">
        <p class="text-sm text-gray-500">
          Already have an account?
          <a routerLink="/sign-in" class="hover:underline font-medium" style="color: var(--primary)">Sign in</a>
        </p>
      </div>
    </div>
  `,
})
export class SignUpComponent {
  formData = {
    name: '',
    email: '',
    userType: 'employee' as 'employee' | 'employer',
    university: '',
    company: '',
    password: '',
    confirmPassword: '',
  };
  isLoading = false;
  submitted = false;
  signupError = '';

  constructor(private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  async onSubmit() {
    this.submitted = true;

    if (!this.formData.name || !this.formData.email || this.formData.password.length < 8) return;
    if (this.formData.password !== this.formData.confirmPassword) return;
    if (this.formData.userType === 'employee' && !this.formData.university) return;
    if (this.formData.userType === 'employer' && !this.formData.company) return;

    this.isLoading = true;

    try {
      await this.api.signup(this.formData);
      this.router.navigate(['/sign-in'], { queryParams: { registered: 'true' } });
    } catch (error: any) {
      this.signupError = error?.error?.error || 'Failed to create account';
      alert(this.signupError);
    } finally {
      this.isLoading = false;
      this.cdr.markForCheck();
    }
  }
}
