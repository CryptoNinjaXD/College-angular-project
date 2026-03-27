import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [RouterLink, FormsModule],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .page {
      min-height: 90vh;
      background: #f7f5f0;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
    }

    /* ── FLOATING CHIPS ── */
    .bg-elements { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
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
    .chip:nth-child(1) { top: 8%;  left: 4%;   animation-duration: 8s;   animation-delay: 0s;   }
    .chip:nth-child(2) { top: 20%; right: 6%;  animation-duration: 10s;  animation-delay: 1.2s; }
    .chip:nth-child(3) { top: 42%; left: 3%;   animation-duration: 9s;   animation-delay: 2.4s; }
    .chip:nth-child(4) { top: 60%; right: 5%;  animation-duration: 7s;   animation-delay: 0.6s; }
    .chip:nth-child(5) { top: 75%; left: 7%;   animation-duration: 11s;  animation-delay: 3.2s; }
    .chip:nth-child(6) { top: 88%; right: 16%; animation-duration: 10s;  animation-delay: 0.9s; }
    .chip:nth-child(7) { top: 5%;  left: 36%;  animation-duration: 7.5s; animation-delay: 4.1s; }
    .chip:nth-child(8) { top: 70%; left: 27%;  animation-duration: 12s;  animation-delay: 1.5s; }
    .chip:nth-child(3), .chip:nth-child(6) {
      color: #e85d2f; border-color: #fdd5c7; background: #fff7f4;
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
      position: relative; z-index: 10;
      display: flex; justify-content: space-between; align-items: center;
      padding: 1.5rem 3rem;
      border-bottom: 1px solid rgba(0,0,0,0.07);
      background: rgba(247,245,240,0.85);
      backdrop-filter: blur(12px);
    }
    .logo {
      font-family: 'Syne', sans-serif; font-weight: 800;
      font-size: 1.2rem; color: #111; letter-spacing: -0.03em; text-decoration: none;
    }
    .logo span { color: #e85d2f; }
    .nav-signup { font-size: 0.88rem; color: #555; text-decoration: none; }
    .nav-signup b { color: #111; }

    /* ── FORM WRAP ── */
    .form-wrap {
      position: relative; z-index: 1;
      flex: 1; display: flex; align-items: center; justify-content: center;
      padding: 3rem 1.5rem;
    }

    .card {
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(10px);
      border: 1px solid #ede9e3;
      border-radius: 24px;
      padding: 2.5rem;
      width: 100%; max-width: 420px;
      box-shadow: 0 8px 40px rgba(0,0,0,0.06);
      animation: fadeUp 0.5s ease both;
    }

    .card-header { text-align: center; margin-bottom: 2rem; }
    .card-tag {
      display: inline-block;
      background: #fff7f4; border: 1px solid #fdd5c7;
      color: #e85d2f; font-size: 0.75rem; font-weight: 600;
      padding: 0.25rem 0.75rem; border-radius: 100px;
      margin-bottom: 1rem; letter-spacing: 0.04em; text-transform: uppercase;
    }
    .card-header h2 {
      font-family: 'Syne', sans-serif; font-size: 1.75rem;
      font-weight: 800; color: #111; letter-spacing: -0.03em; margin: 0;
    }
    .card-header p {
      font-size: 0.88rem; color: #999; font-weight: 300; margin: 0.5rem 0 0;
    }

    /* ── ERROR BANNER ── */
    .error-banner {
      background: #fff5f5; border: 1px solid #fecaca;
      border-radius: 10px; padding: 0.75rem 1rem;
      font-size: 0.85rem; color: #dc2626;
      margin-bottom: 1.25rem;
    }

    /* ── FIELDS ── */
    .field { margin-bottom: 1.1rem; }
    label {
      display: block; font-size: 0.82rem;
      font-weight: 500; color: #444; margin-bottom: 0.4rem;
    }
    input {
      width: 100%; padding: 0.65rem 0.9rem;
      border: 1.5px solid #e5e2db; border-radius: 10px;
      background: #fff; color: #111;
      font-family: 'DM Sans', sans-serif; font-size: 0.9rem;
      outline: none; transition: border-color 0.2s, box-shadow 0.2s;
      box-sizing: border-box;
    }
    input:focus {
      border-color: #e85d2f;
      box-shadow: 0 0 0 3px rgba(232,93,47,0.1);
    }
    input::placeholder { color: #bbb; font-weight: 300; }
    .error { font-size: 0.78rem; color: #e85d2f; margin-top: 0.3rem; }

    /* ── SUBMIT ── */
    .btn-submit {
      width: 100%; padding: 0.85rem;
      background: #e85d2f; color: #fff; border: none;
      border-radius: 100px;
      font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700;
      cursor: pointer; margin-top: 0.5rem;
      transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(232,93,47,0.4);
    }
    .btn-submit:disabled { opacity: 0.55; cursor: not-allowed; }

    .signup-link {
      text-align: center; margin-top: 1.5rem;
      font-size: 0.85rem; color: #999; font-weight: 300;
    }
    .signup-link a { color: #e85d2f; font-weight: 500; text-decoration: none; }
    .signup-link a:hover { text-decoration: underline; }

    /* ── DEMO CREDS ── */
    .demo {
      margin-top: 1.5rem;
      background: #f7f5f0;
      border: 1px solid #ede9e3;
      border-radius: 12px;
      padding: 1rem;
    }
    .demo-title {
      font-size: 0.72rem; font-weight: 600; color: #aaa;
      text-transform: uppercase; letter-spacing: 0.08em;
      margin-bottom: 0.6rem;
    }
    .demo-row {
      display: flex; justify-content: space-between;
      align-items: center; padding: 0.3rem 0;
      border-bottom: 1px solid #ede9e3;
      cursor: pointer;
    }
    .demo-row:last-child { border-bottom: none; }
    .demo-row:hover .demo-email { color: #e85d2f; }
    .demo-label {
      font-size: 0.75rem; font-weight: 600;
      color: #888; font-family: 'Syne', sans-serif;
    }
    .demo-email { font-size: 0.75rem; color: #bbb; font-weight: 300; transition: color 0.2s; }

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
        <a routerLink="/sign-up" class="nav-signup">No account? <b>Sign up free</b></a>
      </nav> -->

      <!-- FORM -->
      <div class="form-wrap">
        <div class="card">

          <div class="card-header">
            <div class="card-tag">Welcome Back</div>
            <h2>Sign in</h2>
            <p>Good to see you again 👋</p>
          </div>

          @if (loginError) {
            <div class="error-banner">{{ loginError }}</div>
          }

          <form (ngSubmit)="onSubmit()">
            <div class="field">
              <label for="email">Email Address</label>
              <input [(ngModel)]="email" name="email" type="email" id="email"
                placeholder="SkillOrbit@example.com" required />
              @if (submitted && !email) {
                <p class="error">Email is required</p>
              }
            </div>

            <div class="field">
              <label for="password">Password</label>
              <input [(ngModel)]="password" name="password" type="password" id="password"
                placeholder="••••••••" required />
              @if (submitted && !password) {
                <p class="error">Password is required</p>
              }
            </div>

            <button type="submit" class="btn-submit" [disabled]="isSubmitting">
              {{ isSubmitting ? 'Signing in...' : 'Sign In →' }}
            </button>
          </form>

          <div class="signup-link">
            Don't have an account? <a routerLink="/sign-up">Sign up free</a>
          </div>

          <!-- DEMO CREDENTIALS -->
          <div class="demo">
            <div class="demo-title">Demo Accounts — click to fill</div>
            <div class="demo-row" (click)="fillDemo('employee@test.com')">
              <span class="demo-label">Employee</span>
              <span class="demo-email">employee&#64;test.com / password123</span>
            </div>
            <div class="demo-row" (click)="fillDemo('employer@test.com')">
              <span class="demo-label">Employer</span>
              <span class="demo-email">employer&#64;test.com / password123</span>
            </div>
            <div class="demo-row" (click)="fillDemo('admin@skillorbit.com', 'admin@123')">
              <span class="demo-label">Admin</span>
              <span class="demo-email">admin&#64;skillorbit.com / admin&#64;123</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  `,
})
export class SignInComponent {
  email = '';
  password = '';
  loginError = '';
  isSubmitting = false;
  submitted = false;

  constructor(private auth: AuthService, private router: Router, private cdr: ChangeDetectorRef) { }

  fillDemo(email: string, password = 'password123') {
    this.email = email;
    this.password = password;
  }

  async onSubmit() {
    this.submitted = true;
    if (!this.email || !this.password) return;

    this.loginError = '';
    this.isSubmitting = true;

    const success = await this.auth.login(this.email, this.password);

    if (success) {
      const user = this.auth.user();
      this.router.navigate([user?.role === 'admin' ? '/admin' : '/dashboard']);
    } else {
      this.loginError = 'Invalid email or password';
    }

    this.isSubmitting = false;
    this.cdr.markForCheck();
  }
}