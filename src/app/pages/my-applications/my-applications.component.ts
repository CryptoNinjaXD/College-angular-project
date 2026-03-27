import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Application } from '../../models/application.model';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

type TabType = 'all' | 'pending' | 'accepted' | 'rejected';

@Component({
  selector: 'app-my-applications',
  standalone: true,
  imports: [FormatDatePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .loading {
      display: flex; align-items: center; justify-content: center;
      min-height: 60vh; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── HEADER ── */
    .page-header { margin-bottom: 1.75rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── STATS ── */
    .stats-grid {
      display: grid; grid-template-columns: repeat(4, 1fr);
      gap: 1rem; margin-bottom: 1.75rem;
    }
    .stat-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.1rem 1.25rem;
    }
    .stat-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.4rem;
    }
    .stat-val {
      font-family: 'Syne', sans-serif; font-size: 1.6rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em;
    }
    .stat-val.orange  { color: #e85d2f; }
    .stat-val.yellow  { color: #d97706; }
    .stat-val.green   { color: #16a34a; }
    .stat-val.red     { color: #dc2626; }

    /* ── TABS ── */
    .tabs {
      display: flex; gap: 0.25rem;
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 12px; padding: 0.3rem;
      margin-bottom: 1.5rem; width: fit-content;
    }
    .tab {
      padding: 0.5rem 1.1rem; border-radius: 9px;
      font-size: 0.82rem; font-weight: 500; color: #aaa;
      background: transparent; border: none; cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      transition: background 0.2s, color 0.2s;
      white-space: nowrap;
    }
    .tab.active { background: #111; color: #fff; font-weight: 600; }
    .tab:not(.active):hover { color: #111; }

    /* ── APPLICATION CARDS ── */
    .app-list { display: flex; flex-direction: column; gap: 1rem; }

    .app-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .app-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.06); }

    /* card top */
    .app-top {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 1.1rem;
    }
    .app-title {
      font-family: 'Syne', sans-serif; font-size: 1rem;
      font-weight: 700; color: #111; margin: 0 0 0.2rem;
    }
    .app-company { font-size: 0.8rem; color: #bbb; font-weight: 300; margin: 0 0 0.15rem; }
    .app-date    { font-size: 0.78rem; color: #ccc; font-weight: 300; }

    .app-right { text-align: right; flex-shrink: 0; }
    .app-rate {
      font-family: 'Syne', sans-serif; font-size: 1.1rem;
      font-weight: 800; color: #111; margin-top: 0.4rem;
    }

    /* status badges */
    .badge {
      display: inline-block; font-size: 0.72rem; font-weight: 600;
      padding: 0.25rem 0.7rem; border-radius: 100px; white-space: nowrap;
    }
    .badge-pending  { background: #fef9c3; color: #854d0e; }
    .badge-accepted { background: #dcfce7; color: #166534; }
    .badge-rejected { background: #fee2e2; color: #991b1b; }
    .badge-default  { background: #f3f4f6; color: #374151; }

    /* job meta */
    .job-meta {
      display: flex; gap: 1.5rem; flex-wrap: wrap;
      margin-bottom: 1.1rem;
    }
    .meta-item { }
    .meta-key {
      font-size: 0.7rem; font-weight: 600; color: #ccc;
      text-transform: uppercase; letter-spacing: 0.06em;
    }
    .meta-val {
      font-size: 0.82rem; color: #555; font-weight: 400;
    }
    .meta-val.bold {
      font-family: 'Syne', sans-serif; font-weight: 700; color: #111;
    }

    /* divider */
    .card-divider { border: none; border-top: 1px solid #f3f1ed; margin: 0 0 1.1rem; }

    /* application details */
    .app-detail { margin-bottom: 0.85rem; }
    .app-detail:last-child { margin-bottom: 0; }
    .detail-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.3rem;
    }
    .detail-text { font-size: 0.85rem; color: #555; line-height: 1.6; font-weight: 300; }

    /* status messages */
    .status-msg {
      border-radius: 10px; padding: 0.85rem 1rem;
      font-size: 0.85rem; line-height: 1.5; margin-top: 0.75rem;
    }
    .status-msg.accepted { background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; }
    .status-msg.rejected { background: #fff5f5; color: #991b1b; border: 1px solid #fecaca; }

    /* ── EMPTY ── */
    .empty {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 4rem 2rem;
      text-align: center;
    }
    .empty-icon { font-size: 2rem; margin-bottom: 0.75rem; }
    .empty p { font-size: 0.88rem; color: #bbb; font-weight: 300; margin: 0; }

    @media (max-width: 768px) {
      .stats-grid { grid-template-columns: repeat(2, 1fr); }
      .job-meta { gap: 1rem; }
    }
    @media (max-width: 480px) {
      .app-top { flex-direction: column; }
      .app-right { text-align: left; }
    }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading your applications...</div>
    } @else {

      <!-- Header -->
      <div class="page-header">
        <h1>My Applications</h1>
        <p>Track the status of your job applications</p>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Total</div>
          <div class="stat-val orange">{{ applications.length }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Pending</div>
          <div class="stat-val yellow">{{ pendingCount }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Accepted</div>
          <div class="stat-val green">{{ acceptedCount }}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Rejected</div>
          <div class="stat-val red">{{ rejectedCount }}</div>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        @for (tab of tabs; track tab.value) {
          <button class="tab" [class.active]="activeTab === tab.value"
            (click)="activeTab = tab.value">
            {{ tab.label }} ({{ tab.count }})
          </button>
        }
      </div>

      <!-- Applications List -->
      @if (sortedApplications.length === 0) {
        <div class="empty">
          <div class="empty-icon">📋</div>
          <p>{{ activeTab === 'all' ? "You haven't applied to any jobs yet." : 'No ' + activeTab + ' applications.' }}</p>
        </div>
      } @else {
        <div class="app-list">
          @for (application of sortedApplications; track application._id) {
            @if (getJob(application); as job) {
              <div class="app-card">

                <!-- Top -->
                <div class="app-top">
                  <div>
                    <div class="app-title">{{ job.title }}</div>
                    <div class="app-company">{{ job.company }} · {{ job.employerName }}</div>
                    <div class="app-date">Applied {{ application.appliedDate | formatDate }}</div>
                  </div>
                  <div class="app-right">
                    <span class="badge" [class]="getBadgeClass(application.status)">
                      {{ capitalize(application.status) }}
                    </span>
                    <div class="app-rate">₹{{ application.proposedRate }}</div>
                  </div>
                </div>

                <!-- Job Meta -->
                <div class="job-meta">
                  <div class="meta-item">
                    <div class="meta-key">Category</div>
                    <div class="meta-val">{{ job.category }}</div>
                  </div>
                  <div class="meta-item">
                    <div class="meta-key">Budget</div>
                    <div class="meta-val bold">₹{{ job.budget }}</div>
                  </div>
                  <div class="meta-item">
                    <div class="meta-key">Duration</div>
                    <div class="meta-val">{{ job.duration }}</div>
                  </div>
                  <div class="meta-item">
                    <div class="meta-key">Experience</div>
                    <div class="meta-val" style="text-transform:capitalize">{{ job.experienceLevel }}</div>
                  </div>
                </div>

                <hr class="card-divider" />

                <!-- Application Details -->
                @if (application.experience) {
                  <div class="app-detail">
                    <div class="detail-label">Your Experience</div>
                    <div class="detail-text">{{ application.experience }}</div>
                  </div>
                }
                <div class="app-detail">
                  <div class="detail-label">Cover Letter</div>
                  <div class="detail-text">{{ application.coverLetter }}</div>
                </div>

                @if (application.status === 'accepted') {
                  <div class="status-msg accepted">
                    🎉 Congratulations! Your application has been accepted. The employer will contact you with next steps.
                  </div>
                }
                @if (application.status === 'rejected') {
                  <div class="status-msg rejected">
                    Your application was not selected this time. Keep applying — the right opportunity is out there!
                  </div>
                }

              </div>
            }
          }
        </div>
      }
    }
  `,
})
export class MyApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = true;
  activeTab: TabType = 'all';

  get pendingCount()  { return this.applications.filter(a => a.status === 'pending').length; }
  get acceptedCount() { return this.applications.filter(a => a.status === 'accepted').length; }
  get rejectedCount() { return this.applications.filter(a => a.status === 'rejected').length; }

  get tabs() {
    return [
      { value: 'all'      as TabType, label: 'All',      count: this.applications.length },
      { value: 'pending'  as TabType, label: 'Pending',  count: this.pendingCount },
      { value: 'accepted' as TabType, label: 'Accepted', count: this.acceptedCount },
      { value: 'rejected' as TabType, label: 'Rejected', count: this.rejectedCount },
    ];
  }

  get filteredApplications() {
    return this.activeTab === 'all' ? this.applications : this.applications.filter(a => a.status === this.activeTab);
  }

  get sortedApplications() {
    return [...this.filteredApplications].sort((a, b) =>
      new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime()
    );
  }

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user || user.userType !== 'employee') { this.router.navigate(['/dashboard']); return; }
    this.fetchApplications();
  }

  async fetchApplications() {
    try {
      this.applications = await this.api.getApplications({ employeeId: this.auth.user()!.id });
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  getJob(app: Application): any { return typeof app.jobId === 'object' ? app.jobId : null; }
  capitalize(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

  getBadgeClass(status: string) {
    switch (status) {
      case 'pending':  return 'badge badge-pending';
      case 'accepted': return 'badge badge-accepted';
      case 'rejected': return 'badge badge-rejected';
      default:         return 'badge badge-default';
    }
  }
}