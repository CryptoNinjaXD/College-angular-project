import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');

    :host { display: block; font-family: 'DM Sans', sans-serif; }

    .page {
      min-height: 100vh;
      background: #f7f5f0;
      position: relative;
      overflow: hidden;
    }

    /* ── FLOATING SKILL CHIPS ── */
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
      font-size: 0.8rem;
      letter-spacing: 0.03em;
      color: #111;
      background: #fff;
      border: 1.5px solid #e5e2db;
      border-radius: 100px;
      padding: 0.35rem 0.85rem;
      opacity: 0;
      animation: chipFloat linear infinite;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    /* positions */
    .chip:nth-child(1)  { top: 9%;  left: 5%;   animation-duration: 8s;   animation-delay: 0s;   }
    .chip:nth-child(2)  { top: 18%; right: 7%;  animation-duration: 10s;  animation-delay: 1.2s; }
    .chip:nth-child(3)  { top: 38%; left: 4%;   animation-duration: 9s;   animation-delay: 2.4s; }
    .chip:nth-child(4)  { top: 58%; right: 6%;  animation-duration: 7s;   animation-delay: 0.6s; }
    .chip:nth-child(5)  { top: 72%; left: 8%;   animation-duration: 11s;  animation-delay: 3.2s; }
    .chip:nth-child(6)  { top: 28%; left: 18%;  animation-duration: 8.5s; animation-delay: 1.8s; }
    .chip:nth-child(7)  { top: 48%; right: 14%; animation-duration: 9.5s; animation-delay: 2.8s; }
    .chip:nth-child(8)  { top: 83%; right: 18%; animation-duration: 10s;  animation-delay: 0.9s; }
    .chip:nth-child(9)  { top: 6%;  left: 38%;  animation-duration: 7.5s; animation-delay: 4.1s; }
    .chip:nth-child(10) { top: 68%; left: 28%;  animation-duration: 12s;  animation-delay: 1.5s; }
    .chip:nth-child(11) { top: 33%; right: 26%; animation-duration: 8s;   animation-delay: 3.8s; }
    .chip:nth-child(12) { top: 88%; left: 52%;  animation-duration: 9s;   animation-delay: 2.1s; }

    /* accent colored chips */
    .chip:nth-child(3),
    .chip:nth-child(7),
    .chip:nth-child(11) {
      color: #e85d2f;
      border-color: #fdd5c7;
      background: #fff7f4;
    }

    @keyframes chipFloat {
      0%   { opacity: 0;    transform: translateY(0px);   }
      10%  { opacity: 0.18; }
      50%  { opacity: 0.18; transform: translateY(-16px); }
      90%  { opacity: 0.18; }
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
    }
    .logo span { color: #e85d2f; }
    .nav-right { display: flex; gap: 1rem; align-items: center; }
    .nav-signin { font-size: 0.88rem; color: #555; text-decoration: none; }
    .nav-signup {
      font-size: 0.88rem;
      background: #111;
      color: #fff;
      padding: 0.5rem 1.1rem;
      border-radius: 100px;
      text-decoration: none;
      font-weight: 500;
      transition: background 0.2s;
    }
    .nav-signup:hover { background: #333; }

    /* ── HERO ── */
    .hero {
      position: relative;
      z-index: 1;
      max-width: 680px;
      margin: 7rem auto 5rem;
      padding: 0 2rem;
      text-align: center;
    }
    .tag {
      display: inline-block;
      background: #fff7f4;
      border: 1px solid #fdd5c7;
      color: #e85d2f;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.3rem 0.85rem;
      border-radius: 100px;
      margin-bottom: 1.75rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      animation: fadeUp 0.5s ease both;
    }
    h1 {
      font-family: 'Syne', sans-serif;
      font-size: clamp(2.5rem, 5vw, 3.75rem);
      font-weight: 800;
      color: #111;
      letter-spacing: -0.04em;
      line-height: 1.08;
      margin: 0 0 1.25rem;
      animation: fadeUp 0.5s 0.1s ease both;
    }
    h1 em { color: #e85d2f; font-style: italic; }
    .desc {
      font-size: 1rem;
      color: #777;
      line-height: 1.7;
      font-weight: 300;
      margin-bottom: 2.5rem;
      animation: fadeUp 0.5s 0.2s ease both;
    }
    .actions {
      display: flex;
      gap: 0.75rem;
      justify-content: center;
      animation: fadeUp 0.5s 0.3s ease both;
    }
    .btn-primary {
      background: #e85d2f;
      color: #fff;
      padding: 0.8rem 1.6rem;
      border-radius: 100px;
      text-decoration: none;
      font-weight: 500;
      font-size: 0.95rem;
      transition: transform 0.2s, box-shadow 0.2s;
      box-shadow: 0 4px 16px rgba(232,93,47,0.3);
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(232,93,47,0.4); }
    .btn-outline {
      background: transparent;
      color: #111;
      padding: 0.8rem 1.6rem;
      border-radius: 100px;
      text-decoration: none;
      font-weight: 500;
      font-size: 0.95rem;
      border: 1.5px solid #ddd;
      transition: border-color 0.2s;
    }
    .btn-outline:hover { border-color: #111; }

    /* ── CARDS ── */
    .cards {
      position: relative;
      z-index: 1;
      max-width: 900px;
      margin: 0 auto 6rem;
      padding: 0 2rem;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
      animation: fadeUp 0.5s 0.4s ease both;
    }
    .card {
      background: rgba(255,255,255,0.8);
      backdrop-filter: blur(8px);
      border: 1px solid #ede9e3;
      border-radius: 18px;
      padding: 1.75rem;
      transition: transform 0.25s, box-shadow 0.25s;
    }
    .card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(0,0,0,0.07); }
    .card-icon { font-size: 1.5rem; margin-bottom: 1rem; }
    .card h3 {
      font-family: 'Syne', sans-serif;
      font-size: 1rem;
      font-weight: 700;
      color: #111;
      margin: 0 0 0.4rem;
    }
    .card p {
      font-size: 0.85rem;
      color: #888;
      line-height: 1.6;
      margin: 0;
      font-weight: 300;
    }

    .divider {
      position: relative; z-index: 1;
      max-width: 900px; margin: 0 auto 3rem;
      border: none; border-top: 1px solid #ede9e3;
    }
    footer {
      position: relative; z-index: 1;
      text-align: center; padding: 2rem;
      font-size: 0.8rem; color: #bbb;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @media (max-width: 640px) {
      nav { padding: 1.25rem 1.5rem; }
      .hero { margin: 5rem auto 4rem; }
      .cards { grid-template-columns: 1fr; }
      .actions { flex-direction: column; align-items: center; }
      .chip { display: none; }
    }
  `],
  template: `
    <div class="page">

      <!-- FLOATING SKILL CHIPS -->
      <div class="bg-elements">
        <span class="chip">Coding</span>
        <span class="chip">Graphic Design</span>
        <span class="chip">Video Editing</span>
        <span class="chip">Marketing</span>
        <span class="chip">Research</span>
        <span class="chip">Data Analytics</span>
        <span class="chip">UI / UX</span>
        <span class="chip">Content Writing</span>
        <span class="chip">Web Dev</span>
        <span class="chip">Photography</span>
        <span class="chip">Social Media</span>
        <span class="chip">Translation</span>
      </div>

      <!-- NAVBAR -->
      <nav>
        <div class="logo">Skill<span>Orbit</span></div>
        <div class="nav-right">
          <a routerLink="/sign-in" class="nav-signin">Sign In</a>
          <a routerLink="/sign-up" class="nav-signup">Get Started</a>
        </div>
      </nav>

      <!-- HERO -->
      <section class="hero">
        <div class="tag">College Freelance Platform</div>
        <h1>Find work that fits<br>your <em>skills.</em></h1>
        <p class="desc">
          Connect employees with freelance opportunities. Find jobs, browse jobs, apply, and build your portfolio, all in one place.
        </p>
        <div class="actions">
          <a routerLink="/sign-up" class="btn-primary">Create Account</a>
          <a routerLink="/sign-in" class="btn-outline">Sign In</a>
        </div>
      </section>

      <!-- CARDS -->
      <div class="cards">
        <div class="card">
          <div class="card-icon">🔍</div>
          <h3>Browse Jobs</h3>
          <p>Browse freelance opportunities tailored for employees</p>
        </div>
        <div class="card">
          <div class="card-icon">📁</div>
          <h3>Build Your Portfolio</h3>
          <p>Showcase your work and grow your professional profile</p>
        </div>
        <div class="card">
          <div class="card-icon">🎓</div>
          <h3>Earn While You Study</h3>
          <p>Gain real-world experience while funding your education</p>
        </div>
      </div>

      <hr class="divider" />
      <footer>© 2026 Skill Orbit · Built for college students</footer>

    </div>
  `,
})
export class HomeComponent {}