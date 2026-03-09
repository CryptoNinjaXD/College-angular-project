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
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else {
      <div class="space-y-6">
        <!-- Header -->
        <div>
          <h1 class="text-2xl font-bold text-[var(--foreground)]">My Applications</h1>
          <p class="text-gray-500 mt-1">Track the status of your job applications</p>
        </div>

        <!-- Stats Overview -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
            <p class="text-sm text-gray-500 mb-1">Total Applications</p>
            <p class="text-2xl font-bold text-[var(--foreground)]">{{ applications.length }}</p>
          </div>
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
            <p class="text-sm text-gray-500 mb-1">Pending Review</p>
            <p class="text-2xl font-bold text-yellow-600">{{ pendingCount }}</p>
          </div>
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
            <p class="text-sm text-gray-500 mb-1">Accepted</p>
            <p class="text-2xl font-bold text-green-600">{{ acceptedCount }}</p>
          </div>
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
            <p class="text-sm text-gray-500 mb-1">Rejected</p>
            <p class="text-2xl font-bold text-red-600">{{ rejectedCount }}</p>
          </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-4 border-b border-gray-200">
          @for (tab of tabs; track tab.value) {
            <button (click)="activeTab = tab.value"
              class="pb-2 px-1 transition-colors"
              [class.border-b-2]="activeTab === tab.value"
              [class.font-medium]="activeTab === tab.value"
              [class.text-gray-500]="activeTab !== tab.value"
              [style.border-color]="activeTab === tab.value ? 'var(--foreground)' : ''"
              [style.color]="activeTab === tab.value ? 'var(--foreground)' : ''">
              {{ tab.label }} ({{ tab.count }})
            </button>
          }
        </div>

        <!-- Applications List -->
        <div class="space-y-4">
          @if (sortedApplications.length === 0) {
            <div class="text-center py-12 bg-[var(--background)] border border-gray-200 rounded-lg">
              <p class="text-gray-500">
                {{ activeTab === 'all' ? "You haven't applied to any jobs yet" : 'No ' + activeTab + ' applications' }}
              </p>
            </div>
          } @else {
            @for (application of sortedApplications; track application._id) {
              @if (getJob(application); as job) {
                <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
                  <!-- Application Header -->
                  <div class="flex justify-between items-start mb-4">
                    <div class="flex-1">
                      <h3 class="text-lg font-semibold text-[var(--foreground)] mb-1">{{ job.title }}</h3>
                      <p class="text-sm text-gray-500">{{ job.company }} &bull; {{ job.employerName }}</p>
                      <p class="text-sm text-gray-500 mt-1">Applied {{ application.appliedDate | formatDate }}</p>
                    </div>
                    <div class="text-right">
                      <span class="inline-block px-3 py-1 text-sm rounded-full"
                        [class]="getStatusClass(application.status)">
                        {{ capitalize(application.status) }}
                      </span>
                      <p class="text-lg font-semibold text-[var(--foreground)] mt-2">₹{{ application.proposedRate }}</p>
                    </div>
                  </div>

                  <!-- Job Details -->
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                    <div>
                      <p class="text-gray-500">Category</p>
                      <p class="text-[var(--foreground)]">{{ job.category }}</p>
                    </div>
                    <div>
                      <p class="text-gray-500">Budget</p>
                      <p class="text-[var(--foreground)]">₹{{ job.budget }}</p>
                    </div>
                    <div>
                      <p class="text-gray-500">Duration</p>
                      <p class="text-[var(--foreground)]">{{ job.duration }}</p>
                    </div>
                    <div>
                      <p class="text-gray-500">Experience</p>
                      <p class="text-[var(--foreground)] capitalize">{{ job.experienceLevel }}</p>
                    </div>
                  </div>

                  <!-- Application Details -->
                  <div class="border-t border-gray-200 pt-4 space-y-3">
                    @if (application.experience) {
                      <div>
                        <h4 class="text-sm font-medium text-gray-500 mb-1">Your Experience</h4>
                        <p class="text-sm text-[var(--foreground)]">{{ application.experience }}</p>
                      </div>
                    }
                    <div>
                      <h4 class="text-sm font-medium text-gray-500 mb-1">Your Cover Letter</h4>
                      <p class="text-sm text-[var(--foreground)]">{{ application.coverLetter }}</p>
                    </div>

                    @if (application.status === 'accepted') {
                      <div class="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                        <p class="text-sm text-green-700">
                          Congratulations! Your application has been accepted. The employer will contact you with next steps.
                        </p>
                      </div>
                    }
                    @if (application.status === 'rejected') {
                      <div class="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                        <p class="text-sm text-red-700">
                          Unfortunately, your application was not selected for this job. Keep applying to other opportunities!
                        </p>
                      </div>
                    }
                  </div>
                </div>
              }
            }
          }
        </div>
      </div>
    }
  `,
})
export class MyApplicationsComponent implements OnInit {
  applications: Application[] = [];
  loading = true;
  activeTab: TabType = 'all';

  get pendingCount() { return this.applications.filter(a => a.status === 'pending').length; }
  get acceptedCount() { return this.applications.filter(a => a.status === 'accepted').length; }
  get rejectedCount() { return this.applications.filter(a => a.status === 'rejected').length; }

  get tabs() {
    return [
      { value: 'all' as TabType, label: 'All', count: this.applications.length },
      { value: 'pending' as TabType, label: 'Pending', count: this.pendingCount },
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
    if (!user || user.userType !== 'employee') {
      this.router.navigate(['/dashboard']);
      return;
    }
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

  getJob(app: Application): any {
    return typeof app.jobId === 'object' ? app.jobId : null;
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
