import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <div class="min-h-screen bg-[var(--background)]">
      <!-- Navigation -->
      <nav class="border-b border-gray-200 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center space-x-8">
              <a routerLink="/dashboard" class="text-xl font-bold" style="color: var(--primary)">
                Skill Orbit
              </a>

              <div class="hidden md:flex space-x-6">
                @if (auth.user()?.userType === 'employee') {
                  <a routerLink="/jobs" class="text-gray-600 hover:text-[var(--foreground)] transition-colors">
                    Browse Jobs
                  </a>
                  <a routerLink="/my-applications" class="text-gray-600 hover:text-[var(--foreground)] transition-colors">
                    My Applications
                  </a>
                } @else {
                  <a routerLink="/post-job" class="text-gray-600 hover:text-[var(--foreground)] transition-colors">
                    Post Job
                  </a>
                  <a routerLink="/my-jobs" class="text-gray-600 hover:text-[var(--foreground)] transition-colors">
                    My Jobs
                  </a>
                }
              </div>
            </div>

            <div class="flex items-center space-x-4">
              <a routerLink="/profile" class="flex items-center space-x-3 hover:opacity-80 transition-opacity">
                <div class="text-right">
                  <p class="text-sm font-medium text-[var(--foreground)]">{{ auth.user()?.name }}</p>
                  <p class="text-xs text-gray-500">{{ auth.user()?.userType === 'employee' ? 'Employee' : 'Employer' }}</p>
                </div>
                <div class="w-10 h-10 rounded-full flex items-center justify-center" style="background-color: var(--primary-light)">
                  <span style="color: var(--primary)" class="font-medium">
                    {{ auth.user()?.name?.charAt(0)?.toUpperCase() }}
                  </span>
                </div>
              </a>
              <button
                (click)="handleLogout()"
                class="text-sm text-gray-600 hover:text-[var(--foreground)] transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <router-outlet />
      </main>
    </div>
  `,
})
export class MainLayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
