import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-jobs',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    /* ── HEADER ── */
    .page-header { margin-bottom: 1.75rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── FILTERS ── */
    .filters {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.1rem 1.5rem;
      display: flex; gap: 1rem; margin-bottom: 1.25rem; flex-wrap: wrap;
    }
    .filter-field { flex: 1; min-width: 180px; }
    input[type=text], input[type=number], select, textarea {
      width: 100%; padding: 0.6rem 0.85rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      outline: none; box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input:focus, select:focus, textarea:focus {
      border-color: #e85d2f; box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #ccc; font-weight: 300; }
    textarea { resize: none; }

    /* ── TABLE PANEL ── */
    .panel {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; overflow: hidden;
    }
    .loading {
      display: flex; align-items: center; justify-content: center;
      height: 16rem; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    thead tr { background: #fafaf9; border-bottom: 1px solid #f3f1ed; }
    th {
      padding: 0.85rem 1.25rem; text-align: left;
      font-size: 0.7rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.08em; white-space: nowrap;
    }
    tbody tr { border-bottom: 1px solid #f7f5f0; transition: background 0.15s; }
    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: #fafaf9; }
    td { padding: 0.95rem 1.25rem; vertical-align: middle; }

    /* cells */
    .job-title-text { font-size: 0.85rem; font-weight: 500; color: #111; margin-bottom: 0.1rem; }
    .job-sub  { font-size: 0.75rem; color: #bbb; font-weight: 300; }
    .emp-name { font-size: 0.85rem; font-weight: 400; color: #333; margin-bottom: 0.1rem; }
    .emp-co   { font-size: 0.75rem; color: #bbb; font-weight: 300; }
    .td-budget { font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700; color: #111; }
    .td-apps   { font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700; color: #111; }
    .td-date   { font-size: 0.78rem; color: #bbb; font-weight: 300; white-space: nowrap; }

    /* badges */
    .badge {
      display: inline-block; font-size: 0.68rem; font-weight: 600;
      padding: 0.22rem 0.6rem; border-radius: 100px; white-space: nowrap;
      text-transform: capitalize;
    }
    .badge-active    { background: #dcfce7; color: #166534; }
    .badge-completed { background: #dbeafe; color: #1e40af; }
    .badge-closed    { background: #f3f4f6; color: #6b7280; }

    /* action buttons */
    .actions-cell { display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap; }
    .btn-edit {
      font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      background: #dbeafe; color: #1e40af;
      font-family: 'DM Sans', sans-serif; transition: opacity 0.2s;
    }
    .btn-edit:hover { opacity: 0.75; }
    .btn-delete {
      font-size: 0.75rem; font-weight: 600; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      background: #fee2e2; color: #991b1b;
      font-family: 'DM Sans', sans-serif; transition: opacity 0.2s;
    }
    .btn-delete:hover { opacity: 0.75; }
    .btn-confirm {
      font-size: 0.75rem; font-weight: 700; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: none; cursor: pointer;
      background: #e85d2f; color: #fff;
      font-family: 'Syne', sans-serif; transition: opacity 0.2s;
    }
    .btn-cancel-sm {
      font-size: 0.75rem; font-weight: 500; padding: 0.3rem 0.7rem;
      border-radius: 100px; border: 1.5px solid #e5e2db;
      background: transparent; color: #888; cursor: pointer;
      font-family: 'DM Sans', sans-serif; transition: border-color 0.2s;
    }
    .btn-cancel-sm:hover { border-color: #111; color: #111; }

    /* footer */
    .table-footer {
      padding: 0.85rem 1.5rem; border-top: 1px solid #f3f1ed;
      background: #fafaf9; font-size: 0.78rem; color: #bbb; font-weight: 300;
    }
    .empty-row td {
      text-align: center; padding: 4rem 1rem;
      color: #ccc; font-size: 0.88rem; font-weight: 300;
    }

    /* ── MODAL ── */
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.4); backdrop-filter: blur(4px);
      display: flex; align-items: center; justify-content: center;
      z-index: 50; padding: 1.5rem;
      animation: fadeIn 0.2s ease both;
    }
    .modal {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; width: 100%; max-width: 580px;
      max-height: 90vh; overflow-y: auto;
      box-shadow: 0 20px 60px rgba(0,0,0,0.15);
      animation: fadeUp 0.25s ease both;
    }
    .modal-head {
      padding: 1.5rem 1.75rem; border-bottom: 1px solid #f3f1ed;
      display: flex; justify-content: space-between; align-items: center;
    }
    .modal-head h3 {
      font-family: 'Syne', sans-serif; font-size: 1.05rem;
      font-weight: 800; color: #111; margin: 0;
    }
    .modal-body { padding: 1.5rem 1.75rem; display: flex; flex-direction: column; gap: 1.1rem; }
    .modal-foot {
      padding: 1.25rem 1.75rem; border-top: 1px solid #f3f1ed;
      display: flex; justify-content: flex-end; gap: 0.75rem;
    }

    .field-label {
      display: block; font-size: 0.75rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.4rem;
    }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

    .btn-save {
      padding: 0.65rem 1.5rem; border-radius: 100px;
      background: #e85d2f; color: #fff; border: none;
      font-family: 'Syne', sans-serif; font-size: 0.88rem; font-weight: 700;
      cursor: pointer; transition: opacity 0.2s;
    }
    .btn-save:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-cancel-modal {
      padding: 0.65rem 1.25rem; border-radius: 100px;
      border: 1.5px solid #e5e2db; background: transparent;
      color: #888; font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      cursor: pointer; transition: border-color 0.2s, color 0.2s;
    }
    .btn-cancel-modal:hover { border-color: #111; color: #111; }

    @keyframes fadeUp  { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }

    @media (max-width: 640px) {
      .filters { flex-direction: column; }
      .grid-2  { grid-template-columns: 1fr; }
    }
  `],
  template: `
    <!-- Header -->
    <div class="page-header">
      <h1>Jobs</h1>
      <p>Manage all job postings on the platform</p>
    </div>

    <!-- Filters -->
    <div class="filters">
      <div class="filter-field">
        <input [(ngModel)]="searchQuery" (ngModelChange)="onSearchChange()"
          type="text" placeholder="Search jobs by title..." />
      </div>
      <div class="filter-field" style="flex:0;min-width:160px">
        <select [(ngModel)]="statusFilter" (ngModelChange)="loadJobs()">
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="closed">Closed</option>
        </select>
      </div>
    </div>

    <!-- Table -->
    <div class="panel">
      @if (loading) {
        <div class="loading">Loading jobs...</div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Job</th>
                <th>Employer</th>
                <th>Budget</th>
                <th>Apps</th>
                <th>Status</th>
                <th>Posted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (job of jobs; track job._id || job.id) {
                <tr>
                  <td>
                    <div class="job-title-text">{{ job.title }}</div>
                    <div class="job-sub">{{ job.category }}{{ job.experience ? ' · ' + job.experience : '' }}</div>
                  </td>
                  <td>
                    <div class="emp-name">{{ job.employer?.name || '—' }}</div>
                    <div class="emp-co">{{ job.employer?.company || '—' }}</div>
                  </td>
                  <td><span class="td-budget">{{ formatBudget(job.budget) }}</span></td>
                  <td><span class="td-apps">{{ job.applicationsCount || 0 }}</span></td>
                  <td>
                    <span class="badge"
                      [class]="job.status === 'active' ? 'badge-active' : job.status === 'completed' ? 'badge-completed' : 'badge-closed'">
                      {{ job.status }}
                    </span>
                  </td>
                  <td><span class="td-date">{{ formatDate(job.createdAt) }}</span></td>
                  <td>
                    <div class="actions-cell">
                      <button class="btn-edit" (click)="openEditModal(job)">Edit</button>
                      @if (deletingJobId === (job._id || job.id)) {
                        <button class="btn-confirm" (click)="confirmDelete(job)">Confirm</button>
                        <button class="btn-cancel-sm" (click)="deletingJobId = null">Cancel</button>
                      } @else {
                        <button class="btn-delete" (click)="deletingJobId = job._id || job.id">Delete</button>
                      }
                    </div>
                  </td>
                </tr>
              } @empty {
                <tr class="empty-row"><td colspan="7">No jobs found</td></tr>
              }
            </tbody>
          </table>
        </div>
        <div class="table-footer">Showing {{ jobs.length }} job{{ jobs.length === 1 ? '' : 's' }}</div>
      }
    </div>

    <!-- Edit Modal -->
    @if (editingJob) {
      <div class="overlay" (click)="closeEditModal()">
        <div class="modal" (click)="$event.stopPropagation()">

          <div class="modal-head">
            <h3>Edit Job</h3>
          </div>

          <div class="modal-body">
            <div>
              <label class="field-label">Title</label>
              <input [(ngModel)]="editForm.title" type="text" />
            </div>
            <div>
              <label class="field-label">Description</label>
              <textarea [(ngModel)]="editForm.description" rows="4"></textarea>
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label">Budget (₹)</label>
                <input [(ngModel)]="editForm.budget" type="number" />
              </div>
              <div>
                <label class="field-label">Duration</label>
                <input [(ngModel)]="editForm.duration" type="text" placeholder="e.g. 2 weeks" />
              </div>
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label">Status</label>
                <select [(ngModel)]="editForm.status">
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              <div>
                <label class="field-label">Experience</label>
                <select [(ngModel)]="editForm.experience">
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            </div>
            <div class="grid-2">
              <div>
                <label class="field-label">Location</label>
                <select [(ngModel)]="editForm.location">
                  <option value="remote">Remote</option>
                  <option value="onsite">On-site</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <div>
                <label class="field-label">Category</label>
                <input [(ngModel)]="editForm.category" type="text" />
              </div>
            </div>
          </div>

          <div class="modal-foot">
            <button class="btn-cancel-modal" (click)="closeEditModal()">Cancel</button>
            <button class="btn-save" (click)="saveEdit()" [disabled]="saving">
              {{ saving ? 'Saving...' : 'Save Changes →' }}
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
    title: '', description: '', budget: 0, duration: '',
    status: 'active', experience: 'entry', location: 'remote', category: '',
  };

  private searchTimeout: any = null;

  constructor(private api: ApiService, private auth: AuthService, private cdr: ChangeDetectorRef) {}

  async ngOnInit() { await this.loadJobs(); }

  onSearchChange() {
    if (this.searchTimeout) clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => this.loadJobs(), 300);
  }

  async loadJobs() {
    this.loading = true;
    try {
      const user = this.auth.user();
      if (user) {
        this.jobs = await this.api.getAdminJobs(user.id, {
          search: this.searchQuery, status: this.statusFilter,
        });
      }
    } catch (err) { console.error('Failed to load jobs:', err); }
    this.loading = false;
    this.cdr.markForCheck();
  }

  openEditModal(job: any) {
    this.editingJob = job;
    this.editForm = {
      title: job.title || '', description: job.description || '',
      budget: job.budget || 0, duration: job.duration || '',
      status: job.status || 'active', experience: job.experience || 'entry',
      location: job.location || 'remote', category: job.category || '',
    };
  }

  closeEditModal() { this.editingJob = null; }

  async saveEdit() {
    if (!this.editingJob) return;
    this.saving = true;
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const jobId = this.editingJob._id || this.editingJob.id;
        const updatedJob = await this.api.updateAdminJob(adminUser.id, jobId, this.editForm);
        const idx = this.jobs.findIndex(j => (j._id || j.id) === jobId);
        if (idx !== -1) this.jobs[idx] = { ...this.jobs[idx], ...updatedJob };
        this.closeEditModal();
      }
    } catch (err) { console.error('Failed to update job:', err); }
    this.saving = false;
    this.cdr.markForCheck();
  }

  async confirmDelete(job: any) {
    try {
      const adminUser = this.auth.user();
      if (adminUser) {
        const jobId = job._id || job.id;
        await this.api.deleteAdminJob(adminUser.id, jobId);
        this.jobs = this.jobs.filter(j => (j._id || j.id) !== jobId);
      }
    } catch (err) { console.error('Failed to delete job:', err); }
    this.deletingJobId = null;
    this.cdr.markForCheck();
  }

  formatBudget(budget: number): string {
    if (!budget) return '—';
    return '₹' + budget.toLocaleString('en-IN');
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
  }
}