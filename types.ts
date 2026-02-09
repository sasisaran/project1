
export enum ProjectCategory {
  FRONTEND = 'Frontend',
  BACKEND = 'Backend',
  FULLSTACK = 'Fullstack',
  AI_ML = 'AI & ML',
  MOBILE = 'Mobile App'
}

export enum PaymentStatus {
  PENDING = 'Pending',
  VERIFYING = 'Verifying',
  COMPLETED = 'Completed',
  FAILED = 'Failed'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  price: number;
  category: ProjectCategory;
  techStack: string[];
  imageUrl: string;
  fileUrl?: string; 
  fileName?: string; 
  features: string[];
  createdAt: string;
}

export interface CartItem {
  project: Project;
  quantity: number;
}

export interface User {
  email: string;
  role: 'admin' | 'student';
}

export interface Transaction {
  id: string;
  userEmail: string;
  amount: number;
  items: string[];
  status: PaymentStatus;
  timestamp: string;
}
