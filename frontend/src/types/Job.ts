
export interface Job {
  id: number;
  title: string;
  company: string;
  description: string;
  location: string;
  employmentType: string;
  salaryMin: number;
  salaryMax: number;
  isActive: boolean;
  createdAt: string;
}
