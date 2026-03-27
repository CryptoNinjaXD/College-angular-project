import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Job } from '../../models/job.model';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

@Component({
  selector: 'app-job-apply',
  standalone: true,
  imports: [RouterLink, FormsModule, FormatDatePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .loading, .state-msg {
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      min-height: 50vh; text-align: center;
      color: #bbb; font-size: 0.9rem; font-weight: 300;
      gap: 1rem;
    }
    .state-msg a {
      color: #e85d2f; text-decoration: none;
      font-weight: 500; font-size: 0.88rem;
    }
    .state-msg a:hover { text-decoration: underline; }

    .wrap { max-width: 720px; margin: 0 auto; }

    /* ── BACK + TITLE ── */
    .back-link {
      display: inline-flex; align-items: center; gap: 0.4rem;
      font-size: 0.82rem; color: #bbb; text-decoration: none;
      font-weight: 400; margin-bottom: 0.75rem;
      transition: color 0.2s;
    }
    .back-link:hover { color: #111; }

    .page-title {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em;
      margin: 0 0 1.75rem;
    }

    /* ── CARD ── */
    .card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; padding: 1.75rem;
      margin-bottom: 1.25rem;
    }

    /* ── JOB SUMMARY ── */
    .job-title {
      font-family: 'Syne', sans-serif; font-size: 1.15rem;
      font-weight: 800; color: #111; margin: 0 0 0.25rem;
    }
    .job-company { font-size: 0.82rem; color: #bbb; font-weight: 300; margin-bottom: 1rem; }
    .job-desc {
      font-size: 0.88rem; color: #777; line-height: 1.65;
      font-weight: 300; margin-bottom: 1.25rem;
    }
    .job-meta {
      display: flex; gap: 2rem; flex-wrap: wrap;
      padding-top: 1.1rem; border-top: 1px solid #f3f1ed;
    }
    .meta-item { }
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

    /* ── FORM SECTION LABEL ── */
    .section-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.1em;
      margin-bottom: 1.1rem;
    }
    .card-title {
      font-family: 'Syne', sans-serif; font-size: 1rem;
      font-weight: 800; color: #111; margin: 0 0 1.25rem;
    }

    /* ── FIELDS ── */
    .field { margin-bottom: 1.25rem; }
    .field:last-child { margin-bottom: 0; }

    label {
      display: block; font-size: 0.82rem; font-weight: 500;
      color: #444; margin-bottom: 0.4rem;
    }
    .sub-label { font-size: 0.75rem; color: #bbb; font-weight: 300; }

    input[type=number], textarea {
      width: 100%; padding: 0.65rem 0.9rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      outline: none; box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input[type=number]:focus, textarea:focus {
      border-color: #e85d2f;
      box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    textarea { resize: none; min-height: 140px; }

    /* experience grid */
    .exp-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;
      margin-bottom: 0.6rem;
    }
    .exp-preview {
      font-size: 0.8rem; color: #e85d2f; font-weight: 500;
      background: #fff7f4; border: 1px solid #fdd5c7;
      border-radius: 8px; padding: 0.4rem 0.75rem;
      display: inline-block;
    }

    /* char count */
    .char-count {
      font-size: 0.75rem; color: #ccc; font-weight: 300;
      margin-top: 0.3rem; text-align: right;
    }
    .char-count.warn { color: #e85d2f; }

    /* budget hint */
    .budget-hint {
      font-size: 0.78rem; color: #bbb; font-weight: 300; margin-top: 0.35rem;
    }

    /* prefix input */
    .input-prefix { position: relative; }
    .input-prefix span {
      position: absolute; left: 0.9rem; top: 50%;
      transform: translateY(-50%); color: #aaa; pointer-events: none;
    }
    .input-prefix input { padding-left: 1.75rem; }

    .error { font-size: 0.78rem; color: #e85d2f; margin-top: 0.3rem; }

    /* ── ACTIONS ── */
    .actions {
      display: flex; gap: 0.75rem;
      padding-top: 0.5rem;
    }
    .btn-submit {
      flex: 1; padding: 0.85rem;
      background: #e85d2f; color: #fff; border: none;
      border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(232,93,47,0.4);
    }
    .btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-cancel {
      padding: 0.85rem 1.5rem; border-radius: 100px;
      border: 1.5px solid #e5e2db; background: transparent;
      color: #888; font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem; font-weight: 500;
      text-decoration: none; display: flex; align-items: center;
      transition: border-color 0.2s, color 0.2s;
    }
    .btn-cancel:hover { border-color: #111; color: #111; }

    @media (max-width: 640px) {
      .job-meta { gap: 1rem; }
      .exp-grid { grid-template-columns: 1fr; }
      .actions { flex-direction: column; }
    }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading job details...</div>
    } @else if (!job) {
      <div class="state-msg">
        <span>Job not found.</span>
        <a routerLink="/jobs">← Back to Browse Jobs</a>
      </div>
    } @else if (job.status !== 'active') {
      <div class="state-msg">
        <span>This job is no longer accepting applications.</span>
        <a routerLink="/jobs">← Back to Browse Jobs</a>
      </div>
    } @else if (alreadyApplied) {
      <div class="state-msg">
        <span>✓ You've already applied to this job.</span>
        <a routerLink="/my-applications">View your applications →</a>
      </div>
    } @else {
      <div class="wrap">

        <!-- Back + Title -->
        <a routerLink="/jobs" class="back-link">← Browse Jobs</a>
        <div class="page-title">Apply to Job</div>

        <!-- Job Summary Card -->
        <div class="card">
          <div class="job-title">{{ job.title }}</div>
          <div class="job-company">{{ job.company }} · {{ job.employerName }}</div>
          <div class="job-desc">{{ job.description }}</div>
          <div class="job-meta">
            <div class="meta-item">
              <div class="meta-key">Budget</div>
              <div class="meta-val">₹{{ job.budget }}</div>
            </div>
            <div class="meta-item">
              <div class="meta-key">Duration</div>
              <div class="meta-val light">{{ job.duration }}</div>
            </div>
            <div class="meta-item">
              <div class="meta-key">Experience</div>
              <div class="meta-val light" style="text-transform:capitalize">{{ job.experienceLevel }}</div>
            </div>
            <div class="meta-item">
              <div class="meta-key">Posted</div>
              <div class="meta-val light">{{ job.postedDate | formatDate }}</div>
            </div>
          </div>
        </div>

        <!-- Application Form -->
        <form (ngSubmit)="onSubmit()">
          <div class="card">
            <div class="card-title">Your Application</div>

            <!-- Experience -->
            <div class="field">
              <label>Experience in {{ job.category }}</label>
              <div class="exp-grid">
                <div>
                  <div class="sub-label" style="margin-bottom:0.4rem">Years</div>
                  <input [(ngModel)]="experienceYears" name="experienceYears"
                    type="number" min="0" max="50" />
                </div>
                <div>
                  <div class="sub-label" style="margin-bottom:0.4rem">Months</div>
                  <input [(ngModel)]="experienceMonths" name="experienceMonths"
                    type="number" min="0" max="11" />
                </div>
              </div>
              <span class="exp-preview">{{ experienceText }}</span>
            </div>

            <!-- Cover Letter -->
            <div class="field">
              <label for="coverLetter">Cover Letter</label>
              <textarea [(ngModel)]="coverLetter" name="coverLetter" id="coverLetter"
                placeholder="Explain why you're the perfect fit for this job..."></textarea>
              @if (submitted && coverLetter.length < 50) {
                <p class="error">Cover letter must be at least 50 characters</p>
              }
              <div class="char-count" [class.warn]="coverLetter.length > 900">
                {{ coverLetter.length }} / 1000
              </div>
            </div>

            <!-- Proposed Rate -->
            <div class="field">
              <label for="proposedRate">Your Proposed Rate</label>
              <div class="input-prefix">
                <span>₹</span>
                <input [(ngModel)]="proposedRate" name="proposedRate" id="proposedRate"
                  type="number" min="5" [placeholder]="job.budget" />
              </div>
              @if (submitted && proposedRate < 5) {
                <p class="error">Proposed rate must be at least ₹5</p>
              }
              <div class="budget-hint">Employer's budget for this job: ₹{{ job.budget }}</div>
            </div>
          </div>

          <!-- Actions -->
          <div class="actions">
            <button type="submit" class="btn-submit" [disabled]="isSubmitting">
              {{ isSubmitting ? 'Submitting...' : 'Submit Application →' }}
            </button>
            <a routerLink="/jobs" class="btn-cancel">Cancel</a>
          </div>
        </form>

      </div>
    }
  `,
})
export class JobApplyComponent implements OnInit {
  job: Job | null = null;
  alreadyApplied = false;
  loading = true;
  isSubmitting = false;
  submitted = false;

  experienceYears = 0;
  experienceMonths = 0;
  coverLetter = '';
  proposedRate = 0;

  get experienceText() {
    if (this.experienceYears === 0 && this.experienceMonths === 0) return 'No prior experience';
    const parts = [];
    if (this.experienceYears > 0) parts.push(`${this.experienceYears} year${this.experienceYears > 1 ? 's' : ''}`);
    if (this.experienceMonths > 0) parts.push(`${this.experienceMonths} month${this.experienceMonths > 1 ? 's' : ''}`);
    return parts.join(' and ') + ' of experience';
  }

  constructor(private route: ActivatedRoute, private router: Router, private auth: AuthService, private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user || user.userType !== 'employee') { this.router.navigate(['/dashboard']); return; }
    const jobId = this.route.snapshot.paramMap.get('id')!;
    this.fetchData(jobId);
  }

  async fetchData(jobId: string) {
    try {
      const user = this.auth.user()!;
      const [job, apps] = await Promise.all([
        this.api.getJob(jobId),
        this.api.getApplications({ employeeId: user.id }),
      ]);
      this.job = job;
      this.alreadyApplied = apps.some(a => {
        const aJobId = typeof a.jobId === 'string' ? a.jobId : a.jobId?._id;
        return aJobId === jobId;
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  async onSubmit() {
    this.submitted = true;
    if (this.coverLetter.length < 50 || this.proposedRate < 5) return;

    this.isSubmitting = true;
    const user = this.auth.user()!;
    const jobId = this.route.snapshot.paramMap.get('id')!;

    try {
      await this.api.createApplication({
        jobId,
        employeeId: user.id,
        coverLetter: this.coverLetter,
        proposedRate: this.proposedRate,
        experience: this.experienceText,
      });
      this.router.navigate(['/dashboard'], { queryParams: { applied: 'true' } });
    } catch (error: any) {
      alert(error?.error?.error || 'Failed to submit application');
      this.isSubmitting = false;
      this.cdr.markForCheck();
    }
  }
}