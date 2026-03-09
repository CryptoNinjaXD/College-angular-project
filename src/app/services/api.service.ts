import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Job } from '../models/job.model';
import { Application } from '../models/application.model';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  // Jobs
  async getJobs(filters?: { employerId?: string; status?: string }): Promise<Job[]> {
    let params = new HttpParams();
    if (filters?.employerId) params = params.set('employerId', filters.employerId);
    if (filters?.status) params = params.set('status', filters.status);
    const data = await firstValueFrom(this.http.get<{ jobs: Job[] }>('/api/jobs', { params }));
    return data.jobs;
  }

  async getJob(id: string): Promise<Job> {
    const data = await firstValueFrom(this.http.get<{ job: Job }>(`/api/jobs/${id}`));
    return data.job;
  }

  async createJob(jobData: any): Promise<Job> {
    const data = await firstValueFrom(this.http.post<{ job: Job }>('/api/jobs', jobData));
    return data.job;
  }

  async updateJob(id: string, updates: any): Promise<Job> {
    const data = await firstValueFrom(this.http.patch<{ job: Job }>(`/api/jobs/${id}`, updates));
    return data.job;
  }

  // Applications
  async getApplications(filters?: { jobId?: string; employeeId?: string }): Promise<Application[]> {
    let params = new HttpParams();
    if (filters?.jobId) params = params.set('jobId', filters.jobId);
    if (filters?.employeeId) params = params.set('employeeId', filters.employeeId);
    const data = await firstValueFrom(this.http.get<{ applications: Application[] }>('/api/applications', { params }));
    return data.applications;
  }

  async createApplication(applicationData: any): Promise<Application> {
    const data = await firstValueFrom(this.http.post<{ application: Application }>('/api/applications', applicationData));
    return data.application;
  }

  async updateApplication(id: string, updates: any): Promise<Application> {
    const data = await firstValueFrom(this.http.patch<{ application: Application }>(`/api/applications/${id}`, updates));
    return data.application;
  }

  // Users
  async getUser(id: string): Promise<any> {
    const data = await firstValueFrom(this.http.get<{ user: any }>(`/api/users/${id}`));
    return data.user;
  }

  async updateUser(id: string, updates: any): Promise<any> {
    const data = await firstValueFrom(this.http.patch<{ user: any }>(`/api/users/${id}`, updates));
    return data.user;
  }

  // Auth
  async signup(userData: any): Promise<any> {
    return firstValueFrom(this.http.post('/api/auth/signup', userData));
  }

  // Admin
  async getAdminStats(adminId: string): Promise<any> {
    const data = await firstValueFrom(this.http.get<any>('/api/admin/stats', {
      headers: { 'x-admin-id': adminId }
    }));
    return data;
  }

  async getAdminUsers(adminId: string, filters?: { search?: string; userType?: string }): Promise<any[]> {
    let params = new HttpParams();
    if (filters?.search) params = params.set('search', filters.search);
    if (filters?.userType && filters.userType !== 'all') params = params.set('userType', filters.userType);
    const data = await firstValueFrom(this.http.get<{ users: any[] }>('/api/admin/users', {
      params, headers: { 'x-admin-id': adminId }
    }));
    return data.users;
  }

  async updateAdminUser(adminId: string, userId: string, updates: any): Promise<any> {
    const data = await firstValueFrom(this.http.patch<{ user: any }>(`/api/admin/users/${userId}`, updates, {
      headers: { 'x-admin-id': adminId }
    }));
    return data.user;
  }

  async deleteAdminUser(adminId: string, userId: string): Promise<void> {
    await firstValueFrom(this.http.delete(`/api/admin/users/${userId}`, {
      headers: { 'x-admin-id': adminId }
    }));
  }

  async getAdminJobs(adminId: string, filters?: { search?: string; status?: string }): Promise<any[]> {
    let params = new HttpParams();
    if (filters?.search) params = params.set('search', filters.search);
    if (filters?.status && filters.status !== 'all') params = params.set('status', filters.status);
    const data = await firstValueFrom(this.http.get<{ jobs: any[] }>('/api/admin/jobs', {
      params, headers: { 'x-admin-id': adminId }
    }));
    return data.jobs;
  }

  async updateAdminJob(adminId: string, jobId: string, updates: any): Promise<any> {
    const data = await firstValueFrom(this.http.patch<{ job: any }>(`/api/admin/jobs/${jobId}`, updates, {
      headers: { 'x-admin-id': adminId }
    }));
    return data.job;
  }

  async deleteAdminJob(adminId: string, jobId: string): Promise<void> {
    await firstValueFrom(this.http.delete(`/api/admin/jobs/${jobId}`, {
      headers: { 'x-admin-id': adminId }
    }));
  }
}
