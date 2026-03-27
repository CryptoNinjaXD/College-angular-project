import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .wrap { max-width: 720px; margin: 0 auto; }

    /* ── LOADING ── */
    .loading {
      display: flex; align-items: center; justify-content: center;
      min-height: 60vh; color: #bbb; font-size: 0.9rem; font-weight: 300;
    }

    /* ── SUCCESS ── */
    .success-banner {
      display: flex; align-items: center; gap: 0.75rem;
      background: #f0fdf4; border: 1px solid #bbf7d0;
      border-radius: 12px; padding: 1rem 1.25rem;
      margin-bottom: 1.5rem; font-size: 0.88rem; color: #166534;
      animation: fadeUp 0.4s ease both;
    }

    /* ── CARD ── */
    .card {
      background: #fff; border: 1px solid #ede9e3;
      border-radius: 20px; padding: 2rem;
      margin-bottom: 1.25rem;
    }

    /* ── PROFILE HEADER ── */
    .profile-top {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 1.75rem;
    }
    .profile-left { display: flex; align-items: center; gap: 1.25rem; }

    .avatar {
      width: 72px; height: 72px; border-radius: 50%;
      background: #e85d2f;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #fff; flex-shrink: 0;
    }

    .profile-name {
      font-family: 'Syne', sans-serif; font-size: 1.4rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0 0 0.2rem;
    }
    .profile-email { font-size: 0.85rem; color: #aaa; font-weight: 300; margin: 0 0 0.5rem; }

    .role-badge {
      display: inline-block; font-size: 0.72rem; font-weight: 600;
      padding: 0.25rem 0.7rem; border-radius: 100px;
      text-transform: uppercase; letter-spacing: 0.05em;
    }
    .role-employee { background: #dbeafe; color: #1e40af; }
    .role-employer { background: #f3e8ff; color: #6b21a8; }

    /* edit actions */
    .btn-edit {
      background: transparent; color: #666;
      border: 1.5px solid #e5e2db; border-radius: 100px;
      padding: 0.5rem 1.1rem; font-size: 0.82rem; font-weight: 500;
      cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: border-color 0.2s, color 0.2s;
    }
    .btn-edit:hover { border-color: #111; color: #111; }

    .edit-actions { display: flex; gap: 0.6rem; }
    .btn-save {
      background: #e85d2f; color: #fff; border: none;
      padding: 0.5rem 1.1rem; border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.82rem; font-weight: 700;
      cursor: pointer; transition: opacity 0.2s;
    }
    .btn-save:disabled { opacity: 0.55; cursor: not-allowed; }
    .btn-cancel {
      background: transparent; color: #888;
      border: 1.5px solid #e5e2db; border-radius: 100px;
      padding: 0.5rem 1.1rem; font-size: 0.82rem;
      cursor: pointer; font-family: 'DM Sans', sans-serif;
      transition: border-color 0.2s;
    }
    .btn-cancel:hover { border-color: #111; color: #111; }

    /* ── SECTION DIVIDER ── */
    .divider {
      border: none; border-top: 1px solid #f3f1ed; margin: 0 0 1.5rem;
    }
    .section-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 1.25rem;
    }

    /* ── DETAILS GRID ── */
    .details-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;
    }
    .detail-item { }
    .detail-label {
      font-size: 0.72rem; font-weight: 600; color: #bbb;
      text-transform: uppercase; letter-spacing: 0.07em; margin-bottom: 0.3rem;
    }
    .detail-value {
      font-family: 'Syne', sans-serif; font-size: 0.95rem;
      font-weight: 700; color: #111;
    }
    .detail-value.light { font-family: 'DM Sans', sans-serif; font-weight: 400; font-size: 0.9rem; }

    /* stars */
    .stars { display: flex; gap: 2px; align-items: center; }
    .star { font-size: 1rem; }
    .star.filled { color: #f59e0b; }
    .star.empty  { color: #e5e2db; }
    .rating-val {
      font-family: 'Syne', sans-serif; font-weight: 700;
      font-size: 0.9rem; color: #111; margin-left: 0.4rem;
    }

    /* verified badge */
    .verified-badge {
      display: inline-flex; align-items: center; gap: 0.35rem;
      font-size: 0.78rem; font-weight: 600;
      padding: 0.3rem 0.75rem; border-radius: 100px;
    }
    .verified-badge.yes { background: #dcfce7; color: #166534; }
    .verified-badge.no  { background: #fef9c3; color: #854d0e; }

    /* ── INPUTS ── */
    .name-input {
      font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 800;
      color: #111; border: 1.5px solid #e5e2db; border-radius: 10px;
      padding: 0.4rem 0.75rem; outline: none; background: #fff;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .name-input:focus { border-color: #e85d2f; box-shadow: 0 0 0 3px rgba(232,93,47,0.1); }

    input[type=text], textarea {
      width: 100%; padding: 0.6rem 0.85rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.88rem;
      outline: none; box-sizing: border-box;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    input[type=text]:focus, textarea:focus {
      border-color: #e85d2f; box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #ccc; font-weight: 300; }
    .input-hint { font-size: 0.75rem; color: #bbb; font-weight: 300; margin-top: 0.3rem; }

    /* ── SKILLS ── */
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill-chip {
      background: #fff7f4; border: 1px solid #fdd5c7;
      color: #e85d2f; font-size: 0.78rem; font-weight: 600;
      padding: 0.3rem 0.8rem; border-radius: 100px;
    }
    .no-skills { font-size: 0.88rem; color: #bbb; font-weight: 300; }

    /* ── ACCOUNT INFO ── */
    .info-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 0.85rem 0; border-bottom: 1px solid #f3f1ed;
      font-size: 0.88rem;
    }
    .info-row:last-child { border-bottom: none; }
    .info-key { color: #aaa; font-weight: 300; }
    .info-val { color: #111; font-weight: 500; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {
      .details-grid { grid-template-columns: 1fr; }
      .profile-top  { flex-direction: column; }
    }
  `],
  template: `
    @if (!user()) {
      <div class="loading">Loading profile...</div>
    } @else {
      <div class="wrap">

        @if (successMessage) {
          <div class="success-banner">✅ {{ successMessage }}</div>
        }

        <!-- PROFILE HEADER CARD -->
        <div class="card">
          <div class="profile-top">
            <div class="profile-left">
              <div class="avatar">{{ user()!.name.charAt(0).toUpperCase() }}</div>
              <div>
                @if (isEditing) {
                  <input type="text" [(ngModel)]="name" class="name-input" />
                } @else {
                  <div class="profile-name">{{ user()!.name }}</div>
                }
                <div class="profile-email">{{ user()!.email }}</div>
                <span class="role-badge" [class]="user()!.userType === 'employee' ? 'role-employee' : 'role-employer'">
                  {{ user()!.userType === 'employee' ? 'Student' : 'Employer' }}
                </span>
              </div>
            </div>

            @if (!isEditing) {
              <button class="btn-edit" (click)="handleEdit()">Edit Profile</button>
            } @else {
              <div class="edit-actions">
                <button class="btn-save" (click)="handleSave()" [disabled]="isSaving">
                  {{ isSaving ? 'Saving...' : 'Save' }}
                </button>
                <button class="btn-cancel" (click)="handleCancel()">Cancel</button>
              </div>
            }
          </div>

          <hr class="divider" />

          <div class="section-label">
            {{ user()!.userType === 'employee' ? 'Student Details' : 'Employer Details' }}
          </div>

          <div class="details-grid">
            @if (user()!.userType === 'employee') {

              <div class="detail-item">
                <div class="detail-label">University</div>
                @if (isEditing) {
                  <input type="text" [(ngModel)]="university" placeholder="Your university" />
                } @else {
                  <div class="detail-value light">{{ user()!.university || 'Not specified' }}</div>
                }
              </div>

              <div class="detail-item">
                <div class="detail-label">Rating</div>
                <div class="stars">
                  @for (star of [1,2,3,4,5]; track star) {
                    <span class="star" [class.filled]="star <= roundedRating" [class.empty]="star > roundedRating">★</span>
                  }
                  <span class="rating-val">{{ user()!.rating ? user()!.rating!.toFixed(1) : 'N/A' }}</span>
                </div>
              </div>

              <div class="detail-item">
                <div class="detail-label">Completed Jobs</div>
                <div class="detail-value">{{ user()!.completedJobs || 0 }}</div>
              </div>

              <div class="detail-item">
                <div class="detail-label">Member Since</div>
                <div class="detail-value light">{{ memberSince }}</div>
              </div>

            } @else {

              <div class="detail-item">
                <div class="detail-label">Company</div>
                @if (isEditing) {
                  <input type="text" [(ngModel)]="company" placeholder="Your company name" />
                } @else {
                  <div class="detail-value light">{{ user()!.company || 'Not specified' }}</div>
                }
              </div>

              <div class="detail-item">
                <div class="detail-label">Verification</div>
                <span class="verified-badge" [class]="user()!.verified ? 'yes' : 'no'">
                  {{ user()!.verified ? '✓ Verified' : '⏳ Pending' }}
                </span>
              </div>

              <div class="detail-item">
                <div class="detail-label">Total Hired</div>
                <div class="detail-value">{{ user()!.totalHired || 0 }}</div>
              </div>

              <div class="detail-item">
                <div class="detail-label">Member Since</div>
                <div class="detail-value light">{{ memberSince }}</div>
              </div>

            }
          </div>
        </div>

        <!-- SKILLS (employee only) -->
        @if (user()!.userType === 'employee') {
          <div class="card">
            <div class="section-label">Skills</div>
            @if (isEditing) {
              <input type="text" [(ngModel)]="skillsInput" placeholder="e.g., React, Node.js, Figma" />
              <div class="input-hint">Separate skills with commas</div>
            } @else if (user()!.skills && user()!.skills!.length > 0) {
              <div class="skills-wrap">
                @for (skill of user()!.skills!; track skill) {
                  <span class="skill-chip">{{ skill }}</span>
                }
              </div>
            } @else {
              <div class="no-skills">No skills added yet. Click Edit Profile to add some.</div>
            }
          </div>
        }

        <!-- ACCOUNT INFO -->
        <div class="card">
          <div class="section-label">Account Information</div>
          <div class="info-row">
            <span class="info-key">Email</span>
            <span class="info-val">{{ user()!.email }}</span>
          </div>
          <div class="info-row">
            <span class="info-key">Account Type</span>
            <span class="info-val">{{ user()!.userType === 'employee' ? 'Student' : 'Employer' }}</span>
          </div>
          <div class="info-row">
            <span class="info-key">Member Since</span>
            <span class="info-val">{{ memberSince }}</span>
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

  get roundedRating() { return Math.round(this.user()?.rating || 0); }

  get memberSince() {
    const u = this.user();
    if (!u?.id) return 'N/A';
    try {
      return new Date(parseInt(u.id.substring(0, 8), 16) * 1000)
        .toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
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

  handleCancel() { this.isEditing = false; }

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
      this.auth.updateUser({ name: data.name, university: data.university, company: data.company, skills: data.skills });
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