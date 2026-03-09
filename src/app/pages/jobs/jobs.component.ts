import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Job } from '../../models/job.model';
import { Application } from '../../models/application.model';
import { FormatDatePipe } from '../../pipes/format-date.pipe';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [RouterLink, FormsModule, FormatDatePipe],
  template: `
    @if (loading) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else {
      <div class="space-y-6">
        <!-- Header -->
        <div>
          <h1 class="text-2xl font-bold text-[var(--foreground)]">Browse Jobs</h1>
          <p class="text-gray-500 mt-1">Find freelance opportunities that match your skills</p>
        </div>

        <!-- Filters -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label for="search" class="block text-sm font-medium text-[var(--foreground)] mb-1">Search jobs</label>
              <input type="text" id="search" [(ngModel)]="searchQuery"
                placeholder="Search by title, description, or company..."
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent" />
            </div>
            <div>
              <label for="category" class="block text-sm font-medium text-[var(--foreground)] mb-1">Category</label>
              <select id="category" [(ngModel)]="selectedCategory"
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent">
                @for (cat of availableCategories; track cat) {
                  <option [value]="cat">{{ cat === 'all' ? 'All Categories' : cat }}</option>
                }
              </select>
            </div>
          </div>
        </div>

        <!-- Results Summary -->
        <div class="text-sm text-gray-500">
          Showing {{ filteredJobs.length }} {{ filteredJobs.length === 1 ? 'job' : 'jobs' }}
          @if (selectedCategory !== 'all') { in {{ selectedCategory }} }
          @if (searchQuery) { matching "{{ searchQuery }}" }
        </div>

        <!-- Jobs Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @if (filteredJobs.length === 0) {
            <div class="col-span-full text-center py-12 bg-[var(--background)] border border-gray-200 rounded-lg">
              <p class="text-gray-500">
                {{ searchQuery || selectedCategory !== 'all'
                  ? 'No jobs found matching your criteria. Try adjusting your filters.'
                  : 'No active jobs available at the moment.' }}
              </p>
              <a routerLink="/my-applications" class="font-medium mt-4 inline-block hover:underline" style="color: var(--primary)">
                View Your Applications
              </a>
            </div>
          } @else {
            @for (job of filteredJobs; track job._id) {
              <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow flex flex-col">
                <!-- Job Header -->
                <div class="mb-4">
                  <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-semibold text-[var(--foreground)] line-clamp-2">{{ job.title }}</h3>
                    <span class="text-xs px-2 py-1 bg-gray-100 text-[var(--foreground)] rounded-full whitespace-nowrap ml-2">
                      {{ job.category }}
                    </span>
                  </div>
                  <p class="text-sm text-gray-500">{{ job.company }} &bull; {{ job.employerName }}</p>
                </div>

                <!-- Description -->
                <p class="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">{{ job.description }}</p>

                <!-- Job Details -->
                <div class="space-y-2 mb-4">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Budget</span>
                    <span class="font-semibold text-[var(--foreground)]">₹{{ job.budget }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Duration</span>
                    <span class="text-[var(--foreground)]">{{ job.duration }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-500">Experience</span>
                    <span class="text-[var(--foreground)] capitalize">{{ job.experienceLevel }}</span>
                  </div>
                </div>

                <!-- Footer -->
                <div class="border-t border-gray-200 pt-4">
                  <div class="flex justify-between items-center mb-3">
                    <span class="text-xs text-gray-500">Posted {{ job.postedDate | formatDate }}</span>
                    <span class="text-xs text-gray-500">
                      {{ job.applicationsCount }} {{ job.applicationsCount === 1 ? 'applicant' : 'applicants' }}
                    </span>
                  </div>

                  @if (appliedJobIds.includes(job._id)) {
                    <div class="w-full text-center py-2 px-4 bg-green-50 text-green-700 rounded-md border border-green-200">
                      Applied ✓
                    </div>
                  } @else {
                    <a [routerLink]="['/jobs', job._id, 'apply']"
                      class="w-full block text-center py-2 px-4 text-white rounded-md font-medium transition-colors"
                      style="background-color: var(--primary)">
                      Apply Now
                    </a>
                  }
                </div>
              </div>
            }
          }
        </div>
      </div>
    }
  `,
})
export class JobsComponent implements OnInit {
  jobs: Job[] = [];
  myApplications: Application[] = [];
  selectedCategory = 'all';
  searchQuery = '';
  loading = true;

  get appliedJobIds(): string[] {
    return this.myApplications.map(a => typeof a.jobId === 'string' ? a.jobId : a.jobId?._id);
  }

  get activeJobs() { return this.jobs.filter(j => j.status === 'active'); }

  get filteredJobs() {
    return this.activeJobs.filter(job => {
      const matchesCategory = this.selectedCategory === 'all' || job.category === this.selectedCategory;
      const q = this.searchQuery.toLowerCase();
      const matchesSearch = !q || job.title.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q) || job.company.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }

  get availableCategories() {
    return ['all', ...Array.from(new Set(this.activeJobs.map(j => j.category)))];
  }

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    const user = this.auth.user();
    if (!user || user.userType !== 'employee') {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.fetchData();
  }

  async fetchData() {
    try {
      const user = this.auth.user()!;
      const [jobs, apps] = await Promise.all([
        this.api.getJobs({ status: 'active' }),
        this.api.getApplications({ employeeId: user.id }),
      ]);
      this.jobs = jobs;
      this.myApplications = apps;
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }
}
