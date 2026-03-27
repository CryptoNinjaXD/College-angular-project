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
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .loading {
      display: flex; align-items: center; justify-content: center;
      min-height: 60vh; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── PAGE HEADER ── */
    .page-header { margin-bottom: 1.75rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── FILTERS ── */
    .filters {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.25rem 1.5rem;
      display: flex; gap: 1rem; align-items: flex-end;
      margin-bottom: 1.25rem; flex-wrap: wrap;
    }
    .filter-field { flex: 1; min-width: 200px; }
    label {
      display: block; font-size: 0.75rem; font-weight: 600;
      color: #bbb; text-transform: uppercase; letter-spacing: 0.07em;
      margin-bottom: 0.4rem;
    }
    input, select {
      width: 100%; padding: 0.6rem 0.85rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      outline: none; box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input:focus, select:focus {
      border-color: #e85d2f;
      box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #ccc; font-weight: 300; }

    /* ── RESULTS SUMMARY ── */
    .results-summary {
      font-size: 0.82rem; color: #bbb; font-weight: 300;
      margin-bottom: 1.25rem;
    }
    .results-summary b { color: #111; font-weight: 600; }

    /* ── JOBS GRID ── */
    .jobs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.1rem;
    }

    /* ── JOB CARD ── */
    .job-card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 1.5rem;
      display: flex; flex-direction: column;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .job-card:hover { transform: translateY(-3px); box-shadow: 0 10px 30px rgba(0,0,0,0.07); }

    .card-top { margin-bottom: 0.75rem; }
    .card-title-row {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 0.75rem; margin-bottom: 0.35rem;
    }
    .job-title {
      font-family: 'Syne', sans-serif; font-size: 0.95rem;
      font-weight: 700; color: #111;
      display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden;
    }
    .category-chip {
      font-size: 0.68rem; font-weight: 600;
      background: #f3f1ed; color: #888;
      padding: 0.2rem 0.6rem; border-radius: 100px;
      white-space: nowrap; flex-shrink: 0;
      text-transform: uppercase; letter-spacing: 0.04em;
    }
    .job-company { font-size: 0.78rem; color: #bbb; font-weight: 300; }

    .job-desc {
      font-size: 0.82rem; color: #aaa; line-height: 1.55;
      font-weight: 300; flex: 1; margin-bottom: 1.1rem;
      display: -webkit-box; -webkit-line-clamp: 3;
      -webkit-box-orient: vertical; overflow: hidden;
    }

    /* meta */
    .job-meta { margin-bottom: 1.1rem; display: flex; flex-direction: column; gap: 0.4rem; }
    .meta-row {
      display: flex; justify-content: space-between;
      font-size: 0.8rem;
    }
    .meta-key { color: #bbb; font-weight: 300; }
    .meta-val { font-family: 'Syne', sans-serif; font-weight: 700; color: #111; font-size: 0.82rem; }
    .meta-val.light { font-family: 'DM Sans', sans-serif; font-weight: 400; color: #555; }

    /* footer */
    .card-footer {
      border-top: 1px solid #f3f1ed; padding-top: 1rem; margin-top: auto;
    }
    .footer-meta {
      display: flex; justify-content: space-between;
      font-size: 0.75rem; color: #bbb; font-weight: 300;
      margin-bottom: 0.75rem;
    }

    .btn-apply {
      display: block; text-align: center;
      background: #111; color: #fff;
      padding: 0.65rem; border-radius: 100px;
      font-size: 0.85rem; font-weight: 500;
      text-decoration: none; transition: background 0.2s;
    }
    .btn-apply:hover { background: #333; }

    .applied-tag {
      display: block; text-align: center;
      background: #f0fdf4; color: #166534;
      border: 1px solid #bbf7d0;
      padding: 0.65rem; border-radius: 100px;
      font-size: 0.85rem; font-weight: 500;
    }

    /* ── EMPTY ── */
    .empty {
      grid-column: 1 / -1;
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 16px; padding: 4rem 2rem;
      text-align: center;
    }
    .empty-icon { font-size: 2rem; margin-bottom: 0.75rem; }
    .empty p { font-size: 0.88rem; color: #bbb; font-weight: 300; margin: 0 0 1rem; }
    .empty a { color: #e85d2f; text-decoration: none; font-weight: 500; font-size: 0.88rem; }
    .empty a:hover { text-decoration: underline; }

    @media (max-width: 1024px) { .jobs-grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 640px)  { .jobs-grid { grid-template-columns: 1fr; } .filters { flex-direction: column; } }
  `],
  template: `
    @if (loading) {
      <div class="loading">Loading jobs...</div>
    } @else {

      <!-- Header -->
      <div class="page-header">
        <h1>Browse Jobs</h1>
        <p>Find freelance opportunities that match your skills</p>
      </div>

      <!-- Filters -->
      <div class="filters">
        <div class="filter-field">
          <label for="search">Search</label>
          <input type="text" id="search" [(ngModel)]="searchQuery"
            placeholder="Search by title, description, company..." />
        </div>
        <div class="filter-field">
          <label for="category">Category</label>
          <select id="category" [(ngModel)]="selectedCategory">
            @for (cat of availableCategories; track cat) {
              <option [value]="cat">{{ cat === 'all' ? 'All Categories' : cat }}</option>
            }
          </select>
        </div>
      </div>

      <!-- Results Summary -->
      <div class="results-summary">
        Showing <b>{{ filteredJobs.length }}</b> {{ filteredJobs.length === 1 ? 'job' : 'jobs' }}
        @if (selectedCategory !== 'all') { in <b>{{ selectedCategory }}</b> }
        @if (searchQuery) { matching "<b>{{ searchQuery }}</b>" }
      </div>

      <!-- Jobs Grid -->
      <div class="jobs-grid">
        @if (filteredJobs.length === 0) {
          <div class="empty">
            <div class="empty-icon">🔍</div>
            <p>
              {{ searchQuery || selectedCategory !== 'all'
                ? 'No jobs match your filters. Try adjusting your search.'
                : 'No active jobs available right now.' }}
            </p>
            <a routerLink="/my-applications">View your applications →</a>
          </div>
        } @else {
          @for (job of filteredJobs; track job._id) {
            <div class="job-card">

              <div class="card-top">
                <div class="card-title-row">
                  <div class="job-title">{{ job.title }}</div>
                  <span class="category-chip">{{ job.category }}</span>
                </div>
                <div class="job-company">{{ job.company }} · {{ job.employerName }}</div>
              </div>

              <div class="job-desc">{{ job.description }}</div>

              <div class="job-meta">
                <div class="meta-row">
                  <span class="meta-key">Budget</span>
                  <span class="meta-val">₹{{ job.budget }}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-key">Duration</span>
                  <span class="meta-val light">{{ job.duration }}</span>
                </div>
                <div class="meta-row">
                  <span class="meta-key">Experience</span>
                  <span class="meta-val light" style="text-transform:capitalize">{{ job.experienceLevel }}</span>
                </div>
              </div>

              <div class="card-footer">
                <div class="footer-meta">
                  <span>Posted {{ job.postedDate | formatDate }}</span>
                  <span>{{ job.applicationsCount }} {{ job.applicationsCount === 1 ? 'applicant' : 'applicants' }}</span>
                </div>
                @if (appliedJobIds.includes(job._id)) {
                  <span class="applied-tag">✓ Applied</span>
                } @else {
                  <a [routerLink]="['/jobs', job._id, 'apply']" class="btn-apply">Apply Now</a>
                }
              </div>

            </div>
          }
        }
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
    if (!user || user.userType !== 'employee') { this.router.navigate(['/dashboard']); return; }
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