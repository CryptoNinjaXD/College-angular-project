import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [FormsModule],
  template: `
    <!-- Filters -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
          <input
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearchChange()"
            type="text"
            placeholder="Search users by name or email..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <select
            [(ngModel)]="userTypeFilter"
            (ngModelChange)="loadUsers()"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="all">All Types</option>
            <option value="employee">Employees</option>
            <option value="employer">Employers</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      @if (loading) {
        <div class="flex items-center justify-center h-64">
          <div class="text-gray-500">Loading users...</div>
        </div>
      } @else {
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Joined</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              @for (user of users; track user.id || user._id) {
                <tr class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center space-x-3">
                      <div class="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                        <span class="text-gray-600 font-medium">{{ user.name?.charAt(0)?.toUpperCase() }}</span>
                      </div>
                      <div>
                        <p class="text-sm font-medium text-gray-900">{{ user.name }}</p>
                        <p class="text-sm text-gray-500">{{ user.email }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs rounded-full font-medium"
                      [class]="user.userType === 'employee' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'">
                      {{ user.userType === 'employee' ? 'Employee' : 'Employer' }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <p class="text-sm text-gray-700">
                      {{ user.userType === 'employee' ? (user.university || '-') : (user.company || '-') }}
                    </p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    @if (user.userType === 'employer') {
                      <span class="px-2 py-1 text-xs rounded-full font-medium"
                        [class]="user.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'">
                        {{ user.verified ? 'Verified' : 'Unverified' }}
                      </span>
                    } @else {
                      <span class="text-sm text-gray-400">-</span>
                    }
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <p class="text-sm text-gray-500">{{ formatDate(user.createdAt) }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center space-x-2">
                      @if (user.userType === 'employer') {
                        <button
                          (click)="toggleVerify(user)"
                          class="px-3 py-1 text-xs rounded-md font-medium transition-colors"
                          [class]="user.verified ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : 'bg-green-100 text-green-700 hover:bg-green-200'"
                        >
                          {{ user.verified ? 'Unverify' : 'Verify' }}
                        </button>
                      }
                      @if (deletingUserId === (user.id || user._id)) {
                        <button
                          (click)="confirmDelete(user)"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
                        >
                          Confirm
                        </button>
                        <button
                          (click)="deletingUserId = null"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                        >
                          Cancel
                        </button>
                      } @else {
                        <button
                          (click)="deletingUserId = user.id || user._id"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                        >
                          Delete
                        </button>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="6" class="px-6 py-12 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <div class="px-6 py-3 border-t border-gray-200 bg-gray-50">
          <p class="text-sm text-gray-500">Showing {{ users.length }} users</p>
        </div>
      }
    </div>
  `,
})
export class AdminUsersComponent implements OnInit {
  users: any[] = [];
  loading = true;
  searchQuery = '';
  userTypeFilter = 'all';
  deletingUserId: string | null = null;

  private searchTimeout: any = null;

  constructor(private api: ApiService, private auth: AuthService, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    await this.loadUsers();
  }

  onSearchChange() {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.loadUsers();
    }, 300);
  }

  async loadUsers() {
    this.loading = true;
    try {
      const user = this.auth.user();
      if (user) {
        this.users = await this.api.getAdminUsers(user.id, {
          search: this.searchQuery,
          userType: this.userTypeFilter,
        });
      }
    } catch (err) {
      console.error('Failed to load users:', err);
    }
    this.loading = false;
    this.cdr.markForCheck();
  }

  async toggleVerify(user: any) {
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const userId = user.id || user._id;
        await this.api.updateAdminUser(adminUser.id, userId, {
          verified: !user.verified,
        });
        user.verified = !user.verified;
        this.cdr.markForCheck();
      }
    } catch (err) {
      console.error('Failed to update user:', err);
    }
  }

  async confirmDelete(user: any) {
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const userId = user.id || user._id;
        await this.api.deleteAdminUser(adminUser.id, userId);
        this.users = this.users.filter((u) => (u.id || u._id) !== userId);
      }
    } catch (err) {
      console.error('Failed to delete user:', err);
    }
    this.deletingUserId = null;
    this.cdr.markForCheck();
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
