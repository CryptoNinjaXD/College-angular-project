import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TitleCasePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

const JOB_CATEGORIES = [
  'Web Development', 'Mobile Development', 'Data Science', 'Design',
  'Marketing', 'Writing', 'Video Editing', 'Translation', 'Research', 'Other'
];

const EXPERIENCE_LEVELS = [
  { value: 'beginner',     label: 'Beginner — New to this type of work' },
  { value: 'intermediate', label: 'Intermediate — Some experience required' },
  { value: 'advanced',     label: 'Advanced — Expert level needed' },
];

@Component({
  selector: 'app-post-job',
  standalone: true,
  imports: [FormsModule, TitleCasePipe],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .wrap { max-width: 720px; margin: 0 auto; }

    /* ── HEADER ── */
    .page-header { margin-bottom: 2rem; }
    .page-header h1 {
      font-family: 'Syne', sans-serif;
      font-size: 1.75rem; font-weight: 800;
      color: #111; letter-spacing: -0.03em; margin: 0 0 0.25rem;
    }
    .page-header p { font-size: 0.9rem; color: #aaa; font-weight: 300; margin: 0; }

    /* ── SUCCESS ── */
    .success-banner {
      display: flex; align-items: center; gap: 0.75rem;
      background: #f0fdf4; border: 1px solid #bbf7d0;
      border-radius: 12px; padding: 1rem 1.25rem;
      margin-bottom: 2rem;
      font-size: 0.88rem; color: #166534;
      animation: fadeUp 0.4s ease both;
    }

    /* ── CARD ── */
    .card {
      background: #fff;
      border: 1px solid #ede9e3;
      border-radius: 20px;
      padding: 2rem;
    }

    /* ── SECTION DIVIDER ── */
    .section-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.1em;
      margin: 1.75rem 0 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 1px solid #f3f1ed;
    }
    .section-label:first-child { margin-top: 0; }

    /* ── FIELDS ── */
    .field { margin-bottom: 1.25rem; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }

    label {
      display: block; font-size: 0.82rem;
      font-weight: 500; color: #444; margin-bottom: 0.4rem;
    }
    .required { color: #e85d2f; }

    input, select, textarea {
      width: 100%; padding: 0.65rem 0.9rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 400;
      outline: none; transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    input:focus, select:focus, textarea:focus {
      border-color: #e85d2f;
      box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder, textarea::placeholder { color: #ccc; font-weight: 300; }
    textarea { resize: vertical; min-height: 110px; }

    /* Budget prefix wrapper */
    .input-prefix {
      position: relative;
    }
    .input-prefix span {
      position: absolute; left: 0.9rem; top: 50%;
      transform: translateY(-50%);
      font-size: 0.9rem; color: #aaa; font-weight: 400;
      pointer-events: none;
    }
    .input-prefix input { padding-left: 1.75rem; }

    .error { font-size: 0.78rem; color: #e85d2f; margin-top: 0.3rem; }

    /* ── EXPERIENCE TOGGLE ── */
    .exp-toggle { display: flex; flex-direction: column; gap: 0.5rem; }
    .exp-btn {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.75rem 1rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; cursor: pointer;
      transition: all 0.2s; text-align: left;
    }
    .exp-btn:hover { border-color: #ccc; }
    .exp-btn.active { border-color: #e85d2f; background: #fff7f4; }
    .exp-dot {
      width: 16px; height: 16px; border-radius: 50%;
      border: 2px solid #ddd; flex-shrink: 0;
      transition: all 0.2s;
    }
    .exp-btn.active .exp-dot { border-color: #e85d2f; background: #e85d2f; }
    .exp-text { flex: 1; }
    .exp-title {
      font-family: 'Syne', sans-serif; font-size: 0.85rem;
      font-weight: 700; color: #111; display: block;
    }
    .exp-desc { font-size: 0.78rem; color: #bbb; font-weight: 300; display: block; }

    /* ── ACTIONS ── */
    .actions {
      display: flex; gap: 0.75rem; margin-top: 2rem;
      padding-top: 1.5rem; border-top: 1px solid #f3f1ed;
    }
    .btn-submit {
      flex: 1; padding: 0.85rem;
      background: #e85d2f; color: #fff; border: none;
      border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(232,93,47,0.4);
    }
    .btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-cancel {
      padding: 0.85rem 1.5rem;
      background: transparent; color: #888;
      border: 1.5px solid #e5e2db; border-radius: 100px;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem; font-weight: 500;
      cursor: pointer; transition: border-color 0.2s, color 0.2s;
    }
    .btn-cancel:hover { border-color: #111; color: #111; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {
      .grid-2 { grid-template-columns: 1fr; }
      .card { padding: 1.5rem; }
    }
  `],
  template: `
    <div class="wrap">

      <div class="page-header">
        <h1>Post a New Job</h1>
        <p>Fill in the details below to find the right student for your project</p>
      </div>

      @if (submitSuccess) {
        <div class="success-banner">
          ✅ Job posted successfully! Redirecting to your jobs...
        </div>
      }

      <div class="card">
        <form (ngSubmit)="onSubmit()">

          <!-- BASICS -->
          <div class="section-label">Job Details</div>

          <div class="field">
            <label for="title">Job Title <span class="required">*</span></label>
            <input [(ngModel)]="formData.title" name="title" type="text" id="title"
              placeholder="e.g., React Developer for E-commerce Website" required />
            @if (submitted && !formData.title) {
              <p class="error">Title is required</p>
            }
          </div>

          <div class="field">
            <label for="category">Category <span class="required">*</span></label>
            <select [(ngModel)]="formData.category" name="category" id="category">
              <option value="">Select a category</option>
              @for (cat of categories; track cat) {
                <option [value]="cat">{{ cat }}</option>
              }
            </select>
            @if (submitted && !formData.category) {
              <p class="error">Category is required</p>
            }
          </div>

          <div class="field">
            <label for="description">Description <span class="required">*</span></label>
            <textarea [(ngModel)]="formData.description" name="description" id="description"
              placeholder="Describe the work that needs to be done, skills required, expected deliverables..."></textarea>
            @if (submitted && formData.description.length < 5) {
              <p class="error">Description must be at least 5 characters</p>
            }
          </div>

          <!-- BUDGET & DURATION -->
          <div class="section-label">Budget & Timeline</div>

          <div class="grid-2">
            <div class="field">
              <label for="budget">Budget (Fixed Price) <span class="required">*</span></label>
              <div class="input-prefix">
                <span>₹</span>
                <input [(ngModel)]="formData.budget" name="budget" type="number" id="budget"
                  placeholder="0" />
              </div>
              @if (submitted && formData.budget < 5) {
                <p class="error">Budget must be at least ₹5</p>
              }
            </div>

            <div class="field">
              <label for="duration">Duration <span class="required">*</span></label>
              <input [(ngModel)]="formData.duration" name="duration" type="text" id="duration"
                placeholder="e.g., 2 weeks, 1 month" />
              @if (submitted && !formData.duration) {
                <p class="error">Duration is required</p>
              }
            </div>
          </div>

          <!-- EXPERIENCE -->
          <div class="section-label">Experience Level</div>

          <div class="exp-toggle">
            @for (level of experienceLevels; track level.value) {
              <div class="exp-btn" [class.active]="formData.experienceLevel === level.value"
                (click)="formData.experienceLevel = level.value">
                <div class="exp-dot"></div>
                <div class="exp-text">
                  <span class="exp-title">{{ level.value | titlecase }}</span>
                  <span class="exp-desc">{{ level.label.split('—')[1]?.trim() }}</span>
                </div>
              </div>
            }
          </div>

          <!-- ACTIONS -->
          <div class="actions">
            <button type="submit" class="btn-submit" [disabled]="isSubmitting">
              {{ isSubmitting ? 'Posting...' : 'Post Job →' }}
            </button>
            <button type="button" class="btn-cancel" (click)="cancel()">Cancel</button>
          </div>

        </form>
      </div>
    </div>
  `,
})
export class PostJobComponent {
  categories = JOB_CATEGORIES;
  experienceLevels = EXPERIENCE_LEVELS;
  isSubmitting = false;
  submitSuccess = false;
  submitted = false;

  formData = {
    title: '',
    description: '',
    category: '',
    budget: 0,
    duration: '',
    experienceLevel: 'beginner',
  };

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {
    const user = this.auth.user();
    if (!user || user.userType !== 'employer') {
      this.router.navigate(['/dashboard']);
    }
  }

  async onSubmit() {
    this.submitted = true;
    if (!this.formData.title || !this.formData.category || this.formData.description.length < 5 ||
        this.formData.budget < 5 || !this.formData.duration) return;

    this.isSubmitting = true;
    const user = this.auth.user()!;

    try {
      await this.api.createJob({ ...this.formData, employerId: user.id });
      this.submitSuccess = true;
      this.cdr.markForCheck();
      setTimeout(() => this.router.navigate(['/my-jobs']), 2000);
    } catch (error: any) {
      alert(error?.error?.error || 'Failed to post job');
      this.isSubmitting = false;
      this.cdr.markForCheck();
    }
  }

  cancel() {
    this.router.navigate(['/dashboard']);
  }
}