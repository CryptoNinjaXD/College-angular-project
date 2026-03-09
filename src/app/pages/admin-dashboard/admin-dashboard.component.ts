import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (loading) {
      <div class="flex items-center justify-center h-64">
        <div class="text-gray-500 text-lg">Loading dashboard...</div>
      </div>
    } @else {
      <!-- Stat Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <!-- Total Users -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 mb-1">Total Users</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats?.stats?.totalUsers || 0 }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
          </div>
        </div>

        <!-- Total Jobs -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 mb-1">Total Jobs</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats?.stats?.totalJobs || 0 }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
          </div>
        </div>

        <!-- Applications -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 mb-1">Applications</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats?.stats?.totalApplications || 0 }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
          </div>
        </div>

        <!-- Verified Employers -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-500 mb-1">Verified Employers</p>
              <p class="text-3xl font-bold text-gray-800">{{ stats?.stats?.verifiedEmployers || 0 }}</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Recent Users -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200">
          <div class="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-800">Recent Users</h3>
            <a routerLink="/admin/users" class="text-sm hover:underline" style="color: var(--primary)">View all</a>
          </div>
          <div class="p-6">
            @if (stats?.recentUsers?.length) {
              <div class="space-y-4">
                @for (user of stats.recentUsers; track user.id) {
                  <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-3">
                      <div class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span class="text-gray-600 font-medium">{{ user.name?.charAt(0)?.toUpperCase() }}</span>
                      </div>
                      <div>
                        <p class="text-sm font-medium text-gray-800">{{ user.name }}</p>
                        <p class="text-xs text-gray-500">{{ user.email }}</p>
                      </div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <span class="px-2 py-1 text-xs rounded-full font-medium"
                        [class]="user.userType === 'employee' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'">
                        {{ user.userType === 'employee' ? 'Employee' : 'Employer' }}
                      </span>
                      @if (user.userType === 'employer') {
                        <span class="px-2 py-1 text-xs rounded-full font-medium"
                          [class]="user.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                          {{ user.verified ? 'Verified' : 'Unverified' }}
                        </span>
                      }
                    </div>
                  </div>
                }
              </div>
            } @else {
              <p class="text-sm text-gray-500 text-center py-4">No recent users</p>
            }
          </div>
        </div>

        <!-- Recent Jobs -->
        <div class="bg-white rounded-xl shadow-sm border border-gray-200">
          <div class="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 class="text-lg font-semibold text-gray-800">Recent Jobs</h3>
            <a routerLink="/admin/jobs" class="text-sm hover:underline" style="color: var(--primary)">View all</a>
          </div>
          <div class="p-6">
            @if (stats?.recentJobs?.length) {
              <div class="space-y-4">
                @for (job of stats.recentJobs; track job._id || job.id) {
                  <div class="flex items-center justify-between">
                    <div>
                      <p class="text-sm font-medium text-gray-800">{{ job.title }}</p>
                      <p class="text-xs text-gray-500">{{ formatBudget(job.budget) }}</p>
                    </div>
                    <span class="px-2 py-1 text-xs rounded-full font-medium"
                      [class]="job.status === 'active' ? 'bg-green-100 text-green-700' : job.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'">
                      {{ job.status }}
                    </span>
                  </div>
                }
              </div>
            } @else {
              <p class="text-sm text-gray-500 text-center py-4">No recent jobs</p>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class AdminDashboardComponent implements OnInit {
  stats: any = null;
  loading = true;

  constructor(private api: ApiService, private auth: AuthService, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    await this.loadStats();
  }

  async loadStats() {
    this.loading = true;
    try {
      const user = this.auth.user();
      if (user) {
        this.stats = await this.api.getAdminStats(user.id);
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    }
    this.loading = false;
    this.cdr.markForCheck();
  }

  formatBudget(budget: number): string {
    if (!budget) return '-';
    return '\u20B9' + budget.toLocaleString('en-IN');
  }
}
