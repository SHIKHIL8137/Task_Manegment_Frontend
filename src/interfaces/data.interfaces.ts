export interface UserData {
  email: string;
  name: string;
  id:string;
  role:string
}

export interface UrlData {
  id: number;
  originalUrl: string;
  shortUrl: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: UserData;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
}

export interface LandingPageProps {
  onGetStarted: () => void;
}

export interface DashboardProps {
  user: UserData;
  onLogout: () => void;
  goToLanding :()=> void;
}

export interface UrlListItemProps {
  task: any;
}

export interface ChangePasswordProps{
   handleClose: () => void 
}


export interface RegisterProps {
  onRegister: () => void;
  onSwitchToLogin: () => void;
    goToLanding :()=> void;
}

export interface LoginProps {
  onLogin: () => void;
  onSwitchToRegister: () => void;
   goToLanding :()=> void;
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export interface InputProps {
  label?: string;
  error?: string;
  className?: string;
  success?:string
}
export interface NavbarProps {
  onNavigateToHome?: () => void;
}


export interface TaskData {
  id: string;
  taskId: string;
  title: string;
  description: string;
  dueDate: string;
  priority: "high" | "medium" | "low";
  status: "pending" | "completed" | "in-progress";
  createdAt: string;
  updatedAt: string;
  assignedUserId: object;
}

export interface TaskListItemProps {
  task: TaskData;
  onViewDetails?: (task: TaskData,user:UserData) => void;
    user: UserData;
}


export interface User {
  id: string;
  name: string;
  email: string;
}

export interface FetchTasksResponse {
  data: TaskData[];
  total: number;
}

export interface FetchTasksOptions {
  filter?: {
    priority?: string;
    status?: string;
  };
  search?: string;
  skip: number;
  limit: number;
  sortBy: string;
  sortOrder: "asc" | "desc";
}

export interface TaskManagementFormProps {
  search: string;
  setSearch: (value: string) => void;
  priority: string;
  setPriority: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
}



export interface UserInfo {
  userId: string;
  name: string;
  email: string;
}

export interface SubmissionData {
  submissionId: string;
  taskId: TaskData;
  documents: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: UserInfo;
  isVerified: boolean;
}
