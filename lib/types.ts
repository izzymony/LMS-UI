export type UserRole = 'admin' | 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  section: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  remarks?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  subject: string;
  class: string;
  description: string;
  fileType: 'pdf' | 'doc' | 'video' | 'link';
  fileUrl: string;
  uploadedBy: string;
  uploadedAt: string;
  thumbnailUrl?: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
  receiptNumber?: string;
}

export interface Mark {
  id: string;
  studentId: string;
  subject: string;
  examType: string;
  marks: number;
  maxMarks: number;
  date: string;
  grade: string;
}

export interface ReportCard {
  studentId: string;
  studentName: string;
  class: string;
  section: string;
  term: string;
  marks: Mark[];
  totalMarks: number;
  percentage: number;
  grade: string;
  attendance: number;
  remarks: string;
}
