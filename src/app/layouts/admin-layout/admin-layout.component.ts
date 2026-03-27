import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .layout { min-height: 100vh; background: #f7f5f0; display: flex; }

    /* ── SIDEBAR ── */
    aside {
      position: fixed; inset-y: 0; left: 0;
      width: 240px; background: #111;
      display: flex; flex-direction: column;
      z-index: 50;
    }

    .sidebar-brand {
      padding: 1.5rem 1.5rem 1.25rem;
      border-bottom: 1px solid rgba(255,255,255,0.07);
    }
    .brand-logo {
      font-family: 'Syne', sans-serif; font-weight: 800;
      font-size: 1.15rem; color: #fff; letter-spacing: -0.03em;
    }
    .brand-logo span { color: #e85d2f; }
    .brand-sub {
      font-size: 0.72rem; color: rgba(255,255,255,0.3);
      font-weight: 400; margin-top: 0.2rem;
      text-transform: uppercase; letter-spacing: 0.08em;
    }

    /* nav links */
    .sidebar-nav {
      flex: 1; padding: 1.25rem 0.75rem;
      display: flex; flex-direction: column; gap: 0.25rem;
    }
    .nav-item {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.7rem 0.85rem; border-radius: 10px;
      font-size: 0.88rem; font-weight: 400; color: rgba(255,255,255,0.45);
      text-decoration: none; transition: background 0.2s, color 0.2s;
    }
    .nav-item:hover { background: rgba(255,255,255,0.07); color: rgba(255,255,255,0.8); }
    .nav-item.active { background: #e85d2f; color: #fff; font-weight: 600; }
    .nav-item.active .nav-icon { opacity: 1; }
    .nav-icon { font-size: 1rem; opacity: 0.5; transition: opacity 0.2s; }
    .nav-item:hover .nav-icon { opacity: 0.8; }

    /* sidebar footer */
    .sidebar-foot {
      padding: 1rem 0.75rem;
      border-top: 1px solid rgba(255,255,255,0.07);
    }
    .sidebar-user {
      display: flex; align-items: center; gap: 0.65rem;
      padding: 0.6rem 0.85rem; margin-bottom: 0.4rem;
    }
    .avatar-sm {
      width: 30px; height: 30px; border-radius: 50%;
      background: #e85d2f; display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 0.75rem; font-weight: 800; color: #fff;
      flex-shrink: 0;
    }
    .user-info { }
    .user-name { font-size: 0.82rem; font-weight: 500; color: rgba(255,255,255,0.8); }
    .user-role { font-size: 0.68rem; color: rgba(255,255,255,0.3); font-weight: 300; }

    .btn-logout {
      display: flex; align-items: center; gap: 0.75rem;
      width: 100%; padding: 0.6rem 0.85rem; border-radius: 10px;
      background: transparent; border: none; cursor: pointer;
      font-size: 0.85rem; color: rgba(255,255,255,0.35);
      font-family: 'DM Sans', sans-serif;
      transition: background 0.2s, color 0.2s; text-align: left;
    }
    .btn-logout:hover { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.7); }

    /* ── MAIN ── */
    .main-wrap { margin-left: 240px; flex: 1; display: flex; flex-direction: column; }

    /* top bar */
    header {
      position: sticky; top: 0; z-index: 40;
      background: rgba(247,245,240,0.9); backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(0,0,0,0.07);
      padding: 1rem 2rem;
      display: flex; justify-content: space-between; align-items: center;
    }
    .page-title {
      font-family: 'Syne', sans-serif; font-size: 1.05rem;
      font-weight: 800; color: #111; letter-spacing: -0.02em;
    }
    .header-right { display: flex; align-items: center; gap: 0.65rem; }
    .header-name { font-size: 0.82rem; color: #888; font-weight: 300; }
    .header-avatar {
      width: 30px; height: 30px; border-radius: 50%;
      background: #e85d2f; display: flex; align-items: center; justify-content: center;
      font-family: 'Syne', sans-serif; font-size: 0.75rem; font-weight: 800; color: #fff;
    }

    main { padding: 2rem; flex: 1; }
  `],
  template: `
    <div class="layout">

      <!-- SIDEBAR -->
      <aside>
        <div class="sidebar-brand">
          <div class="brand-logo">Skill<span>Orbit</span></div>
          <div class="brand-sub">Admin Panel</div>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/admin" routerLinkActive="active"
            [routerLinkActiveOptions]="{ exact: true }" class="nav-item">
            <span class="nav-icon">⊞</span> Dashboard
          </a>
          <a routerLink="/admin/users" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">👥</span> Users
          </a>
          <a routerLink="/admin/jobs" routerLinkActive="active" class="nav-item">
            <span class="nav-icon">💼</span> Jobs
          </a>
        </nav>

        <div class="sidebar-foot">
          <div class="sidebar-user">
            <div class="avatar-sm">{{ auth.user()?.name?.charAt(0)?.toUpperCase() }}</div>
            <div class="user-info">
              <div class="user-name">{{ auth.user()?.name }}</div>
              <div class="user-role">Administrator</div>
            </div>
          </div>
          <button class="btn-logout" (click)="handleLogout()">
            <span>↩</span> Logout
          </button>
        </div>
      </aside>

      <!-- MAIN -->
      <div class="main-wrap">
        <header>
          <div class="page-title">{{ pageTitle }}</div>
          <div class="header-right">
            <span class="header-name">{{ auth.user()?.name }}</span>
            <div class="header-avatar">{{ auth.user()?.name?.charAt(0)?.toUpperCase() }}</div>
          </div>
        </header>

        <main>
          <router-outlet />
        </main>
      </div>

    </div>
  `,
})
export class AdminLayoutComponent {
  constructor(public auth: AuthService, private router: Router) {}

  get pageTitle(): string {
    const url = this.router.url;
    if (url === '/admin' || url === '/admin/') return 'Dashboard';
    if (url.includes('/admin/users')) return 'User Management';
    if (url.includes('/admin/jobs'))  return 'Job Management';
    return 'Admin';
  }

  handleLogout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}