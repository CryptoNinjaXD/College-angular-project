export interface Application {
  _id: string;
  jobId: any; // Can be string or populated object
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  employeeUniversity?: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedDate: string;
  coverLetter: string;
  proposedRate: number;
  experience?: string;
}
