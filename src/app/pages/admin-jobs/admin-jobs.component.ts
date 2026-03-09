import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-jobs',
  standalone: true,
  imports: [FormsModule],
  template: `
    <!-- Filters -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div class="flex flex-col sm:flex-row gap-4">
        <div class="flex-1">
          <input
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearchChange()"
            type="text"
            placeholder="Search jobs by title..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <select
            [(ngModel)]="statusFilter"
            (ngModelChange)="loadJobs()"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Jobs Table -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      @if (loading) {
        <div class="flex items-center justify-center h-64">
          <div class="text-gray-500">Loading jobs...</div>
        </div>
      } @else {
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employer</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Apps</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              @for (job of jobs; track job._id || job.id) {
                <tr class="hover:bg-gray-50">
                  <td class="px-6 py-4">
                    <div>
                      <p class="text-sm font-medium text-gray-900">{{ job.title }}</p>
                      <p class="text-xs text-gray-500">{{ job.category }} &middot; {{ job.experience }}</p>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p class="text-sm text-gray-900">{{ job.employer?.name || '-' }}</p>
                      <p class="text-xs text-gray-500">{{ job.employer?.company || '-' }}</p>
                    </div>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <p class="text-sm text-gray-900">{{ formatBudget(job.budget) }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <p class="text-sm text-gray-900">{{ job.applicationsCount || 0 }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <span class="px-2 py-1 text-xs rounded-full font-medium"
                      [class]="job.status === 'active' ? 'bg-green-100 text-green-700' : job.status === 'completed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'">
                      {{ job.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <p class="text-sm text-gray-500">{{ formatDate(job.createdAt) }}</p>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center space-x-2">
                      <button
                        (click)="openEditModal(job)"
                        class="px-3 py-1 text-xs rounded-md font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                      >
                        Edit
                      </button>
                      @if (deletingJobId === (job._id || job.id)) {
                        <button
                          (click)="confirmDelete(job)"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
                        >
                          Confirm
                        </button>
                        <button
                          (click)="deletingJobId = null"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                        >
                          Cancel
                        </button>
                      } @else {
                        <button
                          (click)="deletingJobId = job._id || job.id"
                          class="px-3 py-1 text-xs rounded-md font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                        >
                          Delete
                        </button>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="7" class="px-6 py-12 text-center text-gray-500">
                    No jobs found
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
        <div class="px-6 py-3 border-t border-gray-200 bg-gray-50">
          <p class="text-sm text-gray-500">Showing {{ jobs.length }} jobs</p>
        </div>
      }
    </div>

    <!-- Edit Modal -->
    @if (editingJob) {
      <div class="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" (click)="closeEditModal()">
        <div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
          <div class="p-6 border-b border-gray-200">
            <h3 class="text-lg font-semibold text-gray-800">Edit Job</h3>
          </div>
          <div class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                [(ngModel)]="editForm.title"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                [(ngModel)]="editForm.description"
                rows="4"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              ></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Budget</label>
                <input
                  [(ngModel)]="editForm.budget"
                  type="number"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                <input
                  [(ngModel)]="editForm.duration"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  [(ngModel)]="editForm.status"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Experience</label>
                <select
                  [(ngModel)]="editForm.experience"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select
                  [(ngModel)]="editForm.location"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  <option value="remote">Remote</option>
                  <option value="onsite">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  [(ngModel)]="editForm.category"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
          <div class="p-6 border-t border-gray-200 flex justify-end space-x-3">
            <button
              (click)="closeEditModal()"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              (click)="saveEdit()"
              [disabled]="saving"
              class="px-4 py-2 text-sm font-medium text-white bg-[var(--primary)] rounded-lg hover:bg-[var(--primary-hover)] transition-colors disabled:opacity-50"
            >
              {{ saving ? 'Saving...' : 'Save Changes' }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class AdminJobsComponent implements OnInit {
  jobs: any[] = [];
  loading = true;
  searchQuery = '';
  statusFilter = 'all';
  deletingJobId: string | null = null;
  editingJob: any = null;
  saving = false;

  editForm = {
    title: '',
    description: '',
    budget: 0,
    duration: '',
    status: 'active',
    experience: 'entry',
    location: 'remote',
    category: '',
  };

  private searchTimeout: any = null;

  constructor(private api: ApiService, private auth: AuthService, private cdr: ChangeDetectorRef) {}

  async ngOnInit() {
    await this.loadJobs();
  }

  onSearchChange() {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => {
      this.loadJobs();
    }, 300);
  }

  async loadJobs() {
    this.loading = true;
    try {
      const user = this.auth.user();
      if (user) {
        this.jobs = await this.api.getAdminJobs(user.id, {
          search: this.searchQuery,
          status: this.statusFilter,
        });
      }
    } catch (err) {
      console.error('Failed to load jobs:', err);
    }
    this.loading = false;
    this.cdr.markForCheck();
  }

  openEditModal(job: any) {
    this.editingJob = job;
    this.editForm = {
      title: job.title || '',
      description: job.description || '',
      budget: job.budget || 0,
      duration: job.duration || '',
      status: job.status || 'active',
      experience: job.experience || 'entry',
      location: job.location || 'remote',
      category: job.category || '',
    };
  }

  closeEditModal() {
    this.editingJob = null;
  }

  async saveEdit() {
    if (!this.editingJob) return;
    this.saving = true;
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const jobId = this.editingJob._id || this.editingJob.id;
        const updatedJob = await this.api.updateAdminJob(adminUser.id, jobId, this.editForm);
        const idx = this.jobs.findIndex((j) => (j._id || j.id) === jobId);
        if (idx !== -1) {
          this.jobs[idx] = { ...this.jobs[idx], ...updatedJob };
        }
        this.closeEditModal();
      }
    } catch (err) {
      console.error('Failed to update job:', err);
    }
    this.saving = false;
    this.cdr.markForCheck();
  }

  async confirmDelete(job: any) {
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const jobId = job._id || job.id;
        await this.api.deleteAdminJob(adminUser.id, jobId);
        this.jobs = this.jobs.filter((j) => (j._id || j.id) !== jobId);
      }
    } catch (err) {
      console.error('Failed to delete job:', err);
    }
    this.deletingJobId = null;
    this.cdr.markForCheck();
  }

  formatBudget(budget: number): string {
    if (!budget) return '-';
    return '\u20B9' + budget.toLocaleString('en-IN');
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
