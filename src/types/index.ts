export type JobStatus = 
  | 'Applied'
  | 'Shortlisted'
  | 'Assessment'
  | 'Interview'
  | 'Technical Round'
  | 'HR Round'
  | 'Offer'
  | 'Joined'
  | 'Rejected'
  | 'Accepted'
  | 'Withdrawn';

export type JobType = 
  | 'Full-time'
  | 'Part-time'
  | 'Contract'
  | 'Internship'
  | 'Freelance';

export type Priority = 
  | 'Low'
  | 'Medium'
  | 'High'
  | 'Urgent';

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  jobType: JobType;
  priority: Priority;
  dateApplied: string;
  deadline?: string;
  location?: string;
  salary?: string;
  jobUrl?: string;
  description?: string;
  notes?: string;
  interviewDate?: string;
  recruiterName?: string;
  recruiterEmail?: string;
  isArchived: boolean;
  isWishlist: boolean;
  createdAt: string;
  updatedAt: string;
  // New fields for enhanced features
  whatILearned?: string;
  questionsAsked?: string;
  resumeMatchScore?: number;
  missingKeywords?: string[];
  resumeId?: string;
  companyInfo?: {
    website?: string;
    notes?: string;
  };
}

export interface JobStats {
  total: number;
  interviews: number;
  offers: number;
  rejections: number;
  wishlist: number;
  archived: number;
  successRate: number;
  interviewRate: number;
  offerRate: number;
}

export interface MonthlyData {
  month: string;
  count: number;
}

export interface WeeklyData {
  week: string;
  count: number;
}

export interface Activity {
  id: string;
  type: 'created' | 'updated' | 'deleted' | 'status_changed';
  applicationId: string;
  companyName: string;
  description: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'deadline' | 'interview' | 'status' | 'info';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

export interface Resume {
  id: string;
  name: string;
  content: string;
  uploadedAt: string;
}

export interface Goal {
  id: string;
  type: 'weekly_applications' | 'weekly_interviews' | 'monthly_applications';
  target: number;
  current: number;
  period: string; // ISO week or month string
  createdAt: string;
}
