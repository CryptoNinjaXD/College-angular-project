import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user.model';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';
import { ApiService } from '../../services/api.service';
import { StatsCardComponent } from '../stats-card/stats-card.component';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [RouterLink, StatsCardComponent],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    /* ── WELCOME ── */
    .welcome {
      margin-bottom: 2rem;
    }
    .welcome h1 {
      font-family: 'Syne', sans-serif;
      font-size: 1.75rem;
      font-weight: 800;
      color: #111;
      letter-spacing: -0.03em;
      margin: 0 0 0.25rem;
    }
    .welcome h1 span { color: #e85d2f; }
    .welcome p { font-size: 0.9rem; color: #999; font-weight: 300; margin: 0; }

    /* ── STATS ── */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .stat-card {
      background: #fff;
      border: 1px solid #ede9e3;
      border-radius: 16px;
      padding: 1.25rem 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
    .stat-label {
      font-size: 0.75rem;
      font-weight: 600;
      color: #aaa;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 0.5rem;
    }
    .stat-value {
      font-family: 'Syne', sans-serif;
      font-size: 1.75rem;
      font-weight: 800;
      color: #111;
      letter-spacing: -0.03em;
      line-height: 1;
    }
    .stat-value.accent { color: #e85d2f; }
    .stat-sub { font-size: 0.78rem; color: #bbb; font-weight: 300; margin-top: 0.3rem; }

    /* ── SECTION HEADER ── */
    .section-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .section-head h2 {
      font-family: 'Syne', sans-serif;
      font-size: 1.1rem;
      font-weight: 800;
      color: #111;
      letter-spacing: -0.02em;
      margin: 0;
    }
    .section-head a {
      font-size: 0.82rem;
      color: #e85d2f;
      text-decoration: none;
      font-weight: 500;
    }
    .section-head a:hover { text-decoration: underline; }

    /* ── JOB CARDS ── */
    .jobs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      margin-bottom: 2rem;
    }
    .job-card {
      background: #fff;
      border: 1px solid #ede9e3;
      border-radius: 16px;
      padding: 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .job-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
    .job-title {
      font-family: 'Syne', sans-serif;
      font-size: 0.95rem;
      font-weight: 700;
      color: #111;
      margin: 0;
    }
    .job-desc {
      font-size: 0.82rem;
      color: #aaa;
      font-weight: 300;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      flex: 1;
    }
    .job-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.82rem;
    }
    .job-budget {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      color: #111;
    }
    .job-duration { color: #bbb; font-weight: 300; }
    .btn-apply {
      display: block;
      text-align: center;
      background: #111;
      color: #fff;
      padding: 0.6rem;
      border-radius: 100px;
      font-size: 0.82rem;
      font-weight: 500;
      text-decoration: none;
      transition: background 0.2s;
    }
    .btn-apply:hover { background: #333; }

    /* ── EMPTY STATE ── */
    .empty {
      background: #fff;
      border: 1px solid #ede9e3;
      border-radius: 16px;
      padding: 3rem;
      text-align: center;
      color: #bbb;
      font-size: 0.88rem;
      font-weight: 300;
      margin-bottom: 2rem;
    }
    .empty a { color: #e85d2f; text-decoration: none; font-weight: 500; }

    /* ── APPLICATIONS LIST ── */
    .app-list { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 2rem; }
    .app-item {
      background: #fff;
      border: 1px solid #ede9e3;
      border-radius: 14px;
      padding: 1rem 1.25rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }
    .app-title {
      font-family: 'Syne', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      color: #111;
      margin: 0 0 0.2rem;
    }
    .app-meta { font-size: 0.78rem; color: #bbb; font-weight: 300; }

    .badge {
      font-size: 0.72rem;
      font-weight: 600;
      padding: 0.25rem 0.7rem;
      border-radius: 100px;
      white-space: nowrap;
    }
    .badge-pending  { background: #fef9c3; color: #854d0e; }
    .badge-accepted { background: #dcfce7; color: #166534; }
    .badge-rejected { background: #fee2e2; color: #991b1b; }
    .badge-default  { background: #f3f4f6; color: #374151; }

    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .jobs-grid  { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <div>
      <!-- Welcome -->
      <div class="welcome">
        <h1>Hey, <span>{{ user.name }}</span> 👋</h1>
        <p>Here's what's happening with your freelance journey</p>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Active Applications</div>
          <div class="stat-value accent">{{ activeApplications }}</div>
          <div class="stat-sub">Awaiting response</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Completed Jobs</div>
          <div class="stat-value">{{ user.completedJobs || 0 }}</div>
          <div class="stat-sub">All time</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Earnings</div>
          <div class="stat-value">₹{{ totalEarnings.toLocaleString() }}</div>
          <div class="stat-sub">From accepted jobs</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Rating</div>
          <div class="stat-value">{{ user.rating || '—' }}</div>
          <div class="stat-sub">Client reviews</div>
        </div>
      </div>

      <!-- New Opportunities -->
      <div class="section-head">
        <h2>New Opportunities</h2>
        <a routerLink="/jobs">Browse all →</a>
      </div>

      @if (recentJobs.length > 0) {
        <div class="jobs-grid">
          @for (job of recentJobs; track job._id) {
            <div class="job-card">
              <div class="job-title">{{ job.title }}</div>
              <div class="job-desc">{{ job.description }}</div>
              <div class="job-meta">
                <span class="job-budget">₹{{ job.budget }}</span>
                <span class="job-duration">{{ job.duration }}</span>
              </div>
              <a [routerLink]="['/jobs', job._id, 'apply']" class="btn-apply">Quick Apply</a>
            </div>
          }
        </div>
      } @else {
        <div class="empty">
          No new opportunities at the moment.
          <a routerLink="/jobs">Browse all jobs</a>
        </div>
      }

      <!-- Recent Applications -->
      <div class="section-head">
        <h2>Recent Applications</h2>
      </div>

      @if (applications.length > 0) {
        <div class="app-list">
          @for (application of recentApplications; track application._id) {
            @if (getJobFromApp(application); as job) {
              <div class="app-item">
                <div>
                  <div class="app-title">{{ job.title }}</div>
                  <div class="app-meta">{{ job.company }} · Applied {{ formatDateShort(application.appliedDate) }}</div>
                </div>
                <span class="badge" [class]="getBadgeClass(application.status)">
                  {{ capitalize(application.status) }}
                </span>
              </div>
            }
          }
        </div>
      } @else {
        <div class="empty">You haven't applied to any jobs yet.</div>
      }
    </div>
  `,
})
export class EmployeeDashboardComponent implements OnInit {
  @Input() user!: User;

  applications: Application[] = [];
  recentJobs: Job[] = [];
  loading = true;

  get activeApplications() {
    return this.applications.filter(a => a.status === 'pending').length;
  }

  get totalEarnings() {
    return this.applications
      .filter(a => a.status === 'accepted')
      .reduce((sum, a) => sum + a.proposedRate, 0);
  }

  get recentApplications() {
    return [...this.applications]
      .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
      .slice(0, 5);
  }

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.fetchData(); }

  async fetchData() {
    try {
      const apps = await this.api.getApplications({ employeeId: this.user.id });
      this.applications = apps;
      const appliedJobIds = apps.map(a => typeof a.jobId === 'string' ? a.jobId : a.jobId?._id);
      const allJobs = await this.api.getJobs({ status: 'active' });
      this.recentJobs = allJobs.filter(j => !appliedJobIds.includes(j._id)).slice(0, 3);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  getJobFromApp(app: Application): any {
    return typeof app.jobId === 'object' ? app.jobId : null;
  }

  formatDateShort(date: string): string {
    return new Date(date).toLocaleDateString('en-GB');
  }

  capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  getBadgeClass(status: string): string {
    switch (status) {
      case 'pending':  return 'badge badge-pending';
      case 'accepted': return 'badge badge-accepted';
      case 'rejected': return 'badge badge-rejected';
      default:         return 'badge badge-default';
    }
  }
}