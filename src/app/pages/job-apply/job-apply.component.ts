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
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else if (!job) {
      <div class="text-center py-12">
        <p class="text-gray-500 mb-4">Job not found</p>
        <a routerLink="/jobs" class="hover:underline" style="color: var(--primary)">Back to Browse Jobs</a>
      </div>
    } @else if (job.status !== 'active') {
      <div class="text-center py-12">
        <p class="text-gray-500 mb-4">This job is no longer accepting applications</p>
        <a routerLink="/jobs" class="hover:underline" style="color: var(--primary)">Back to Browse Jobs</a>
      </div>
    } @else if (alreadyApplied) {
      <div class="text-center py-12">
        <p class="text-gray-500 mb-4">You have already applied to this job</p>
        <a routerLink="/dashboard" class="hover:underline" style="color: var(--primary)">Back to Dashboard</a>
      </div>
    } @else {
      <div class="max-w-3xl mx-auto space-y-6">
        <!-- Header -->
        <div>
          <a routerLink="/jobs" class="text-sm text-gray-500 hover:text-[var(--foreground)] mb-2 inline-block">← Back to Browse Jobs</a>
          <h1 class="text-2xl font-bold text-[var(--foreground)]">Apply to Job</h1>
        </div>

        <!-- Job Details -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
          <div class="mb-4">
            <h2 class="text-xl font-semibold text-[var(--foreground)] mb-2">{{ job.title }}</h2>
            <p class="text-gray-500">{{ job.company }} &bull; {{ job.employerName }}</p>
          </div>
          <p class="text-gray-600 mb-4">{{ job.description }}</p>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p class="text-gray-500">Budget</p>
              <p class="font-semibold text-[var(--foreground)]">₹{{ job.budget }}</p>
            </div>
            <div>
              <p class="text-gray-500">Duration</p>
              <p class="text-[var(--foreground)]">{{ job.duration }}</p>
            </div>
            <div>
              <p class="text-gray-500">Experience</p>
              <p class="text-[var(--foreground)] capitalize">{{ job.experienceLevel }}</p>
            </div>
            <div>
              <p class="text-gray-500">Posted</p>
              <p class="text-[var(--foreground)]">{{ job.postedDate | formatDate }}</p>
            </div>
          </div>
        </div>

        <!-- Application Form -->
        <form (ngSubmit)="onSubmit()" class="space-y-6">
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
            <h3 class="text-lg font-semibold text-[var(--foreground)] mb-4">Your Application</h3>

            <!-- Experience -->
            <div class="mb-6">
              <label class="block text-sm font-medium text-[var(--foreground)] mb-2">Experience in {{ job.category }}</label>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label for="experienceYears" class="block text-sm text-gray-500 mb-1">Years</label>
                  <input [(ngModel)]="experienceYears" name="experienceYears" type="number" id="experienceYears" min="0" max="50"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent" />
                </div>
                <div>
                  <label for="experienceMonths" class="block text-sm text-gray-500 mb-1">Months</label>
                  <input [(ngModel)]="experienceMonths" name="experienceMonths" type="number" id="experienceMonths" min="0" max="11"
                    class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent" />
                </div>
              </div>
              <p class="mt-2 text-sm text-gray-500">{{ experienceText }}</p>
            </div>

            <!-- Cover Letter -->
            <div class="mb-6">
              <label for="coverLetter" class="block text-sm font-medium text-[var(--foreground)] mb-1">Cover Letter</label>
              <textarea [(ngModel)]="coverLetter" name="coverLetter" id="coverLetter" rows="6"
                placeholder="Explain why you're the perfect fit for this job..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent resize-none"></textarea>
              @if (submitted && coverLetter.length < 50) {
                <p class="mt-1 text-sm text-red-500">Cover letter must be at least 50 characters</p>
              }
              <p class="mt-1 text-sm text-gray-500">{{ coverLetter.length }}/1000 characters</p>
            </div>

            <!-- Proposed Rate -->
            <div>
              <label for="proposedRate" class="block text-sm font-medium text-[var(--foreground)] mb-1">Proposed Rate (₹)</label>
              <input [(ngModel)]="proposedRate" name="proposedRate" type="number" id="proposedRate" min="5" max="1000000"
                [placeholder]="'Budget: ₹' + job.budget"
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent" />
              @if (submitted && proposedRate < 5) {
                <p class="mt-1 text-sm text-red-500">Proposed rate must be at least ₹5</p>
              }
              <p class="mt-1 text-sm text-gray-500">The employer's budget for this job is ₹{{ job.budget }}</p>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="flex gap-3">
            <button type="submit" [disabled]="isSubmitting"
              class="flex-1 py-2 px-4 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              style="background-color: var(--primary)">
              {{ isSubmitting ? 'Submitting Application...' : 'Apply Now' }}
            </button>
            <a routerLink="/jobs"
              class="px-4 py-2 border border-gray-300 text-[var(--foreground)] rounded-md font-medium hover:bg-gray-50 transition-colors flex items-center">
              Cancel
            </a>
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
    if (!user || user.userType !== 'employee') {
      this.router.navigate(['/dashboard']);
      return;
    }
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
