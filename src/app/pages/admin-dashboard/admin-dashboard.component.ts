import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .loading {
      display: flex; align-items: center; justify-content: center;
      height: 16rem; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── HEADER ── */
    .page-header { margin-bottom: 2rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── STATS GRID ── */
    .stats-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 1rem; margin-bottom: 1.75rem;
    }
    .stat-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.25rem 1.5rem;
      display: flex; justify-content: space-between; align-items: center;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
    .stat-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.4rem;
    }
    .stat-val {
      font-family: 'Syne', sans-serif; font-size: 2rem;
      font-weight: 800; color: #111; letter-spacing: -0.04em; line-height: 1;
    }
    .stat-icon {
      width: 44px; height: 44px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.3rem; flex-shrink: 0;
    }
    .icon-blue   { background: #dbeafe; }
    .icon-green  { background: #dcfce7; }
    .icon-orange { background: #fff7f4; }
    .icon-purple { background: #f3e8ff; }

    /* ── PANELS GRID ── */
    .panels-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;
    }

    /* ── PANEL ── */
    .panel {
      background: #fff; border: 1px solid #ede9e3; border-radius: 20px;
      overflow: hidden;
    }
    .panel-head {
      display: flex; justify-content: space-between; align-items: center;
      padding: 1.25rem 1.5rem; border-bottom: 1px solid #f3f1ed;
    }
    .panel-head h3 {
      font-family: 'Syne', sans-serif; font-size: 0.95rem;
      font-weight: 800; color: #111; margin: 0;
    }
    .panel-head a {
      font-size: 0.78rem; color: #e85d2f; text-decoration: none; font-weight: 500;
    }
    .panel-head a:hover { text-decoration: underline; }
    .panel-body { padding: 1.25rem 1.5rem; }

    /* ── USER ROWS ── */
    .user-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.65rem 0; border-bottom: 1px solid #f7f5f0;
    }
    .user-row:last-child { border-bottom: none; }
    .user-left { display: flex; align-items: center; gap: 0.75rem; }
    .avatar-sm {
      width: 34px; height: 34px; border-radius: 50%;
      background: #e85d2f; display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 0.78rem; font-weight: 800; color: #fff;
      flex-shrink: 0;
    }
    .user-name {
      font-size: 0.85rem; font-weight: 500; color: #111; margin-bottom: 0.1rem;
    }
    .user-email { font-size: 0.75rem; color: #bbb; font-weight: 300; }
    .user-badges { display: flex; gap: 0.35rem; flex-wrap: wrap; }

    /* ── JOB ROWS ── */
    .job-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.65rem 0; border-bottom: 1px solid #f7f5f0;
    }
    .job-row:last-child { border-bottom: none; }
    .job-title-text {
      font-size: 0.85rem; font-weight: 500; color: #111; margin-bottom: 0.1rem;
    }
    .job-budget { font-size: 0.75rem; color: #bbb; font-weight: 300; }

    /* ── BADGES ── */
    .badge {
      display: inline-block; font-size: 0.68rem; font-weight: 600;
      padding: 0.2rem 0.55rem; border-radius: 100px; white-space: nowrap;
    }
    .badge-employee { background: #dbeafe; color: #1e40af; }
    .badge-employer { background: #f3e8ff; color: #6b21a8; }
    .badge-verified   { background: #dcfce7; color: #166534; }
    .badge-unverified { background: #fef9c3; color: #854d0e; }
    .badge-active     { background: #dcfce7; color: #166534; }
    .badge-completed  { background: #dbeafe; color: #1e40af; }
    .badge-closed     { background: #f3f4f6; color: #6b7280; }

    /* ── EMPTY ── */
    .empty {
      text-align: center; padding: 2rem 1rem;
      font-size: 0.85rem; color: #ccc; font-weight: 300;
    }

    @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 768px)  { .panels-grid { grid-template-columns: 1fr; } }
    @media (max-width: 640px)  { .stats-grid { grid-template-columns: 1fr 1fr; } }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading dashboard...</div>
    } @else {

      <!-- Header -->
      <div class="page-header">
        <h1>Admin Dashboard</h1>
        <p>Overview of platform activity and users</p>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div>
            <div class="stat-label">Total Users</div>
            <div class="stat-val">{{ stats?.stats?.totalUsers || 0 }}</div>
          </div>
          <div class="stat-icon icon-blue">👥</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Total Jobs</div>
            <div class="stat-val">{{ stats?.stats?.totalJobs || 0 }}</div>
          </div>
          <div class="stat-icon icon-green">💼</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Applications</div>
            <div class="stat-val">{{ stats?.stats?.totalApplications || 0 }}</div>
          </div>
          <div class="stat-icon icon-orange">📋</div>
        </div>
        <div class="stat-card">
          <div>
            <div class="stat-label">Verified Employers</div>
            <div class="stat-val">{{ stats?.stats?.verifiedEmployers || 0 }}</div>
          </div>
          <div class="stat-icon icon-purple">✅</div>
        </div>
      </div>

      <!-- Panels -->
      <div class="panels-grid">

        <!-- Recent Users -->
        <div class="panel">
          <div class="panel-head">
            <h3>Recent Users</h3>
            <a routerLink="/admin/users">View all →</a>
          </div>
          <div class="panel-body">
            @if (stats?.recentUsers?.length) {
              @for (user of stats.recentUsers; track user.id) {
                <div class="user-row">
                  <div class="user-left">
                    <div class="avatar-sm">{{ user.name?.charAt(0)?.toUpperCase() }}</div>
                    <div>
                      <div class="user-name">{{ user.name }}</div>
                      <div class="user-email">{{ user.email }}</div>
                    </div>
                  </div>
                  <div class="user-badges">
                    <span class="badge" [class]="user.userType === 'employee' ? 'badge-employee' : 'badge-employer'">
                      {{ user.userType === 'employee' ? 'Student' : 'Employer' }}
                    </span>
                    @if (user.userType === 'employer') {
                      <span class="badge" [class]="user.verified ? 'badge-verified' : 'badge-unverified'">
                        {{ user.verified ? 'Verified' : 'Unverified' }}
                      </span>
                    }
                  </div>
                </div>
              }
            } @else {
              <div class="empty">No recent users</div>
            }
          </div>
        </div>

        <!-- Recent Jobs -->
        <div class="panel">
          <div class="panel-head">
            <h3>Recent Jobs</h3>
            <a routerLink="/admin/jobs">View all →</a>
          </div>
          <div class="panel-body">
            @if (stats?.recentJobs?.length) {
              @for (job of stats.recentJobs; track job._id || job.id) {
                <div class="job-row">
                  <div>
                    <div class="job-title-text">{{ job.title }}</div>
                    <div class="job-budget">{{ formatBudget(job.budget) }}</div>
                  </div>
                  <span class="badge"
                    [class]="job.status === 'active' ? 'badge-active' : job.status === 'completed' ? 'badge-completed' : 'badge-closed'">
                    {{ job.status }}
                  </span>
                </div>
              }
            } @else {
              <div class="empty">No recent jobs</div>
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

  async ngOnInit() { await this.loadStats(); }

  async loadStats() {
    this.loading = true;
    try {
      const user = this.auth.user();
      if (user) this.stats = await this.api.getAdminStats(user.id);
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    }
    this.loading = false;
    this.cdr.markForCheck();
  }

  formatBudget(budget: number): string {
    if (!budget) return '—';
    return '₹' + budget.toLocaleString('en-IN');
  }
}