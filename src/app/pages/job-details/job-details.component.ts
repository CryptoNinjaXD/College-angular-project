import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

type TabType = 'all' | 'pending' | 'accepted' | 'rejected';

@Component({
  selector: 'app-job-details',
  standalone: true,
  imports: [RouterLink, FormatDatePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .loading, .state-msg {
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      min-height: 50vh; text-align: center;
      color: #bbb; font-size: 0.9rem; font-weight: 300; gap: 1rem;
    }
    .state-msg a { color: #e85d2f; text-decoration: none; font-weight: 500; }

    /* ── SUCCESS ── */
    .success-banner {
      display: flex; align-items: center; gap: 0.75rem;
      background: #f0fdf4; border: 1px solid #bbf7d0;
      border-radius: 12px; padding: 1rem 1.25rem;
      margin-bottom: 1.5rem; font-size: 0.88rem; color: #166534;
      animation: fadeUp 0.4s ease both;
    }

    /* ── PAGE HEADER ── */
    .back-link {
      display: inline-flex; align-items: center; gap: 0.4rem;
      font-size: 0.82rem; color: #bbb; text-decoration: none;
      margin-bottom: 0.75rem; transition: color 0.2s;
    }
    .back-link:hover { color: #111; }

    .page-header {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 1.75rem;
    }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.6rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header .posted { font-size: 0.82rem; color: #bbb; font-weight: 300; }

    .badge-closed {
      font-size: 0.78rem; font-weight: 600;
      background: #f3f4f6; color: #6b7280;
      padding: 0.35rem 0.85rem; border-radius: 100px;
      white-space: nowrap;
    }
    .btn-close-job {
      background: transparent; color: #e85d2f;
      border: 1.5px solid #fdd5c7; border-radius: 100px;
      padding: 0.55rem 1.1rem; font-size: 0.82rem; font-weight: 500;
      cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: background 0.2s, border-color 0.2s;
      white-space: nowrap;
    }
    .btn-close-job:hover { background: #fff7f4; border-color: #e85d2f; }
    .btn-close-job:disabled { opacity: 0.5; cursor: not-allowed; }

    /* ── CARD ── */
    .card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; padding: 1.75rem;
      margin-bottom: 1.25rem;
    }
    .card-title {
      font-family: 'Syne', sans-serif; font-size: 1rem;
      font-weight: 800; color: #111; margin: 0 0 1.25rem;
    }

    /* ── JOB META ── */
    .job-desc {
      font-size: 0.88rem; color: #666; line-height: 1.7;
      font-weight: 300; margin-bottom: 1.25rem;
    }
    .job-meta {
      display: flex; gap: 2rem; flex-wrap: wrap;
      padding-top: 1.1rem; border-top: 1px solid #f3f1ed;
    }
    .meta-key {
      font-size: 0.7rem; font-weight: 600; color: #ccc;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.2rem;
    }
    .meta-val {
      font-family: 'Syne', sans-serif; font-size: 0.9rem;
      font-weight: 700; color: #111;
    }
    .meta-val.light {
      font-family: 'DM Sans', sans-serif; font-weight: 400;
      color: #555; font-size: 0.85rem;
    }

    /* ── CLOSED WARNING ── */
    .closed-warning {
      background: #fefce8; border: 1px solid #fde68a;
      border-radius: 12px; padding: 0.85rem 1.1rem;
      font-size: 0.85rem; color: #92400e;
      margin-bottom: 1.25rem;
    }

    /* ── TABS ── */
    .tabs {
      display: flex; gap: 0.25rem;
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 12px; padding: 0.3rem;
      margin-bottom: 1.25rem; width: fit-content;
    }
    .tab {
      padding: 0.5rem 1.1rem; border-radius: 9px;
      font-size: 0.82rem; font-weight: 500; color: #aaa;
      background: transparent; border: none; cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      transition: background 0.2s, color 0.2s; white-space: nowrap;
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

    .app-top {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 1.1rem;
    }
    .app-name {
      font-family: 'Syne', sans-serif; font-size: 1rem;
      font-weight: 700; color: #111; margin: 0 0 0.2rem;
    }
    .app-meta { font-size: 0.78rem; color: #bbb; font-weight: 300; }

    .app-right { text-align: right; flex-shrink: 0; }
    .app-rate {
      font-family: 'Syne', sans-serif; font-size: 1.1rem;
      font-weight: 800; color: #111; margin-bottom: 0.4rem;
    }

    /* badges */
    .badge {
      display: inline-block; font-size: 0.72rem; font-weight: 600;
      padding: 0.25rem 0.7rem; border-radius: 100px; white-space: nowrap;
    }
    .badge-pending  { background: #fef9c3; color: #854d0e; }
    .badge-accepted { background: #dcfce7; color: #166534; }
    .badge-rejected { background: #fee2e2; color: #991b1b; }
    .badge-default  { background: #f3f4f6; color: #374151; }

    /* app detail */
    .app-detail { margin-bottom: 0.85rem; }
    .detail-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.3rem;
    }
    .detail-text { font-size: 0.85rem; color: #555; line-height: 1.6; font-weight: 300; }

    /* action buttons */
    .app-actions {
      display: flex; gap: 0.6rem; flex-wrap: wrap;
      padding-top: 1rem; margin-top: 1rem;
      border-top: 1px solid #f3f1ed;
    }
    .btn-accept {
      background: #16a34a; color: #fff; border: none;
      padding: 0.6rem 1.25rem; border-radius: 100px;
      font-size: 0.82rem; font-weight: 600;
      cursor: pointer; font-family: 'Syne', sans-serif;
      transition: opacity 0.2s;
    }
    .btn-accept:hover:not(:disabled) { opacity: 0.85; }
    .btn-reject {
      background: transparent; color: #dc2626;
      border: 1.5px solid #fecaca; border-radius: 100px;
      padding: 0.6rem 1.25rem; font-size: 0.82rem; font-weight: 500;
      cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: background 0.2s;
    }
    .btn-reject:hover:not(:disabled) { background: #fff5f5; }
    .btn-accept:disabled, .btn-reject:disabled { opacity: 0.5; cursor: not-allowed; }

    /* ── EMPTY ── */
    .empty {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 3rem;
      text-align: center; color: #bbb;
      font-size: 0.88rem; font-weight: 300;
    }

    /* ── DIALOG ── */
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.4); backdrop-filter: blur(4px);
      display: flex; align-items: center; justify-content: center;
      z-index: 50; padding: 1.5rem;
      animation: fadeIn 0.2s ease both;
    }
    .dialog {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; padding: 2rem;
      max-width: 420px; width: 100%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
      animation: fadeUp 0.25s ease both;
    }
    .dialog h3 {
      font-family: 'Syne', sans-serif; font-size: 1.1rem;
      font-weight: 800; color: #111; margin: 0 0 0.75rem;
    }
    .dialog p { font-size: 0.88rem; color: #888; font-weight: 300; line-height: 1.6; margin: 0 0 1.5rem; }
    .dialog-actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
    .btn-cancel-dialog {
      padding: 0.65rem 1.25rem; border-radius: 100px;
      border: 1.5px solid #e5e2db; background: transparent;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      color: #888; cursor: pointer; transition: border-color 0.2s, color 0.2s;
    }
    .btn-cancel-dialog:hover { border-color: #111; color: #111; }
    .btn-confirm-close {
      padding: 0.65rem 1.25rem; border-radius: 100px;
      background: #e85d2f; border: none; color: #fff;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700;
      cursor: pointer; transition: opacity 0.2s;
    }
    .btn-confirm-close:disabled { opacity: 0.55; cursor: not-allowed; }

    /* ── SECTION HEADER ── */
    .section-head {
      display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;
    }
    .section-head h2 {
      font-family: 'Syne', sans-serif; font-size: 1.1rem;
      font-weight: 800; color: #111; margin: 0;
    }
    .count-badge {
      font-size: 0.72rem; font-weight: 600;
      background: #f3f1ed; color: #888;
      padding: 0.2rem 0.6rem; border-radius: 100px;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    @media (max-width: 640px) {
      .page-header { flex-direction: column; }
      .job-meta { gap: 1rem; }
      .app-top { flex-direction: column; }
      .app-right { text-align: left; }
    }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading job details...</div>
    } @else if (!job) {
      <div class="state-msg">
        <span>Job not found.</span>
        <a routerLink="/my-jobs">← Back to My Jobs</a>
      </div>
    } @else {

      @if (successMessage) {
        <div class="success-banner">✅ {{ successMessage }}</div>
      }

      <!-- Header -->
      <a routerLink="/my-jobs" class="back-link">← My Jobs</a>
      <div class="page-header">
        <div>
          <h1>{{ job.title }}</h1>
          <div class="posted">Posted {{ job.postedDate | formatDate }}</div>
        </div>
        @if (job.status === 'active') {
          <button class="btn-close-job" (click)="showCloseConfirmation = true" [disabled]="isClosing">
            {{ isClosing ? 'Closing...' : 'Close Job' }}
          </button>
        } @else {
          <span class="badge-closed">Closed</span>
        }
      </div>

      <!-- Job Details Card -->
      <div class="card">
        <div class="card-title">Job Details</div>
        <div class="job-desc">{{ job.description }}</div>
        <div class="job-meta">
          <div>
            <div class="meta-key">Category</div>
            <div class="meta-val light">{{ job.category }}</div>
          </div>
          <div>
            <div class="meta-key">Budget</div>
            <div class="meta-val">₹{{ job.budget }}</div>
          </div>
          <div>
            <div class="meta-key">Duration</div>
            <div class="meta-val light">{{ job.duration }}</div>
          </div>
          <div>
            <div class="meta-key">Experience</div>
            <div class="meta-val light" style="text-transform:capitalize">{{ job.experienceLevel }}</div>
          </div>
          <div>
            <div class="meta-key">Applications</div>
            <div class="meta-val">{{ applicationsList.length }}</div>
          </div>
        </div>
      </div>

      <!-- Applications Section -->
      <div class="section-head">
        <h2>Applications</h2>
        <span class="count-badge">{{ applicationsList.length }}</span>
      </div>

      @if (job.status === 'closed') {
        <div class="closed-warning">
          This job is closed. You can no longer accept or reject applications.
        </div>
      }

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
      @if (filteredApplications.length === 0) {
        <div class="empty">
          {{ activeTab === 'all' ? 'No applications yet.' : 'No ' + activeTab + ' applications.' }}
        </div>
      } @else {
        <div class="app-list">
          @for (application of filteredApplications; track application._id) {
            <div class="app-card">
              <div class="app-top">
                <div>
                  <div class="app-name">{{ application.employeeName }}</div>
                  <div class="app-meta">
                    {{ application.employeeEmail }}
                    @if (application.employeeUniversity) { · {{ application.employeeUniversity }} }
                  </div>
                  <div class="app-meta" style="margin-top:0.15rem">
                    Applied {{ application.appliedDate | formatDate }}
                  </div>
                </div>
                <div class="app-right">
                  <div class="app-rate">₹{{ application.proposedRate }}</div>
                  <span class="badge" [class]="getBadgeClass(application.status)">
                    {{ capitalize(application.status) }}
                  </span>
                </div>
              </div>

              @if (application.experience) {
                <div class="app-detail">
                  <div class="detail-label">Experience</div>
                  <div class="detail-text">{{ application.experience }}</div>
                </div>
              }
              <div class="app-detail">
                <div class="detail-label">Cover Letter</div>
                <div class="detail-text">{{ application.coverLetter }}</div>
              </div>

              @if (application.status === 'pending' && job.status === 'active') {
                <div class="app-actions">
                  <button class="btn-accept"
                    (click)="handleStatusUpdate(application._id, 'accepted')"
                    [disabled]="processingId === application._id">
                    {{ processingId === application._id ? 'Processing...' : '✓ Accept' }}
                  </button>
                  <button class="btn-reject"
                    (click)="handleStatusUpdate(application._id, 'rejected')"
                    [disabled]="processingId === application._id">
                    {{ processingId === application._id ? 'Processing...' : 'Reject' }}
                  </button>
                </div>
              }
            </div>
          }
        </div>
      }

      <!-- Close Confirm Dialog -->
      @if (showCloseConfirmation) {
        <div class="overlay">
          <div class="dialog">
            <h3>Close this job?</h3>
            <p>This action cannot be undone. The job will no longer accept new applications.</p>
            <div class="dialog-actions">
              <button class="btn-cancel-dialog" (click)="showCloseConfirmation = false">Cancel</button>
              <button class="btn-confirm-close" (click)="handleCloseJob()" [disabled]="isClosing">
                {{ isClosing ? 'Closing...' : 'Yes, Close Job' }}
              </button>
            </div>
          </div>
        </div>
      }
    }
  `,
})
export class JobDetailsComponent implements OnInit {
  job: Job | null = null;
  applicationsList: Application[] = [];
  activeTab: TabType = 'all';
  processingId: string | null = null;
  successMessage: string | null = null;
  showCloseConfirmation = false;
  isClosing = false;
  loading = true;

  get filteredApplications() {
    return this.activeTab === 'all' ? this.applicationsList : this.applicationsList.filter(a => a.status === this.activeTab);
  }

  get tabs() {
    return [
      { value: 'all'      as TabType, label: 'All',      count: this.applicationsList.length },
      { value: 'pending'  as TabType, label: 'Pending',  count: this.applicationsList.filter(a => a.status === 'pending').length },
      { value: 'accepted' as TabType, label: 'Accepted', count: this.applicationsList.filter(a => a.status === 'accepted').length },
      { value: 'rejected' as TabType, label: 'Rejected', count: this.applicationsList.filter(a => a.status === 'rejected').length },
    ];
  }

  constructor(private route: ActivatedRoute, private router: Router, private auth: AuthService, private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user) return;
    const jobId = this.route.snapshot.paramMap.get('id')!;
    this.fetchData(jobId);
  }

  async fetchData(jobId: string) {
    try {
      const [job, apps] = await Promise.all([
        this.api.getJob(jobId),
        this.api.getApplications({ jobId }),
      ]);
      this.job = job;
      this.applicationsList = apps;
      const user = this.auth.user()!;
      if (user.userType !== 'employer' || job.employerId !== user.id) {
        this.router.navigate(['/dashboard']);
        return;
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  async handleStatusUpdate(applicationId: string, newStatus: 'accepted' | 'rejected') {
    this.processingId = applicationId;
    try {
      await this.api.updateApplication(applicationId, { status: newStatus });
      const jobId = this.route.snapshot.paramMap.get('id')!;
      await this.fetchData(jobId);
      this.successMessage = `Application ${newStatus} successfully`;
      setTimeout(() => { this.successMessage = null; this.cdr.markForCheck(); }, 3000);
    } catch (error) { console.error('Error updating application:', error); }
    this.processingId = null;
    this.cdr.markForCheck();
  }

  async handleCloseJob() {
    this.isClosing = true;
    try {
      const jobId = this.route.snapshot.paramMap.get('id')!;
      await this.api.updateJob(jobId, { status: 'closed' });
      if (this.job) this.job = { ...this.job, status: 'closed' };
      this.successMessage = 'Job closed successfully';
      setTimeout(() => { this.successMessage = null; this.cdr.markForCheck(); }, 3000);
    } catch (error) { console.error('Error closing job:', error); }
    this.isClosing = false;
    this.showCloseConfirmation = false;
    this.cdr.markForCheck();
  }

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