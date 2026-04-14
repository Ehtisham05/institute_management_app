export type UserRole = 'admin' | 'teacher' | 'student';

export type AppUser = {
  id: string;
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  batchIds?: string[];
};

export type Course = {
  id: string;
  title: string;
  duration: string;
  fee: number;
  description: string;
  materialLinks?: string[];
  createdAt?: string;
};

export type Batch = {
  id: string;
  courseId: string;
  batchName: string;
  startDate: string;
  timing: string;
  seats: number;
  teacherId?: string;
  active: boolean;
  createdAt?: string;
};

export type Student = {
  id: string;
  fullName: string;
  phone: string;
  guardianName: string;
  guardianPhone: string;
  courseId: string;
  batchId: string;
  progress: number;
  active: boolean;
  createdAt?: string;
};

export type AttendanceRecord = {
  id: string;
  studentId: string;
  batchId: string;
  date: string;
  status: 'present' | 'absent';
  markedBy: string;
  createdAt?: string;
};

export type FeeRecord = {
  id: string;
  studentId: string;
  month: string;
  amountDue: number;
  amountPaid: number;
  paidAt?: string;
  status: 'paid' | 'unpaid' | 'partial';
  createdAt?: string;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  audience: 'all' | 'students' | 'teachers';
  createdAt?: string;
};

export type DashboardStats = {
  totalStudents: number;
  totalRevenue: number;
  activeBatches: number;
  pendingFees: number;
};
