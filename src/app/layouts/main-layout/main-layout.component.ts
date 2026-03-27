import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .layout { min-height: 100vh; background: #f7f5f0; }

    /* ── NAV ── */
    nav {
      position: sticky; top: 0; z-index: 50;
      background: rgba(247,245,240,0.9);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(0,0,0,0.07);
    }
    .nav-inner {
      max-width: 1100px;
      margin: 0 auto;
      padding: 0 2rem;
      height: 64px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .nav-left { display: flex; align-items: center; gap: 2.5rem; }

    .logo {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: 1.2rem;
      color: #111;
      letter-spacing: -0.03em;
      text-decoration: none;
    }
    .logo span { color: #e85d2f; }

    .nav-links { display: flex; gap: 1.75rem; }
    .nav-link {
      font-size: 0.88rem;
      color: #666;
      text-decoration: none;
      font-weight: 400;
      transition: color 0.2s;
    }
    .nav-link:hover { color: #111; }

    /* ── USER AREA ── */
    .nav-right { display: flex; align-items: center; gap: 1.25rem; }

    .user-pill {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      text-decoration: none;
      padding: 0.35rem 0.75rem 0.35rem 0.35rem;
      border-radius: 100px;
      border: 1px solid #ede9e3;
      background: #fff;
      transition: box-shadow 0.2s;
    }
    .user-pill:hover { box-shadow: 0 2px 10px rgba(0,0,0,0.08); }

    .avatar {
      width: 30px; height: 30px;
      border-radius: 50%;
      background: #e85d2f;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Syne', sans-serif;
      font-size: 0.78rem;
      font-weight: 800;
      color: #fff;
      flex-shrink: 0;
    }

    .user-info { line-height: 1.2; }
    .user-name {
      font-size: 0.82rem;
      font-weight: 500;
      color: #111;
      display: block;
    }
    .user-role {
      font-size: 0.7rem;
      color: #aaa;
      font-weight: 300;
      display: block;
    }

    .btn-logout {
      font-size: 0.82rem;
      color: #bbb;
      background: none;
      border: none;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      font-weight: 400;
      padding: 0;
      transition: color 0.2s;
    }
    .btn-logout:hover { color: #e85d2f; }

    /* ── MAIN CONTENT ── */
    main {
      max-width: 1100px;
      margin: 0 auto;
      padding: 2.5rem 2rem;
    }

    @media (max-width: 640px) {
      .nav-inner { padding: 0 1.25rem; }
      .nav-links  { display: none; }
      main { padding: 1.5rem 1rem; }
    }
  `],
  template: `
    <div class="layout">

      <nav>
        <div class="nav-inner">

          <!-- Left: Logo + Links -->
          <div class="nav-left">
            <a routerLink="/dashboard" class="logo">Skill<span>Orbit</span></a>
            <div class="nav-links">
              @if (auth.user()?.userType === 'employee') {
                <a routerLink="/jobs" class="nav-link">Browse Jobs</a>
                <a routerLink="/my-applications" class="nav-link">My Applications</a>
              } @else {
                <a routerLink="/post-job" class="nav-link">Post Job</a>
                <a routerLink="/my-jobs" class="nav-link">My Jobs</a>
              }
            </div>
          </div>

          <!-- Right: User + Logout -->
          <div class="nav-right">
            <a routerLink="/profile" class="user-pill">
              <div class="avatar">{{ auth.user()?.name?.charAt(0)?.toUpperCase() }}</div>
              <div class="user-info">
                <span class="user-name">{{ auth.user()?.name }}</span>
                <span class="user-role">{{ auth.user()?.userType === 'employee' ? 'Employee' : 'Employer' }}</span>
              </div>
            </a>
            <button class="btn-logout" (click)="handleLogout()">Logout</button>
          </div>

        </div>
      </nav>

      <main>
        <router-outlet />
      </main>

    </div>
  `,
})
export class MainLayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}