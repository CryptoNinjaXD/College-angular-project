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
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else if (!job) {
      <div class="text-center py-12">
        <p class="text-gray-500 mb-4">Job not found</p>
        <a routerLink="/my-jobs" class="text-[var(--foreground)] hover:underline">Back to My Jobs</a>
      </div>
    } @else {
      <div class="space-y-6">
        <!-- Success Message -->
        @if (successMessage) {
          <div class="bg-green-50 border border-green-200 rounded-md p-4">
            <p class="text-green-700">{{ successMessage }}</p>
          </div>
        }

        <!-- Header -->
        <div class="flex justify-between items-start">
          <div>
            <a routerLink="/my-jobs" class="text-sm text-gray-500 hover:text-[var(--foreground)] mb-2 inline-block">
              ← Back to My Jobs
            </a>
            <h1 class="text-2xl font-bold text-[var(--foreground)]">{{ job.title }}</h1>
            <p class="text-gray-500 mt-1">Posted on {{ job.postedDate | formatDate }}</p>
          </div>
          @if (job.status === 'active') {
            <button (click)="showCloseConfirmation = true" [disabled]="isClosing"
              class="px-4 py-2 border border-red-500/50 text-red-600 rounded-md text-sm font-medium hover:bg-red-500/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {{ isClosing ? 'Closing...' : 'Close Job' }}
            </button>
          } @else {
            <span class="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-800">Closed</span>
          }
        </div>

        <!-- Job Details -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
          <h2 class="text-lg font-semibold text-[var(--foreground)] mb-4">Job Details</h2>
          <div class="space-y-4">
            <div>
              <h3 class="text-sm font-medium text-gray-500 mb-1">Description</h3>
              <p class="text-[var(--foreground)]">{{ job.description }}</p>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <h3 class="text-sm font-medium text-gray-500 mb-1">Category</h3>
                <p class="text-[var(--foreground)]">{{ job.category }}</p>
              </div>
              <div>
                <h3 class="text-sm font-medium text-gray-500 mb-1">Budget</h3>
                <p class="text-[var(--foreground)] font-semibold">₹{{ job.budget }}</p>
              </div>
              <div>
                <h3 class="text-sm font-medium text-gray-500 mb-1">Duration</h3>
                <p class="text-[var(--foreground)]">{{ job.duration }}</p>
              </div>
              <div>
                <h3 class="text-sm font-medium text-gray-500 mb-1">Experience Level</h3>
                <p class="text-[var(--foreground)] capitalize">{{ job.experienceLevel }}</p>
              </div>
              <div>
                <h3 class="text-sm font-medium text-gray-500 mb-1">Applications</h3>
                <p class="text-[var(--foreground)]">{{ applicationsList.length }} total</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Applications -->
        <div>
          <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">
            Applications ({{ applicationsList.length }})
          </h2>

          @if (job.status === 'closed') {
            <div class="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
              <p class="text-sm text-yellow-700">This job is closed. You can no longer accept or reject applications.</p>
            </div>
          }

          <!-- Tabs -->
          <div class="flex gap-4 mb-6 border-b border-gray-200">
            @for (tab of tabs; track tab.value) {
              <button (click)="activeTab = tab.value"
                class="pb-2 px-1 transition-colors"
                [class.border-b-2]="activeTab === tab.value"
                [class.border-[var(--foreground)]]="activeTab === tab.value"
                [class.text-[var(--foreground)]]="activeTab === tab.value"
                [class.font-medium]="activeTab === tab.value"
                [class.text-gray-500]="activeTab !== tab.value">
                {{ tab.label }} ({{ tab.count }})
              </button>
            }
          </div>

          <!-- Applications List -->
          <div class="space-y-4">
            @if (filteredApplications.length === 0) {
              <div class="text-center py-8 bg-[var(--background)] border border-gray-200 rounded-lg">
                <p class="text-gray-500">
                  {{ activeTab === 'all' ? 'No applications yet' : 'No ' + activeTab + ' applications' }}
                </p>
              </div>
            } @else {
              @for (application of filteredApplications; track application._id) {
                <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
                  <div class="flex justify-between items-start mb-4">
                    <div>
                      <h3 class="text-lg font-semibold text-[var(--foreground)]">{{ application.employeeName }}</h3>
                      <p class="text-sm text-gray-500">
                        {{ application.employeeEmail }} &bull; {{ application.employeeUniversity }}
                      </p>
                      <p class="text-sm text-gray-500 mt-1">Applied {{ application.appliedDate | formatDate }}</p>
                    </div>
                    <div class="text-right">
                      <p class="text-lg font-semibold text-[var(--foreground)]">₹{{ application.proposedRate }}</p>
                      <span class="inline-block mt-1 px-2 py-1 text-xs rounded-full"
                        [class]="getStatusClass(application.status)">
                        {{ capitalize(application.status) }}
                      </span>
                    </div>
                  </div>

                  <div class="space-y-3">
                    @if (application.experience) {
                      <div>
                        <h4 class="text-sm font-medium text-gray-500 mb-1">Experience</h4>
                        <p class="text-sm text-[var(--foreground)]">{{ application.experience }}</p>
                      </div>
                    }
                    <div>
                      <h4 class="text-sm font-medium text-gray-500 mb-1">Cover Letter</h4>
                      <p class="text-sm text-[var(--foreground)]">{{ application.coverLetter }}</p>
                    </div>
                  </div>

                  @if (application.status === 'pending' && job.status === 'active') {
                    <div class="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                      <button (click)="handleStatusUpdate(application._id, 'accepted')"
                        [disabled]="processingId === application._id"
                        class="px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {{ processingId === application._id ? 'Processing...' : 'Accept Application' }}
                      </button>
                      <button (click)="handleStatusUpdate(application._id, 'rejected')"
                        [disabled]="processingId === application._id"
                        class="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {{ processingId === application._id ? 'Processing...' : 'Reject Application' }}
                      </button>
                    </div>
                  }
                </div>
              }
            }
          </div>
        </div>

        <!-- Close Confirmation Dialog -->
        @if (showCloseConfirmation) {
          <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div class="bg-[var(--background)] border border-gray-300 rounded-lg p-6 max-w-md w-full">
              <h3 class="text-lg font-semibold text-[var(--foreground)] mb-3">Close Job</h3>
              <p class="text-gray-600 mb-6">
                Are you sure you want to close this job? This action cannot be undone and the job will no longer accept applications.
              </p>
              <div class="flex gap-3 justify-end">
                <button (click)="showCloseConfirmation = false"
                  class="px-4 py-2 border border-gray-300 text-[var(--foreground)] rounded-md font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button (click)="handleCloseJob()" [disabled]="isClosing"
                  class="px-4 py-2 bg-red-600 text-white rounded-md font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {{ isClosing ? 'Closing...' : 'Yes, Close Job' }}
                </button>
              </div>
            </div>
          </div>
        }
      </div>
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
      { value: 'all' as TabType, label: 'All', count: this.applicationsList.length },
      { value: 'pending' as TabType, label: 'Pending', count: this.applicationsList.filter(a => a.status === 'pending').length },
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
    } catch (error) {
      console.error('Error updating application:', error);
    }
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
    } catch (error) {
      console.error('Error closing job:', error);
    }
    this.isClosing = false;
    this.showCloseConfirmation = false;
    this.cdr.markForCheck();
  }

  capitalize(s: string) { return s.charAt(0).toUpperCase() + s.slice(1); }

  getStatusClass(status: string) {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}
