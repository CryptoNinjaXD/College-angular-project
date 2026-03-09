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
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else {
      <div class="space-y-6">
        <!-- Welcome Section -->
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-2xl font-bold text-[var(--foreground)]">
              Welcome back, {{ user.name }}!
            </h1>
            <p class="text-gray-500 mt-1">
              Manage your jobs and find talented employees
            </p>
          </div>
          <a routerLink="/post-job"
            class="px-4 py-2 text-white rounded-md font-medium transition-colors"
            style="background-color: var(--primary)">
            Post New Job
          </a>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <app-stats-card title="Active Jobs" [value]="activeJobsCount"
            description="Currently hiring"
            iconPath="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          <app-stats-card title="Total Applications" [value]="totalApplications"
            description="Across all jobs" [trendValue]="25" [trendPositive]="true"
            iconPath="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          <app-stats-card title="Employees Hired" [value]="user.totalHired || 0"
            [trendValue]="10" [trendPositive]="true"
            iconPath="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          <app-stats-card title="Total Spent" [value]="'₹' + totalSpent.toLocaleString()"
            description="On completed jobs"
            iconPath="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </div>

        <!-- Active Jobs -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-[var(--foreground)] mb-4">Your Active Jobs</h3>
          <div class="space-y-4">
            @for (job of activeJobs; track job._id) {
              <div class="border-b border-gray-200 pb-4 last:border-0">
                <div class="flex justify-between items-start mb-2">
                  <h4 class="font-medium text-[var(--foreground)]">{{ job.title }}</h4>
                  <span class="text-sm px-2 py-1 bg-green-100 text-green-800 rounded-full">Active</span>
                </div>
                <p class="text-sm text-gray-500 mb-3">{{ job.description }}</p>
                <div class="flex items-center justify-between text-sm">
                  <div class="flex gap-4">
                    <span class="text-gray-500">
                      <strong class="text-[var(--foreground)]">{{ job.applicationsCount }}</strong> applications
                    </span>
                    <span class="text-gray-500">
                      Budget: <strong class="text-[var(--foreground)]">₹{{ job.budget }}</strong>
                    </span>
                  </div>
                  <a [routerLink]="['/jobs', job._id]" class="hover:underline" style="color: var(--primary)">
                    View Details →
                  </a>
                </div>
              </div>
            }
            @if (activeJobs.length === 0) {
              <p class="text-gray-500 text-sm">No active jobs. Post a new job to get started!</p>
            }
          </div>
        </div>

        <!-- Recent Applications to Review -->
        <div>
          <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">Recent Applications to Review</h2>
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg overflow-hidden">
            <table class="w-full">
              <thead>
                <tr class="border-b border-gray-200">
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Proposed Rate</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                @for (app of recentApplications; track app._id) {
                  <tr>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="text-sm font-medium text-[var(--foreground)]">{{ app.employeeName }}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="text-sm text-gray-600">{{ getJobTitle(app) }}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="text-sm text-[var(--foreground)]">₹{{ app.proposedRate }}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <div class="text-sm text-gray-500">{{ app.appliedDate | formatDate }}</div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap">
                      <a [routerLink]="['/jobs', getJobId(app)]" class="text-sm hover:underline" style="color: var(--primary)">
                        Review →
                      </a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
            @if (recentApplications.length === 0) {
              <div class="px-6 py-8 text-center text-gray-500">
                No pending applications to review
              </div>
            }
          </div>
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
