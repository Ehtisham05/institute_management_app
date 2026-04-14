export type UserRole = 'admin' | 'student' | 'parent';

export type User = {
  id: string;
  uid: string;
  name: string;
  email: string;
  role: UserRole;
};

export type Course = {
  id: string;
  title: string;
  duration: string;
  fee: string;
  description: string;
  createdAt?: string;
};

export type Batch = {
  id: string;
  courseId: string;
  batchName: string;
  startDate: string;
  timing: string;
  seats: number;
  createdAt?: string;
};

export type NewsEvent = {
  id: string;
  title: string;
  details: string;
  date: string;
  type: 'news' | 'event';
  createdAt?: string;
};
