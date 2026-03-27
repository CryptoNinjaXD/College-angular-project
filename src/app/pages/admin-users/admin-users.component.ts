import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    /* ── HEADER ── */
    .page-header { margin-bottom: 1.75rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── FILTERS ── */
    .filters {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.1rem 1.5rem;
      display: flex; gap: 1rem; margin-bottom: 1.25rem; flex-wrap: wrap;
    }
    .filter-field { flex: 1; min-width: 180px; }
    input, select {
      width: 100%; padding: 0.6rem 0.85rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      outline: none; box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input:focus, select:focus {
      border-color: #e85d2f; box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #ccc; font-weight: 300; }

    /* ── TABLE PANEL ── */
    .panel {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; overflow: hidden;
    }

    .loading {
      display: flex; align-items: center; justify-content: center;
      height: 16rem; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── TABLE ── */
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    thead tr { background: #fafaf9; border-bottom: 1px solid #f3f1ed; }
    th {
      padding: 0.85rem 1.25rem; text-align: left;
      font-size: 0.7rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.08em;
      white-space: nowrap;
    }
    tbody tr { border-bottom: 1px solid #f7f5f0; transition: background 0.15s; }
    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: #fafaf9; }
    td { padding: 0.95rem 1.25rem; vertical-align: middle; }

    /* user cell */
    .user-cell { display: flex; align-items: center; gap: 0.75rem; }
    .avatar-sm {
      width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0;
      background: #e85d2f; display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 0.78rem; font-weight: 800; color: #fff;
    }
    .user-name { font-size: 0.85rem; font-weight: 500; color: #111; }
    .user-email { font-size: 0.75rem; color: #bbb; font-weight: 300; }
    .td-detail { font-size: 0.85rem; color: #666; font-weight: 300; }
    .td-date { font-size: 0.82rem; color: #bbb; font-weight: 300; white-space: nowrap; }
    .td-empty { font-size: 0.82rem; color: #ddd; }

    /* ── BADGES ── */
    .badge {
      display: inline-block; font-size: 0.68rem; font-weight: 600;
      padding: 0.22rem 0.6rem; border-radius: 100px; white-space: nowrap;
    }
    .badge-employee   { background: #dbeafe; color: #1e40af; }
    .badge-employer   { background: #f3e8ff; color: #6b21a8; }
    .badge-verified   { background: #dcfce7; color: #166534; }
    .badge-unverified { background: #fef9c3; color: #854d0e; }

    /* ── ACTION BUTTONS ── */
    .actions-cell { display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap; }

    .btn-verify {
      font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: opacity 0.2s;
    }
    .btn-verify.do-verify   { background: #dcfce7; color: #166534; }
    .btn-verify.do-unverify { background: #fef9c3; color: #854d0e; }
    .btn-verify:hover { opacity: 0.75; }

    .btn-delete {
      font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      background: #fee2e2; color: #991b1b;
      font-family: 'DM Sans', sans-serif; transition: opacity 0.2s;
    }
    .btn-delete:hover { opacity: 0.75; }

    .btn-confirm {
      font-size: 0.75rem; font-weight: 700; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      background: #e85d2f; color: #fff;
      font-family: 'Syne', sans-serif; transition: opacity 0.2s;
    }
    .btn-confirm:hover { opacity: 0.85; }

    .btn-cancel-sm {
      font-size: 0.75rem; font-weight: 500; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: 1.5px solid #e5e2db;
      background: transparent; color: #888; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: border-color 0.2s;
    }
    .btn-cancel-sm:hover { border-color: #111; color: #111; }

    /* ── FOOTER ── */
    .table-footer {
      padding: 0.85rem 1.5rem; border-top: 1px solid #f3f1ed;
      background: #fafaf9;
      font-size: 0.78rem; color: #bbb; font-weight: 300;
    }

    /* ── EMPTY ── */
    .empty-row td {
      text-align: center; padding: 4rem 1rem;
      color: #ccc; font-size: 0.88rem; font-weight: 300;
    }

    @media (max-width: 640px) { .filters { flex-direction: column; } }
  `],
  template: `
    <!-- Header -->
    <div class="page-header">
      <h1>Users</h1>
      <p>Manage all registered students and employers</p>
    </div>

    <!-- Filters -->
    <div class="filters">
      <div class="filter-field">
        <input [(ngModel)]="searchQuery" (ngModelChange)="onSearchChange()"
          type="text" placeholder="Search by name or email..." />
      </div>
      <div class="filter-field" style="flex:0;min-width:160px">
        <select [(ngModel)]="userTypeFilter" (ngModelChange)="loadUsers()">
          <option value="all">All Types</option>
          <option value="employee">Students</option>
          <option value="employer">Employers</option>
        </select>
      </div>
    </div>

    <!-- Table -->
    <div class="panel">
      @if (loading) {
        <div class="loading">Loading users...</div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Type</th>
                <th>Details</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (user of users; track user.id || user._id) {
                <tr>
                  <!-- User -->
                  <td>
                    <div class="user-cell">
                      <div class="avatar-sm">{{ user.name?.charAt(0)?.toUpperCase() }}</div>
                      <div>
                        <div class="user-name">{{ user.name }}</div>
                        <div class="user-email">{{ user.email }}</div>
                      </div>
                    </div>
                  </td>

                  <!-- Type -->
                  <td>
                    <span class="badge" [class]="user.userType === 'employee' ? 'badge-employee' : 'badge-employer'">
                      {{ user.userType === 'employee' ? 'Student' : 'Employer' }}
                    </span>
                  </td>

                  <!-- Details -->
                  <td>
                    <span class="td-detail">
                      {{ user.userType === 'employee' ? (user.university || '—') : (user.company || '—') }}
                    </span>
                  </td>

                  <!-- Status -->
                  <td>
                    @if (user.userType === 'employer') {
                      <span class="badge" [class]="user.verified ? 'badge-verified' : 'badge-unverified'">
                        {{ user.verified ? 'Verified' : 'Unverified' }}
                      </span>
                    } @else {
                      <span class="td-empty">—</span>
                    }
                  </td>

                  <!-- Joined -->
                  <td><span class="td-date">{{ formatDate(user.createdAt) }}</span></td>

                  <!-- Actions -->
                  <td>
                    <div class="actions-cell">
                      @if (user.userType === 'employer') {
                        <button class="btn-verify" (click)="toggleVerify(user)"
                          [class]="user.verified ? 'do-unverify' : 'do-verify'">
                          {{ user.verified ? 'Unverify' : 'Verify' }}
                        </button>
                      }
                      @if (deletingUserId === (user.id || user._id)) {
                        <button class="btn-confirm" (click)="confirmDelete(user)">Confirm</button>
                        <button class="btn-cancel-sm" (click)="deletingUserId = null">Cancel</button>
                      } @else {
                        <button class="btn-delete" (click)="deletingUserId = user.id || user._id">Delete</button>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr class="empty-row"><td colspan="6">No users found</td></tr>
              }
            </tbody>
          </table>
        </div>
        <div class="table-footer">Showing {{ users.length }} user{{ users.length === 1 ? '' : 's' }}</div>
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

  async ngOnInit() { await this.loadUsers(); }

  onSearchChange() {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => this.loadUsers(), 300);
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
        await this.api.updateAdminUser(adminUser.id, user.id || user._id, { verified: !user.verified });
        user.verified = !user.verified;
        this.cdr.markForCheck();
      }
    } catch (err) { console.error('Failed to update user:', err); }
  }

  async confirmDelete(user: any) {
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const userId = user.id || user._id;
        await this.api.deleteAdminUser(adminUser.id, userId);
        this.users = this.users.filter(u => (u.id || u._id) !== userId);
      }
    } catch (err) { console.error('Failed to delete user:', err); }
    this.deletingUserId = null;
    this.cdr.markForCheck();
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}