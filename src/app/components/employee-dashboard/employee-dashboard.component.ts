import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user.model';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';
import { ApiService } from '../../services/api.service';
import { StatsCardComponent } from '../stats-card/stats-card.component';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [RouterLink, StatsCardComponent],
  template: `
    <div class="space-y-6">
      <!-- Welcome Section -->
      <div>
        <h1 class="text-2xl font-bold text-[var(--foreground)]">
          Welcome back, {{ user.name }}!
        </h1>
        <p class="text-gray-500 mt-1">
          Here's what's happening with your freelance journey
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <app-stats-card title="Active Applications" [value]="activeApplications"
          description="Awaiting response"
          iconPath="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        <app-stats-card title="Completed Jobs" [value]="user.completedJobs || 0"
          [trendValue]="15" [trendPositive]="true"
          iconPath="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        <app-stats-card title="Total Earnings" [value]="'₹' + totalEarnings.toLocaleString()"
          [trendValue]="8" [trendPositive]="true"
          iconPath="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <app-stats-card title="Rating" [value]="user.rating || 'N/A'"
          description="Based on client reviews"
          iconPath="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </div>

      <!-- New Opportunities -->
      <div>
        <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">New Opportunities</h2>
        @if (recentJobs.length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            @for (job of recentJobs; track job._id) {
              <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
                <h3 class="font-medium text-[var(--foreground)] mb-2">{{ job.title }}</h3>
                <p class="text-sm text-gray-500 mb-3 line-clamp-2">{{ job.description }}</p>
                <div class="flex items-center justify-between mb-3">
                  <span class="text-sm font-medium text-[var(--foreground)]">₹{{ job.budget }}</span>
                  <span class="text-sm text-gray-500">{{ job.duration }}</span>
                </div>
                <a [routerLink]="['/jobs', job._id, 'apply']"
                  class="w-full block text-center py-2 px-4 text-white rounded-md text-sm font-medium transition-colors"
                  style="background-color: var(--primary)">
                  Quick Apply
                </a>
              </div>
            }
          </div>
        } @else {
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-8 text-center">
            <p class="text-gray-500 mb-4">No new opportunities at the moment</p>
            <a routerLink="/jobs" class="hover:underline font-medium" style="color: var(--primary)">Browse All Jobs</a>
          </div>
        }
      </div>

      <!-- Recent Applications -->
      <div>
        <h2 class="text-xl font-semibold text-[var(--foreground)] mb-4">Your Recent Applications</h2>
        <div class="space-y-3">
          @for (application of recentApplications; track application._id) {
            @if (getJobFromApp(application); as job) {
              <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
                <div class="flex justify-between items-start">
                  <div class="flex-1">
                    <h4 class="font-medium text-[var(--foreground)]">{{ job.title }}</h4>
                    <p class="text-sm text-gray-500 mt-1">
                      {{ job.company }} &bull; Applied {{ formatDateShort(application.appliedDate) }}
                    </p>
                  </div>
                  <span class="px-2 py-1 text-xs rounded-full"
                    [class]="getStatusClass(application.status)">
                    {{ capitalize(application.status) }}
                  </span>
                </div>
              </div>
            }
          }
          @if (applications.length === 0) {
            <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-8 text-center">
              <p class="text-gray-500">You haven't applied to any jobs yet</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class EmployeeDashboardComponent implements OnInit {
  @Input() user!: User;

  applications: Application[] = [];
  recentJobs: Job[] = [];
  loading = true;

  get activeApplications() {
    return this.applications.filter(a => a.status === 'pending').length;
  }

  get totalEarnings() {
    return this.applications
      .filter(a => a.status === 'accepted')
      .reduce((sum, a) => sum + a.proposedRate, 0);
  }

  get recentApplications() {
    return [...this.applications]
      .sort((a, b) => new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime())
      .slice(0, 5);
  }

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.fetchData();
  }

  async fetchData() {
    try {
      const apps = await this.api.getApplications({ employeeId: this.user.id });
      this.applications = apps;

      const appliedJobIds = apps.map(a => typeof a.jobId === 'string' ? a.jobId : a.jobId?._id);
      const allJobs = await this.api.getJobs({ status: 'active' });
      this.recentJobs = allJobs.filter(j => !appliedJobIds.includes(j._id)).slice(0, 3);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  getJobFromApp(app: Application): any {
    return typeof app.jobId === 'object' ? app.jobId : null;
  }

  formatDateShort(date: string): string {
    return new Date(date).toLocaleDateString('en-GB');
  }

  capitalize(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }
}
