import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      { path: 'sign-in', loadComponent: () => import('./pages/sign-in/sign-in.component').then(m => m.SignInComponent) },
      { path: 'sign-up', loadComponent: () => import('./pages/sign-up/sign-up.component').then(m => m.SignUpComponent) },
    ],
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'jobs', loadComponent: () => import('./pages/jobs/jobs.component').then(m => m.JobsComponent) },
      { path: 'jobs/:id', loadComponent: () => import('./pages/job-details/job-details.component').then(m => m.JobDetailsComponent) },
      { path: 'jobs/:id/apply', loadComponent: () => import('./pages/job-apply/job-apply.component').then(m => m.JobApplyComponent) },
      { path: 'my-jobs', loadComponent: () => import('./pages/my-jobs/my-jobs.component').then(m => m.MyJobsComponent) },
      { path: 'my-applications', loadComponent: () => import('./pages/my-applications/my-applications.component').then(m => m.MyApplicationsComponent) },
      { path: 'profile', loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent) },
      { path: 'post-job', loadComponent: () => import('./pages/post-job/post-job.component').then(m => m.PostJobComponent) },
    ],
  },
  {
    path: 'admin',
    loadComponent: () => import('./layouts/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate: [adminGuard],
    children: [
      { path: '', loadComponent: () => import('./pages/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent) },
      { path: 'users', loadComponent: () => import('./pages/admin-users/admin-users.component').then(m => m.AdminUsersComponent) },
      { path: 'jobs', loadComponent: () => import('./pages/admin-jobs/admin-jobs.component').then(m => m.AdminJobsComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
