export type UserType = 'employee' | 'employer';

export interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  role: 'user' | 'admin';
  profilePicture?: string;
  // Employee specific fields
  university?: string;
  skills?: string[];
  rating?: number;
  completedJobs?: number;
  // Employer specific fields
  company?: string;
  verified?: boolean;
  totalHired?: number;
}
