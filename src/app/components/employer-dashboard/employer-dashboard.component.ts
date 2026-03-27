import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user.model';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';
import { ApiService } from '../../services/api.service';
import { StatsCardComponent } from '../stats-card/stats-card.component';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

@Component({
  selector: 'app-employer-dashboard',
  standalone: true,
  imports: [RouterLink, StatsCardComponent, FormatDatePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    /* ── LOADING ── */
    .loading {
      display: flex; align-items: center; justify-content: center;
      min-height: 60vh; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── WELCOME ── */
    .welcome-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 2rem;
      gap: 1rem;
    }
    .welcome h1 {
      font-family: 'Syne', sans-serif;
      font-size: 1.75rem; font-weight: 800;
      color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .welcome h1 span { color: #e85d2f; }
    .welcome p { font-size: 0.9rem; color: #999; font-weight: 300; margin: 0; }
    .btn-post {
      background: #e85d2f; color: #fff;
      padding: 0.7rem 1.4rem; border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700;
      text-decoration: none; white-space: nowrap;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-post:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,93,47,0.4); }

    /* ── STATS ── */
    .stats-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 1rem; margin-bottom: 2rem;
    }
    .stat-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.25rem 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .stat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
    .stat-label {
      font-size: 0.75rem; font-weight: 600; color: #aaa;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.5rem;
    }
    .stat-value {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; line-height: 1;
    }
    .stat-value.accent { color: #e85d2f; }
    .stat-sub { font-size: 0.78rem; color: #bbb; font-weight: 300; margin-top: 0.3rem; }

    /* ── SECTION HEADER ── */
    .section-head {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 1rem;
    }
    .section-head h2 {
      font-family: 'Syne', sans-serif; font-size: 1.1rem;
      font-weight: 800; color: #111; letter-spacing: -0.02em; margin: 0;
    }

    /* ── ACTIVE JOBS ── */
    .jobs-panel {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; overflow: hidden; margin-bottom: 2rem;
    }
    .job-row {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #f3f1ed;
    }
    .job-row:last-child { border-bottom: none; }
    .job-row-top {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 0.4rem;
    }
    .job-row-title {
      font-family: 'Syne', sans-serif; font-size: 0.95rem;
      font-weight: 700; color: #111; margin: 0;
    }
    .badge-active {
      font-size: 0.72rem; font-weight: 600;
      background: #dcfce7; color: #166534;
      padding: 0.2rem 0.65rem; border-radius: 100px; white-space: nowrap;
    }
    .job-desc {
      font-size: 0.82rem; color: #aaa; font-weight: 300;
      line-height: 1.5; margin: 0 0 0.75rem;
    }
    .job-row-foot {
      display: flex; justify-content: space-between; align-items: center;
    }
    .job-stats { display: flex; gap: 1.5rem; }
    .job-stat { font-size: 0.82rem; color: #bbb; font-weight: 300; }
    .job-stat b { color: #111; font-weight: 600; }
    .link-view {
      font-size: 0.82rem; color: #e85d2f;
      text-decoration: none; font-weight: 500;
    }
    .link-view:hover { text-decoration: underline; }

    .empty-panel {
      background: #fff; border: 1px solid #ede9e3; border-radius: 16px;
      padding: 3rem; text-align: center; color: #bbb;
      font-size: 0.88rem; font-weight: 300; margin-bottom: 2rem;
    }

    /* ── APPLICATIONS TABLE ── */
    .table-wrap {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; overflow: hidden; margin-bottom: 2rem;
    }
    table { width: 100%; border-collapse: collapse; }
    thead tr { border-bottom: 1px solid #f3f1ed; }
    th {
      padding: 0.85rem 1.25rem; text-align: left;
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em;
    }
    tbody tr { border-bottom: 1px solid #f3f1ed; transition: background 0.15s; }
    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: #fafaf9; }
    td { padding: 1rem 1.25rem; }
    .td-name {
      font-family: 'Syne', sans-serif; font-size: 0.88rem;
      font-weight: 700; color: #111;
    }
    .td-job { font-size: 0.85rem; color: #666; font-weight: 300; }
    .td-rate {
      font-family: 'Syne', sans-serif; font-size: 0.88rem;
      font-weight: 700; color: #111;
    }
    .td-date { font-size: 0.82rem; color: #bbb; font-weight: 300; }
    .td-action a {
      font-size: 0.82rem; color: #e85d2f;
      text-decoration: none; font-weight: 500;
    }
    .td-action a:hover { text-decoration: underline; }
    .table-empty {
      padding: 3rem; text-align: center;
      color: #bbb; font-size: 0.88rem; font-weight: 300;
    }

    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .welcome-row { flex-direction: column; }
      table { display: block; overflow-x: auto; }
    }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading your dashboard...</div>
    } @else {
      <div>

        <!-- Welcome -->
        <div class="welcome-row">
          <div class="welcome">
            <h1>Hey, <span>{{ user.name }}</span> 👋</h1>
            <p>Manage your jobs and find talented students</p>
          </div>
          <a routerLink="/post-job" class="btn-post">+ Post New Job</a>
        </div>

        <!-- Stats -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">Active Jobs</div>
            <div class="stat-value accent">{{ activeJobsCount }}</div>
            <div class="stat-sub">Currently hiring</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Total Applications</div>
            <div class="stat-value">{{ totalApplications }}</div>
            <div class="stat-sub">Across all jobs</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Students Hired</div>
            <div class="stat-value">{{ user.totalHired || 0 }}</div>
            <div class="stat-sub">All time</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Total Spent</div>
            <div class="stat-value">₹{{ totalSpent.toLocaleString() }}</div>
            <div class="stat-sub">Completed jobs</div>
          </div>
        </div>

        <!-- Active Jobs -->
        <div class="section-head">
          <h2>Your Active Jobs</h2>
        </div>

        @if (activeJobs.length > 0) {
          <div class="jobs-panel">
            @for (job of activeJobs; track job._id) {
              <div class="job-row">
                <div class="job-row-top">
                  <div class="job-row-title">{{ job.title }}</div>
                  <span class="badge-active">Active</span>
                </div>
                <p class="job-desc">{{ job.description }}</p>
                <div class="job-row-foot">
                  <div class="job-stats">
                    <span class="job-stat"><b>{{ job.applicationsCount }}</b> applications</span>
                    <span class="job-stat">Budget: <b>₹{{ job.budget }}</b></span>
                  </div>
                  <a [routerLink]="['/jobs', job._id]" class="link-view">View Details →</a>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="empty-panel">No active jobs yet. Post one to get started!</div>
        }

        <!-- Applications to Review -->
        <div class="section-head">
          <h2>Applications to Review</h2>
        </div>

        <div class="table-wrap">
          @if (recentApplications.length > 0) {
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Job</th>
                  <th>Proposed Rate</th>
                  <th>Applied</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (app of recentApplications; track app._id) {
                  <tr>
                    <td><div class="td-name">{{ app.employeeName }}</div></td>
                    <td><div class="td-job">{{ getJobTitle(app) }}</div></td>
                    <td><div class="td-rate">₹{{ app.proposedRate }}</div></td>
                    <td><div class="td-date">{{ app.appliedDate | formatDate }}</div></td>
                    <td class="td-action"><a [routerLink]="['/jobs', getJobId(app)]">Review →</a></td>
                  </tr>
                }
              </tbody>
            </table>
          } @else {
            <div class="table-empty">No pending applications to review.</div>
          }
        </div>

      </div>
    }
  `,
})
export class EmployerDashboardComponent implements OnInit {
  @Input() user!: User;

  myJobs: Job[] = [];
  allApplications: Application[] = [];
  loading = true;

  get activeJobs() { return this.myJobs.filter(j => j.status === 'active'); }
  get activeJobsCount() { return this.activeJobs.length; }
  get totalApplications() { return this.myJobs.reduce((s, j) => s + j.applicationsCount, 0); }
  get totalSpent() { return this.myJobs.filter(j => j.status === 'completed').reduce((s, j) => s + j.budget, 0); }

  get recentApplications() {
    const activeIds = this.activeJobs.map(j => j._id);
    return this.allApplications
      .filter(a => {
        const jid = typeof a.jobId === 'string' ? a.jobId : a.jobId?._id;
        return a.status === 'pending' && activeIds.includes(jid);
      })
      .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
      .slice(0, 5);
  }

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.fetchData(); }

  async fetchData() {
    try {
      this.myJobs = await this.api.getJobs({ employerId: this.user.id });
      this.allApplications = await this.api.getApplications();
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  getJobTitle(app: Application): string {
    const job = typeof app.jobId === 'object' ? app.jobId : this.myJobs.find(j => j._id === app.jobId);
    return job?.title || '';
  }

  getJobId(app: Application): string {
    return typeof app.jobId === 'string' ? app.jobId : app.jobId?._id;
  }
}