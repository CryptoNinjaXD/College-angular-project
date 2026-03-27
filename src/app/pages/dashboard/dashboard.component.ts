import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EmployeeDashboardComponent } from '../../components/employee-dashboard/employee-dashboard.component';
import { EmployerDashboardComponent } from '../../components/employer-dashboard/employer-dashboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [EmployeeDashboardComponent, EmployerDashboardComponent],
  styles: [`
    .success-banner {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 12px;
      padding: 1rem 1.25rem;
      margin-bottom: 2rem;
      animation: fadeUp 0.4s ease both;
      font-family: 'DM Sans', sans-serif;
    }
    .success-text {
      font-size: 0.88rem;
      color: #166534;
      margin: 0;
      font-weight: 400;
    }
    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      color: #bbb;
      font-size: 0.9rem;
      font-weight: 300;
      font-family: 'DM Sans', sans-serif;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }
  `],
  template: `
    @if (showSuccessMessage) {
      <div class="success-banner">
        <span>✅</span>
        <p class="success-text">Application submitted! The employer will review it and get back to you.</p>
      </div>
    }

    @if (!user()) {
      <div class="loading">Loading your dashboard...</div>
    } @else if (user()!.userType === 'employee') {
      <app-employee-dashboard [user]="user()!" />
    } @else {
      <app-employer-dashboard [user]="user()!" />
    }
  `,
})
export class DashboardComponent {
  showSuccessMessage = false;
  user;

  constructor(private auth: AuthService, private route: ActivatedRoute) {
    this.user = this.auth.user;

    this.route.queryParams.subscribe(params => {
      if (params['applied'] === 'true') {
        this.showSuccessMessage = true;
        setTimeout(() => this.showSuccessMessage = false, 5000);
      }
    });
  }
}