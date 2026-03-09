export interface Job {
  _id: string;
  title: string;
  description: string;
  requirements?: string;
  company: string;
  employerId: string;
  employerName: string;
  budget: number;
  budgetType?: string;
  duration: string;
  skills?: string[];
  applicationsCount: number;
  postedDate: string;
  deadline?: string;
  status: 'active' | 'closed' | 'completed' | 'draft';
  category: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  locationType?: string;
  employeesNeeded?: number;
}
