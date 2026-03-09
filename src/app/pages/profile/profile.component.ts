import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (!user()) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
    } @else {
      <div class="max-w-3xl mx-auto space-y-6">
        <!-- Success Message -->
        @if (successMessage) {
          <div class="bg-green-50 border border-green-200 rounded-md p-4">
            <p class="text-green-700">{{ successMessage }}</p>
          </div>
        }

        <!-- Profile Header -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-8">
          <div class="flex items-start justify-between mb-6">
            <div class="flex items-center gap-5">
              <div class="w-20 h-20 rounded-full flex items-center justify-center" style="background-color: var(--primary-light)">
                <span style="color: var(--primary)" class="text-3xl font-bold">
                  {{ user()!.name.charAt(0).toUpperCase() }}
                </span>
              </div>
              <div>
                @if (isEditing) {
                  <input type="text" [(ngModel)]="name"
                    class="text-2xl font-bold text-[var(--foreground)] border border-gray-300 rounded-md px-3 py-1 bg-[var(--background)] focus:outline-none focus:ring-2" />
                } @else {
                  <h1 class="text-2xl font-bold text-[var(--foreground)]">{{ user()!.name }}</h1>
                }
                <p class="text-gray-500 mt-1">{{ user()!.email }}</p>
                <span class="inline-block mt-2 px-3 py-1 text-xs font-medium rounded-full"
                  [class]="user()!.userType === 'employee' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'">
                  {{ user()!.userType === 'employee' ? 'Employee' : 'Employer' }}
                </span>
              </div>
            </div>

            @if (!isEditing) {
              <button (click)="handleEdit()"
                class="px-4 py-2 border border-gray-300 text-[var(--foreground)] rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                Edit Profile
              </button>
            } @else {
              <div class="flex gap-2">
                <button (click)="handleSave()" [disabled]="isSaving"
                  class="px-4 py-2 text-white rounded-md text-sm font-medium transition-colors disabled:opacity-50"
                  style="background-color: var(--primary)">
                  {{ isSaving ? 'Saving...' : 'Save' }}
                </button>
                <button (click)="handleCancel()"
                  class="px-4 py-2 border border-gray-300 text-[var(--foreground)] rounded-md text-sm font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
              </div>
            }
          </div>

          <div class="border-t border-gray-200 pt-6">
            <h2 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
              {{ user()!.userType === 'employee' ? 'Employee Details' : 'Employer Details' }}
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @if (user()!.userType === 'employee') {
                <!-- University -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">University</h3>
                  @if (isEditing) {
                    <input type="text" [(ngModel)]="university"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2" />
                  } @else {
                    <p class="text-[var(--foreground)]">{{ user()!.university || 'Not specified' }}</p>
                  }
                </div>

                <!-- Rating -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Rating</h3>
                  <div class="flex items-center gap-2">
                    <div class="flex">
                      @for (star of [1,2,3,4,5]; track star) {
                        <svg class="w-5 h-5" [class.text-yellow-400]="star <= roundedRating" [class.text-gray-300]="star > roundedRating"
                          fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      }
                    </div>
                    <span class="text-[var(--foreground)] font-medium">
                      {{ user()!.rating ? user()!.rating!.toFixed(1) : 'N/A' }}
                    </span>
                  </div>
                </div>

                <!-- Completed Jobs -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Completed Jobs</h3>
                  <p class="text-[var(--foreground)] text-lg font-semibold">{{ user()!.completedJobs || 0 }}</p>
                </div>

                <!-- Member Since -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Member Since</h3>
                  <p class="text-[var(--foreground)]">{{ memberSince }}</p>
                </div>
              } @else {
                <!-- Company -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Company</h3>
                  @if (isEditing) {
                    <input type="text" [(ngModel)]="company"
                      class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2" />
                  } @else {
                    <p class="text-[var(--foreground)]">{{ user()!.company || 'Not specified' }}</p>
                  }
                </div>

                <!-- Verified -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Verification Status</h3>
                  <span class="inline-flex items-center gap-1 px-2 py-1 text-sm rounded-full"
                    [class]="user()!.verified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'">
                    @if (user()!.verified) {
                      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                      </svg>
                      Verified
                    } @else {
                      Pending Verification
                    }
                  </span>
                </div>

                <!-- Total Hired -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Total Hired</h3>
                  <p class="text-[var(--foreground)] text-lg font-semibold">{{ user()!.totalHired || 0 }}</p>
                </div>

                <!-- Member Since -->
                <div>
                  <h3 class="text-sm font-medium text-gray-500 mb-1">Member Since</h3>
                  <p class="text-[var(--foreground)]">{{ memberSince }}</p>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Skills Section (Employee only) -->
        @if (user()!.userType === 'employee') {
          <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
            <h2 class="text-lg font-semibold text-[var(--foreground)] mb-4">Skills</h2>
            @if (isEditing) {
              <div>
                <input type="text" [(ngModel)]="skillsInput" placeholder="e.g., React, Node.js, TypeScript"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md bg-[var(--background)] text-[var(--foreground)] focus:outline-none focus:ring-2" />
                <p class="mt-1 text-sm text-gray-500">Separate skills with commas</p>
              </div>
            } @else if (user()!.skills && user()!.skills!.length > 0) {
              <div class="flex flex-wrap gap-2">
                @for (skill of user()!.skills!; track skill) {
                  <span class="px-3 py-1 text-sm font-medium rounded-full"
                    style="background-color: var(--primary-light); color: var(--primary)">
                    {{ skill }}
                  </span>
                }
              </div>
            } @else {
              <p class="text-gray-500">No skills added yet</p>
            }
          </div>
        }

        <!-- Account Info -->
        <div class="bg-[var(--background)] border border-gray-200 rounded-lg p-6">
          <h2 class="text-lg font-semibold text-[var(--foreground)] mb-4">Account Information</h2>
          <div class="space-y-3">
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Email</span>
              <span class="text-sm text-[var(--foreground)]">{{ user()!.email }}</span>
            </div>
            <div class="flex justify-between items-center py-2 border-b border-gray-100">
              <span class="text-sm text-gray-500">Account Type</span>
              <span class="text-sm text-[var(--foreground)] capitalize">{{ user()!.userType }}</span>
            </div>
            <div class="flex justify-between items-center py-2">
              <span class="text-sm text-gray-500">Member Since</span>
              <span class="text-sm text-[var(--foreground)]">{{ memberSince }}</span>
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class ProfileComponent {
  isEditing = false;
  isSaving = false;
  successMessage: string | null = null;

  name = '';
  university = '';
  company = '';
  skillsInput = '';

  user;

  get roundedRating() {
    return Math.round(this.user()?.rating || 0);
  }

  get memberSince() {
    const u = this.user();
    if (!u?.id) return 'N/A';
    try {
      return new Date(parseInt(u.id.substring(0, 8), 16) * 1000).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    } catch { return 'N/A'; }
  }

  constructor(private auth: AuthService, private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {
    this.user = this.auth.user;
  }

  handleEdit() {
    const u = this.user()!;
    this.name = u.name;
    this.university = u.university || '';
    this.company = u.company || '';
    this.skillsInput = u.skills?.join(', ') || '';
    this.isEditing = true;
  }

  handleCancel() {
    this.isEditing = false;
  }

  async handleSave() {
    this.isSaving = true;
    const u = this.user()!;
    const updates: Record<string, unknown> = { name: this.name };

    if (u.userType === 'employee') {
      updates['university'] = this.university;
      updates['skills'] = this.skillsInput.split(',').map(s => s.trim()).filter(s => s.length > 0);
    } else {
      updates['company'] = this.company;
    }

    try {
      const data = await this.api.updateUser(u.id, updates);
      this.auth.updateUser({
        name: data.name,
        university: data.university,
        company: data.company,
        skills: data.skills,
      });
      this.isEditing = false;
      this.successMessage = 'Profile updated successfully';
      setTimeout(() => { this.successMessage = null; this.cdr.markForCheck(); }, 3000);
    } catch (error: any) {
      alert(error?.error?.error || 'Failed to update profile');
    }

    this.isSaving = false;
    this.cdr.markForCheck();
  }
}
