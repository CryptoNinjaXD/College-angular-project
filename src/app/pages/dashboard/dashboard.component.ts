import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EmployeeDashboardComponent } from '../../components/employee-dashboard/employee-dashboard.component';
import { EmployerDashboardComponent } from '../../components/employer-dashboard/employer-dashboard.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [EmployeeDashboardComponent, EmployerDashboardComponent],
  template: `
    @if (showSuccessMessage) {
      <div class="mb-6 bg-green-50 border border-green-200 rounded-md p-4">
        <p class="text-green-700">
          Application submitted successfully! The employer will review your application and get back to you.
        </p>
      </div>
    }

    @if (!user()) {
      <div class="flex items-center justify-center min-h-[60vh]">
        <p class="text-gray-500">Loading...</p>
      </div>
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
