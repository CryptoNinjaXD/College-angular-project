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
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else {
      <div class="space-y-6">
        <div class="flex justify-between items-center">
          <h1 class="text-2xl font-bold text-[var(--foreground)]">My Jobs</h1>
          <a routerLink="/post-job"
            class="px-4 py-2 text-white rounded-md font-medium transition-colors"
            style="background-color: var(--primary)">
            Post New Job
          </a>
        </div>

        <!-- Active Jobs -->
        <div>
          <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">
            Active Jobs ({{ activeJobs.length }})
          </h2>
          <div class="grid gap-4">
            @for (job of activeJobs; track job._id) {
              <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div class="flex justify-between items-start mb-3">
                  <div class="flex-1">
                    <h3 class="text-lg font-semibold text-[var(--foreground)] mb-2">{{ job.title }}</h3>
                    <p class="text-gray-500 text-sm mb-3 line-clamp-2">{{ job.description }}</p>
                  </div>
                  <span class="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Active</span>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 text-sm">
                  <div>
                    <p class="text-gray-500">Applications</p>
                    <p class="font-medium text-[var(--foreground)]">{{ job.applicationsCount }}</p>
                  </div>
                  <div>
                    <p class="text-gray-500">Budget</p>
                    <p class="font-medium text-[var(--foreground)]">₹{{ job.budget }}</p>
                  </div>
                  <div>
                    <p class="text-gray-500">Posted</p>
                    <p class="font-medium text-[var(--foreground)]">{{ job.postedDate | formatDate }}</p>
                  </div>
                </div>
                <div class="flex gap-2">
                  <a [routerLink]="['/jobs', job._id]"
                    class="px-4 py-2 text-white rounded-md text-sm font-medium transition-colors"
                    style="background-color: var(--primary)">
                    View Applications
                  </a>
                  <button (click)="handleCloseJob(job._id)"
                    class="px-4 py-2 border border-red-500/50 text-red-600 rounded-md text-sm font-medium hover:bg-red-500/10 transition-colors">
                    Close Job
                  </button>
                </div>
              </div>
            }
            @if (activeJobs.length === 0) {
              <div class="text-center py-8 bg-[var(--background)] border border-gray-200 rounded-lg">
                <p class="text-gray-500">No active jobs. Post your first job to get started!</p>
              </div>
            }
          </div>
        </div>

        <!-- Closed Jobs -->
        @if (closedJobs.length > 0) {
          <div>
            <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">
              Closed Jobs ({{ closedJobs.length }})
            </h2>
            <div class="grid gap-4">
              @for (job of closedJobs; track job._id) {
                <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6 opacity-75">
                  <div class="flex justify-between items-start mb-3">
                    <div class="flex-1">
                      <h3 class="text-lg font-semibold text-[var(--foreground)] mb-2">{{ job.title }}</h3>
                      <p class="text-gray-500 text-sm mb-3 line-clamp-2">{{ job.description }}</p>
                    </div>
                    <span class="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                      {{ job.status === 'completed' ? 'Completed' : 'Closed' }}
                    </span>
                  </div>
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p class="text-gray-500">Applications</p>
                      <p class="font-medium text-[var(--foreground)]">{{ job.applicationsCount }}</p>
                    </div>
                    <div>
                      <p class="text-gray-500">Budget</p>
                      <p class="font-medium text-[var(--foreground)]">₹{{ job.budget }}</p>
                    </div>
                    <div>
                      <p class="text-gray-500">Posted</p>
                      <p class="font-medium text-[var(--foreground)]">{{ job.postedDate | formatDate }}</p>
                    </div>
                    <div class="md:text-right">
                      <p class="text-gray-500">&nbsp;</p>
                      <a [routerLink]="['/jobs', job._id]"
                        class="text-sm text-[var(--foreground)] hover:underline inline-block font-medium">
                        View Details →
                      </a>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        }
      </div>

      <!-- Confirmation Dialog -->
      @if (confirmDialog.isOpen) {
        <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div class="bg-[var(--background)] border border-gray-300 rounded-lg p-6 max-w-md w-full">
            <h3 class="text-lg font-semibold text-[var(--foreground)] mb-3">Close Job</h3>
            <p class="text-gray-600 mb-6">
              Are you sure you want to close this job? This action cannot be undone and the job will no longer accept applications.
            </p>
            <div class="flex gap-3 justify-end">
              <button (click)="cancelCloseJob()"
                class="px-4 py-2 border border-gray-300 text-[var(--foreground)] rounded-md font-medium hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button (click)="confirmCloseJob()"
                class="px-4 py-2 bg-red-600 text-white rounded-md font-medium hover:bg-red-700 transition-colors">
                Yes, Close Job
              </button>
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
  get closedJobs() { return this.jobs.filter(j => j.status === 'closed' || j.status === 'completed'); }

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user || user.userType !== 'employer') {
      this.router.navigate(['/dashboard']);
      return;
    }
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
