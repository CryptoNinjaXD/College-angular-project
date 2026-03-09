import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <main class="min-h-screen flex items-center justify-center bg-[var(--background)] p-4">
      <div class="text-center">
        <h1 class="text-4xl sm:text-5xl font-bold text-[var(--foreground)] mb-4">
          Skill Orbit
        </h1>
        <p class="text-lg text-[var(--foreground)]/80 mb-8 max-w-md mx-auto">
          Connect employees with freelance opportunities. Find jobs, build your portfolio, and earn while you learn.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            routerLink="/sign-up"
            class="px-6 py-3 text-white rounded-md font-medium hover:opacity-90 transition-colors"
            style="background-color: var(--primary)"
          >
            Get Started
          </a>
          <a
            routerLink="/sign-in"
            class="px-6 py-3 border border-gray-300 text-[var(--foreground)] rounded-md font-medium hover:bg-gray-50 transition-colors"
          >
            Sign In
          </a>
        </div>

        <div class="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div class="p-6 border border-gray-200 rounded-lg bg-gray-50">
            <h3 class="font-semibold text-[var(--foreground)] mb-2">Find Jobs</h3>
            <p class="text-sm text-gray-500">
              Browse freelance opportunities tailored for employees
            </p>
          </div>
          <div class="p-6 border border-gray-200 rounded-lg bg-gray-50">
            <h3 class="font-semibold text-[var(--foreground)] mb-2">Build Portfolio</h3>
            <p class="text-sm text-gray-500">
              Showcase your work and grow your professional profile
            </p>
          </div>
          <div class="p-6 border border-gray-200 rounded-lg bg-gray-50">
            <h3 class="font-semibold text-[var(--foreground)] mb-2">Earn & Learn</h3>
            <p class="text-sm text-gray-500">
              Gain real-world experience while funding your education
            </p>
          </div>
        </div>
      </div>
    </main>
  `,
})
export class HomeComponent {}
