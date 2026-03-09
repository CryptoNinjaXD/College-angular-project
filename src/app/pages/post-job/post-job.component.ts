import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

const JOB_CATEGORIES = [
  'Web Development', 'Mobile Development', 'Data Science', 'Design',
  'Marketing', 'Writing', 'Video Editing', 'Translation', 'Research', 'Other'
];

const EXPERIENCE_LEVELS = [
  { value: 'beginner', label: 'Beginner - New to this type of work' },
  { value: 'intermediate', label: 'Intermediate - Some experience required' },
  { value: 'advanced', label: 'Advanced - Expert level needed' },
];

@Component({
  selector: 'app-post-job',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="max-w-3xl mx-auto">
      <div class="bg-[var(--background)] border border-gray-200 rounded-lg shadow-lg p-8">
        <h1 class="text-2xl font-bold text-[var(--foreground)] mb-6">Post a New Job</h1>

        @if (submitSuccess) {
          <div class="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
            <p class="text-green-700">Job posted successfully! Redirecting to your jobs...</p>
          </div>
        }

        <form (ngSubmit)="onSubmit()" class="space-y-6">
          <!-- Title -->
          <div>
            <label for="title" class="block text-sm font-medium text-[var(--foreground)] mb-1">Job Title *</label>
            <input [(ngModel)]="formData.title" name="title" type="text" id="title"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
              placeholder="e.g., React Developer for E-commerce Website" required />
            @if (submitted && !formData.title) {
              <p class="mt-1 text-sm text-red-500">Title is required</p>
            }
          </div>

          <!-- Category -->
          <div>
            <label for="category" class="block text-sm font-medium text-[var(--foreground)] mb-1">Category *</label>
            <select [(ngModel)]="formData.category" name="category" id="category"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent">
              <option value="">Select a category</option>
              @for (cat of categories; track cat) {
                <option [value]="cat">{{ cat }}</option>
              }
            </select>
            @if (submitted && !formData.category) {
              <p class="mt-1 text-sm text-red-500">Category is required</p>
            }
          </div>

          <!-- Description -->
          <div>
            <label for="description" class="block text-sm font-medium text-[var(--foreground)] mb-1">Description *</label>
            <textarea [(ngModel)]="formData.description" name="description" id="description" rows="4"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
              placeholder="Describe the work that needs to be done..."></textarea>
            @if (submitted && formData.description.length < 5) {
              <p class="mt-1 text-sm text-red-500">Description must be at least 5 characters</p>
            }
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <!-- Budget -->
            <div>
              <label for="budget" class="block text-sm font-medium text-[var(--foreground)] mb-1">Budget (Fixed Price) *</label>
              <input [(ngModel)]="formData.budget" name="budget" type="number" id="budget"
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
                placeholder="Enter amount in ₹" />
              @if (submitted && formData.budget < 5) {
                <p class="mt-1 text-sm text-red-500">Budget must be at least ₹5</p>
              }
            </div>

            <!-- Duration -->
            <div>
              <label for="duration" class="block text-sm font-medium text-[var(--foreground)] mb-1">Duration *</label>
              <input [(ngModel)]="formData.duration" name="duration" type="text" id="duration"
                class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent"
                placeholder="e.g., 2 weeks, 1 month" />
              @if (submitted && !formData.duration) {
                <p class="mt-1 text-sm text-red-500">Duration is required</p>
              }
            </div>
          </div>

          <!-- Experience Level -->
          <div>
            <label for="experienceLevel" class="block text-sm font-medium text-[var(--foreground)] mb-1">Experience Level *</label>
            <select [(ngModel)]="formData.experienceLevel" name="experienceLevel" id="experienceLevel"
              class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:border-transparent">
              @for (level of experienceLevels; track level.value) {
                <option [value]="level.value">{{ level.label }}</option>
              }
            </select>
          </div>

          <div class="flex gap-4 pt-4">
            <button type="submit" [disabled]="isSubmitting"
              class="flex-1 py-2 px-4 text-white rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              style="background-color: var(--primary)">
              {{ isSubmitting ? 'Posting...' : 'Post Job' }}
            </button>
            <button type="button" (click)="cancel()"
              class="px-6 py-2 border border-gray-300 text-[var(--foreground)] rounded-md font-medium hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors">
              Cancel
            </button>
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
      await this.api.createJob({
        ...this.formData,
        employerId: user.id,
      });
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
