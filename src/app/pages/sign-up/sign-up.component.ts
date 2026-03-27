import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [RouterLink, FormsModule],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .page {
      min-height: 100vh;
      background: #f7f5f0;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
    }

    /* ── FLOATING CHIPS ── */
    .bg-elements {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }
    .chip {
      position: absolute;
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: 0.78rem;
      letter-spacing: 0.03em;
      color: #111;
      background: #fff;
      border: 1.5px solid #e5e2db;
      border-radius: 100px;
      padding: 0.3rem 0.8rem;
      opacity: 0;
      animation: chipFloat linear infinite;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }
    .chip:nth-child(1)  { top: 8%;  left: 4%;   animation-duration: 8s;   animation-delay: 0s;   }
    .chip:nth-child(2)  { top: 20%; right: 6%;  animation-duration: 10s;  animation-delay: 1.2s; }
    .chip:nth-child(3)  { top: 42%; left: 3%;   animation-duration: 9s;   animation-delay: 2.4s; }
    .chip:nth-child(4)  { top: 60%; right: 5%;  animation-duration: 7s;   animation-delay: 0.6s; }
    .chip:nth-child(5)  { top: 75%; left: 7%;   animation-duration: 11s;  animation-delay: 3.2s; }
    .chip:nth-child(6)  { top: 88%; right: 16%; animation-duration: 10s;  animation-delay: 0.9s; }
    .chip:nth-child(7)  { top: 5%;  left: 36%;  animation-duration: 7.5s; animation-delay: 4.1s; }
    .chip:nth-child(8)  { top: 70%; left: 27%;  animation-duration: 12s;  animation-delay: 1.5s; }
    .chip:nth-child(3), .chip:nth-child(6) {
      color: #e85d2f;
      border-color: #fdd5c7;
      background: #fff7f4;
    }
    @keyframes chipFloat {
      0%   { opacity: 0;    transform: translateY(0px);   }
      10%  { opacity: 0.15; }
      50%  { opacity: 0.15; transform: translateY(-16px); }
      90%  { opacity: 0.15; }
      100% { opacity: 0;    transform: translateY(0px);   }
    }

    /* ── NAV ── */
    nav {
      position: relative;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 3rem;
      border-bottom: 1px solid rgba(0,0,0,0.07);
      background: rgba(247,245,240,0.85);
      backdrop-filter: blur(12px);
    }
    .logo {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.2rem;
      color: #111;
      letter-spacing: -0.03em;
      text-decoration: none;
    }
    .logo span { color: #e85d2f; }
    .nav-signin {
      font-size: 0.88rem;
      color: #555;
      text-decoration: none;
    }
    .nav-signin b { color: #111; }

    /* ── FORM WRAPPER ── */
    .form-wrap {
      position: relative;
      z-index: 1;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 1.5rem;
    }

    .card {
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(10px);
      border: 1px solid #ede9e3;
      border-radius: 24px;
      padding: 2.5rem;
      width: 100%;
      max-width: 460px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.06);
      animation: fadeUp 0.5s ease both;
    }

    .card-header {
      text-align: center;
      margin-bottom: 2rem;
    }
    .card-tag {
      display: inline-block;
      background: #fff7f4;
      border: 1px solid #fdd5c7;
      color: #e85d2f;
      font-size: 0.75rem;
      font-weight: 600;
      padding: 0.25rem 0.75rem;
      border-radius: 100px;
      margin-bottom: 1rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }
    .card-header h2 {
      font-family: 'Syne', sans-serif;
      font-size: 1.75rem;
      font-weight: 800;
      color: #111;
      letter-spacing: -0.03em;
      margin: 0;
    }

    /* ── FORM FIELDS ── */
    .field { margin-bottom: 1.1rem; }

    label {
      display: block;
      font-size: 0.82rem;
      font-weight: 500;
      color: #444;
      margin-bottom: 0.4rem;
    }

    input, select {
      width: 100%;
      padding: 0.65rem 0.9rem;
      border: 1.5px solid #e5e2db;
      border-radius: 10px;
      background: #fff;
      color: #111;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.9rem;
      font-weight: 400;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    input:focus, select:focus {
      border-color: #e85d2f;
      box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #bbb; font-weight: 300; }

    /* user type toggle */
    .type-toggle {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.6rem;
      margin-bottom: 1.1rem;
    }
    .type-btn {
      padding: 0.65rem;
      border: 1.5px solid #e5e2db;
      border-radius: 10px;
      background: #fff;
      font-family: 'Syne', sans-serif;
      font-size: 0.82rem;
      font-weight: 700;
      color: #888;
      cursor: pointer;
      transition: all 0.2s;
      text-align: center;
    }
    .type-btn.active {
      border-color: #e85d2f;
      background: #fff7f4;
      color: #e85d2f;
    }

    .error { font-size: 0.78rem; color: #e85d2f; margin-top: 0.3rem; }

    /* ── SUBMIT ── */
    .btn-submit {
      width: 100%;
      padding: 0.85rem;
      background: #e85d2f;
      color: #fff;
      border: none;
      border-radius: 100px;
      font-family: 'Syne', sans-serif;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
      margin-top: 0.5rem;
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(232,93,47,0.4);
    }
    .btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }

    .signin-link {
      text-align: center;
      margin-top: 1.5rem;
      font-size: 0.85rem;
      color: #999;
      font-weight: 300;
    }
    .signin-link a {
      color: #e85d2f;
      font-weight: 500;
      text-decoration: none;
    }
    .signin-link a:hover { text-decoration: underline; }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {
      nav { padding: 1.25rem 1.5rem; }
      .card { padding: 2rem 1.5rem; }
      .chip { display: none; }
    }
  `],
  template: `
    <div class="page">

      <!-- FLOATING CHIPS -->
      <div class="bg-elements">
        <span class="chip">Coding</span>
        <span class="chip">Graphic Design</span>
        <span class="chip">Video Editing</span>
        <span class="chip">Marketing</span>
        <span class="chip">Research</span>
        <span class="chip">Data Analytics</span>
        <span class="chip">UI / UX</span>
        <span class="chip">Content Writing</span>
      </div>

      <!-- NAV -->
      <!-- <nav>
        <a routerLink="/" class="logo">Skill<span>Orbit</span></a>
        <a routerLink="/sign-in" class="nav-signin">Already have an account? <b>Sign in</b></a>
      </nav> -->

      <!-- FORM -->
      <div class="form-wrap">
        <div class="card">
          <div class="card-header">
            <div class="card-tag">Join Skill Orbit</div>
            <h2>Create your account</h2>
          </div>

          <form (ngSubmit)="onSubmit()">

            <!-- User Type Toggle -->
            <div class="type-toggle">
              <div class="type-btn" [class.active]="formData.userType === 'employee'"
                (click)="formData.userType = 'employee'">
                🎓 Employee
              </div>
              <div class="type-btn" [class.active]="formData.userType === 'employer'"
                (click)="formData.userType = 'employer'">
                🏢 Employer
              </div>
            </div>

            <!-- Name -->
            <div class="field">
              <label for="name">Full Name</label>
              <input [(ngModel)]="formData.name" name="name" type="text" id="name"
                placeholder="Name Surname" required />
              @if (submitted && !formData.name) {
                <p class="error">Name is required</p>
              }
            </div>

            <!-- Email -->
            <div class="field">
              <label for="email">Email Address</label>
              <input [(ngModel)]="formData.email" name="email" type="email" id="email"
                placeholder="SkillOrbit@example.com" required />
              @if (submitted && !formData.email) {
                <p class="error">Email is required</p>
              }
            </div>

            <!-- University / Company -->
            @if (formData.userType === 'employee') {
              <div class="field">
                <label for="university">University</label>
                <input [(ngModel)]="formData.university" name="university" type="text" id="university"
                  placeholder="e.g. SVIT, GTU..." />
                @if (submitted && !formData.university) {
                  <p class="error">University is required</p>
                }
              </div>
            } @else {
              <div class="field">
                <label for="company">Company Name</label>
                <input [(ngModel)]="formData.company" name="company" type="text" id="company"
                  placeholder="e.g. Tech Startup Inc." />
                @if (submitted && !formData.company) {
                  <p class="error">Company name is required</p>
                }
              </div>
            }

            <!-- Password -->
            <div class="field">
              <label for="password">Password</label>
              <input [(ngModel)]="formData.password" name="password" type="password" id="password"
                placeholder="Min. 8 characters" required />
              @if (submitted && formData.password.length < 8) {
                <p class="error">Password must be at least 8 characters</p>
              }
            </div>

            <!-- Confirm Password -->
            <div class="field">
              <label for="confirmPassword">Confirm Password</label>
              <input [(ngModel)]="formData.confirmPassword" name="confirmPassword" type="password" id="confirmPassword"
                placeholder="••••••••" required />
              @if (submitted && formData.password !== formData.confirmPassword) {
                <p class="error">Passwords don't match</p>
              }
            </div>

            <button type="submit" class="btn-submit" [disabled]="isLoading">
              {{ isLoading ? 'Creating account...' : 'Create Account →' }}
            </button>

          </form>

          <div class="signin-link">
            Already have an account? <a routerLink="/sign-in">Sign in</a>
          </div>
        </div>
      </div>

    </div>
  `,
})
export class SignUpComponent {
  formData = {
    name: '',
    email: '',
    userType: 'employee' as 'employee' | 'employer',
    university: '',
    company: '',
    password: '',
    confirmPassword: '',
  };
  isLoading = false;
  submitted = false;
  signupError = '';

  constructor(private api: ApiService, private router: Router, private cdr: ChangeDetectorRef) {}

  async onSubmit() {
    this.submitted = true;
    if (!this.formData.name || !this.formData.email || this.formData.password.length < 8) return;
    if (this.formData.password !== this.formData.confirmPassword) return;
    if (this.formData.userType === 'employee' && !this.formData.university) return;
    if (this.formData.userType === 'employer' && !this.formData.company) return;

    this.isLoading = true;
    try {
      await this.api.signup(this.formData);
      this.router.navigate(['/sign-in'], { queryParams: { registered: 'true' } });
    } catch (error: any) {
      this.signupError = error?.error?.error || 'Failed to create account';
      alert(this.signupError);
    } finally {
      this.isLoading = false;
      this.cdr.markForCheck();
    }
  }
}