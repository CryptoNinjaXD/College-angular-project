import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-100">
      <!-- Sidebar -->
      <aside class="fixed inset-y-0 left-0 w-64 bg-[#1e293b] text-white flex flex-col z-50">
        <div class="p-6 border-b border-gray-700">
          <h1 class="text-xl font-bold text-white">Skill Orbit</h1>
          <p class="text-sm text-gray-400 mt-1">Admin Panel</p>
        </div>

        <nav class="flex-1 p-4 space-y-2">
          <a
            routerLink="/admin"
            routerLinkActive="bg-[var(--primary)] text-white"
            [routerLinkActiveOptions]="{ exact: true }"
            class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            <span>Dashboard</span>
          </a>

          <a
            routerLink="/admin/users"
            routerLinkActive="bg-[var(--primary)] text-white"
            class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            <span>Users</span>
          </a>

          <a
            routerLink="/admin/jobs"
            routerLinkActive="bg-[var(--primary)] text-white"
            class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            <span>Jobs</span>
          </a>
        </nav>

        <div class="p-4 border-t border-gray-700">
          <button
            (click)="handleLogout()"
            class="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 hover:text-white transition-colors w-full"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <div class="ml-64">
        <!-- Header -->
        <header class="sticky top-0 z-40 bg-white border-b border-gray-200 px-8 py-4">
          <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-800">{{ pageTitle }}</h2>
            <div class="flex items-center space-x-3">
              <span class="text-sm text-gray-600">{{ auth.user()?.name }}</span>
              <div class="w-8 h-8 rounded-full bg-[var(--primary)] flex items-center justify-center">
                <span class="text-white text-sm font-medium">
                  {{ auth.user()?.name?.charAt(0)?.toUpperCase() }}
                </span>
              </div>
            </div>
          </div>
        </header>

        <!-- Page Content -->
        <main class="p-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AdminLayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}

  get pageTitle(): string {
    const url = this.router.url;
    if (url === '/admin' || url === '/admin/') return 'Dashboard';
    if (url.includes('/admin/users')) return 'User Management';
    if (url.includes('/admin/jobs')) return 'Job Management';
    return 'Admin';
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
