import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Job } from '../../models/job.model';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

@Component({
  selector: 'app-my-jobs',
  standalone: true,
  imports: [RouterLink, FormatDatePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    /* ── LOADING ── */
    .loading {
      display: flex; align-items: center; justify-content: center;
      min-height: 60vh; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── PAGE HEADER ── */
    .page-header {
      display: flex; justify-content: space-between; align-items: flex-start;
      margin-bottom: 2rem; gap: 1rem;
    }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }
    .btn-post {
      background: #e85d2f; color: #fff;
      padding: 0.7rem 1.4rem; border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700;
      text-decoration: none; white-space: nowrap;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-post:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,93,47,0.4); }

    /* ── SECTION HEADER ── */
    .section-head {
      display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1rem;
    }
    .section-head h2 {
      font-family: 'Syne', sans-serif; font-size: 1.05rem;
      font-weight: 800; color: #111; letter-spacing: -0.02em; margin: 0;
    }
    .count-badge {
      font-size: 0.72rem; font-weight: 600;
      background: #f3f1ed; color: #888;
      padding: 0.2rem 0.6rem; border-radius: 100px;
    }

    /* ── JOB CARDS ── */
    .job-list { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2.5rem; }

    .job-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .job-card:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.07); }
    .job-card.closed { opacity: 0.65; }
    .job-card.closed:hover { transform: none; box-shadow: none; }

    .job-card-top {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 0.5rem;
    }
    .job-title {
      font-family: 'Syne', sans-serif; font-size: 1rem;
      font-weight: 700; color: #111; margin: 0;
    }
    .job-desc {
      font-size: 0.85rem; color: #aaa; font-weight: 300;
      line-height: 1.5; margin: 0 0 1.25rem;
      display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden;
    }

    /* status badges */
    .badge {
      font-size: 0.72rem; font-weight: 600;
      padding: 0.25rem 0.7rem; border-radius: 100px; white-space: nowrap;
    }
    .badge-active   { background: #dcfce7; color: #166534; }
    .badge-closed   { background: #f3f4f6; color: #6b7280; }
    .badge-completed{ background: #dbeafe; color: #1e40af; }

    /* meta row */
    .job-meta {
      display: flex; gap: 2rem; margin-bottom: 1.25rem;
    }
    .meta-item { }
    .meta-label { font-size: 0.72rem; color: #bbb; font-weight: 300; text-transform: uppercase; letter-spacing: 0.06em; }
    .meta-value { font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700; color: #111; }

    /* actions */
    .job-actions { display: flex; gap: 0.6rem; flex-wrap: wrap; }
    .btn-view {
      background: #111; color: #fff;
      padding: 0.55rem 1.1rem; border-radius: 100px;
      font-size: 0.82rem; font-weight: 500;
      text-decoration: none; transition: background 0.2s;
    }
    .btn-view:hover { background: #333; }
    .btn-close {
      background: transparent; color: #e85d2f;
      padding: 0.55rem 1.1rem; border-radius: 100px;
      font-size: 0.82rem; font-weight: 500;
      border: 1.5px solid #fdd5c7;
      cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: background 0.2s, border-color 0.2s;
    }
    .btn-close:hover { background: #fff7f4; border-color: #e85d2f; }
    .btn-details {
      font-size: 0.82rem; color: #aaa; text-decoration: none;
      font-weight: 400; align-self: center;
      transition: color 0.2s;
    }
    .btn-details:hover { color: #111; }

    /* ── EMPTY ── */
    .empty {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 3rem;
      text-align: center; color: #bbb;
      font-size: 0.88rem; font-weight: 300;
    }
    .empty a { color: #e85d2f; text-decoration: none; font-weight: 500; }
    .empty a:hover { text-decoration: underline; }

    /* ── CONFIRM DIALOG ── */
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.4);
      backdrop-filter: blur(4px);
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
    .btn-confirm-close:hover { opacity: 0.85; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }

    @media (max-width: 640px) {
      .page-header { flex-direction: column; }
      .job-meta { flex-wrap: wrap; gap: 1rem; }
    }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading your jobs...</div>
    } @else {

      <!-- Page Header -->
      <div class="page-header">
        <div>
          <h1>My Jobs</h1>
          <p>Manage your job postings and review applications</p>
        </div>
        <a routerLink="/post-job" class="btn-post">+ Post New Job</a>
      </div>

      <!-- Active Jobs -->
      <div class="section-head">
        <h2>Active Jobs</h2>
        <span class="count-badge">{{ activeJobs.length }}</span>
      </div>

      @if (activeJobs.length > 0) {
        <div class="job-list">
          @for (job of activeJobs; track job._id) {
            <div class="job-card">
              <div class="job-card-top">
                <div class="job-title">{{ job.title }}</div>
                <span class="badge badge-active">Active</span>
              </div>
              <p class="job-desc">{{ job.description }}</p>
              <div class="job-meta">
                <div class="meta-item">
                  <div class="meta-label">Applications</div>
                  <div class="meta-value">{{ job.applicationsCount }}</div>
                </div>
                <div class="meta-item">
                  <div class="meta-label">Budget</div>
                  <div class="meta-value">₹{{ job.budget }}</div>
                </div>
                <div class="meta-item">
                  <div class="meta-label">Posted</div>
                  <div class="meta-value">{{ job.postedDate | formatDate }}</div>
                </div>
              </div>
              <div class="job-actions">
                <a [routerLink]="['/jobs', job._id]" class="btn-view">View Applications</a>
                <button class="btn-close" (click)="handleCloseJob(job._id)">Close Job</button>
              </div>
            </div>
          }
        </div>
      } @else {
        <div class="empty" style="margin-bottom:2.5rem">
          No active jobs yet. <a routerLink="/post-job">Post your first job →</a>
        </div>
      }

      <!-- Closed Jobs -->
      @if (closedJobs.length > 0) {
        <div class="section-head">
          <h2>Closed Jobs</h2>
          <span class="count-badge">{{ closedJobs.length }}</span>
        </div>
        <div class="job-list">
          @for (job of closedJobs; track job._id) {
            <div class="job-card closed">
              <div class="job-card-top">
                <div class="job-title">{{ job.title }}</div>
                <span class="badge" [class]="job.status === 'completed' ? 'badge-completed' : 'badge-closed'">
                  {{ job.status === 'completed' ? 'Completed' : 'Closed' }}
                </span>
              </div>
              <p class="job-desc">{{ job.description }}</p>
              <div class="job-meta">
                <div class="meta-item">
                  <div class="meta-label">Applications</div>
                  <div class="meta-value">{{ job.applicationsCount }}</div>
                </div>
                <div class="meta-item">
                  <div class="meta-label">Budget</div>
                  <div class="meta-value">₹{{ job.budget }}</div>
                </div>
                <div class="meta-item">
                  <div class="meta-label">Posted</div>
                  <div class="meta-value">{{ job.postedDate | formatDate }}</div>
                </div>
              </div>
              <div class="job-actions">
                <a [routerLink]="['/jobs', job._id]" class="btn-details">View Details →</a>
              </div>
            </div>
          }
        </div>
      }

      <!-- Confirm Dialog -->
      @if (confirmDialog.isOpen) {
        <div class="overlay">
          <div class="dialog">
            <h3>Close this job?</h3>
            <p>This action cannot be undone. The job will no longer accept new applications.</p>
            <div class="dialog-actions">
              <button class="btn-cancel-dialog" (click)="cancelCloseJob()">Cancel</button>
              <button class="btn-confirm-close" (click)="confirmCloseJob()">Yes, Close Job</button>
            </div>
          </div>
        </div>
      }
    }
  `,
})
export class MyJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = true;
  confirmDialog = { isOpen: false, jobId: null as string | null };

  get activeJobs() { return this.jobs.filter(j => j.status === 'active'); }
  get closedJobs()  { return this.jobs.filter(j => j.status === 'closed' || j.status === 'completed'); }

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user || user.userType !== 'employer') { this.router.navigate(['/dashboard']); return; }
    this.fetchJobs();
  }

  async fetchJobs() {
    try {
      this.jobs = await this.api.getJobs({ employerId: this.auth.user()!.id });
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  handleCloseJob(jobId: string) {
    this.confirmDialog = { isOpen: true, jobId };
  }

  async confirmCloseJob() {
    if (this.confirmDialog.jobId) {
      try {
        await this.api.updateJob(this.confirmDialog.jobId, { status: 'closed' });
        this.fetchJobs();
      } catch (error) {
        console.error('Error closing job:', error);
      }
    }
    this.confirmDialog = { isOpen: false, jobId: null };
    this.cdr.markForCheck();
  }

  cancelCloseJob() {
    this.confirmDialog = { isOpen: false, jobId: null };
  }
}