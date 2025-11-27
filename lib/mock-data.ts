import { Student, Attendance, StudyMaterial, FeeRecord, Mark, User } from './types';

export const currentUser: User = {
  id: '1',
  name: 'John Doe',
  email: 'john@school.edu',
  role: 'admin', // Change to 'teacher' or 'student' to test different views
};

export const students: Student[] = [
  {
    id: 's1',
    name: 'Emma Wilson',
    rollNumber: '2024001',
    class: '10',
    section: 'A',
    email: 'emma.wilson@school.edu',
    phone: '+1234567890',
  },
  {
    id: 's2',
    name: 'Liam Brown',
    rollNumber: '2024002',
    class: '10',
    section: 'A',
    email: 'liam.brown@school.edu',
    phone: '+1234567891',
  },
  {
    id: 's3',
    name: 'Olivia Davis',
    rollNumber: '2024003',
    class: '10',
    section: 'A',
    email: 'olivia.davis@school.edu',
    phone: '+1234567892',
  },
  {
    id: 's4',
    name: 'Noah Martinez',
    rollNumber: '2024004',
    class: '10',
    section: 'B',
    email: 'noah.martinez@school.edu',
    phone: '+1234567893',
  },
  {
    id: 's5',
    name: 'Ava Garcia',
    rollNumber: '2024005',
    class: '10',
    section: 'B',
    email: 'ava.garcia@school.edu',
    phone: '+1234567894',
  },
];

export const attendanceRecords: Attendance[] = [
  { id: 'a1', studentId: 's1', date: '2024-01-15', status: 'present' },
  { id: 'a2', studentId: 's2', date: '2024-01-15', status: 'absent', remarks: 'Sick leave' },
  { id: 'a3', studentId: 's3', date: '2024-01-15', status: 'present' },
  { id: 'a4', studentId: 's4', date: '2024-01-15', status: 'late', remarks: 'Arrived 10 min late' },
  { id: 'a5', studentId: 's5', date: '2024-01-15', status: 'present' },
];

export const studyMaterials: StudyMaterial[] = [
  {
    id: 'm1',
    title: 'Introduction to Algebra',
    subject: 'Mathematics',
    class: '10',
    description: 'Basic concepts of algebraic equations and their applications',
    fileType: 'pdf',
    fileUrl: '/materials/algebra-intro.pdf',
    uploadedBy: 'Dr. Sarah Johnson',
    uploadedAt: '2024-01-10',
  },
  {
    id: 'm2',
    title: 'Photosynthesis in Plants',
    subject: 'Biology',
    class: '10',
    description: 'Complete guide to understanding photosynthesis process',
    fileType: 'pdf',
    fileUrl: '/materials/photosynthesis.pdf',
    uploadedBy: 'Prof. Michael Chen',
    uploadedAt: '2024-01-12',
  },
  {
    id: 'm3',
    title: 'World War II Documentary',
    subject: 'History',
    class: '10',
    description: 'Comprehensive video series on World War II events',
    fileType: 'video',
    fileUrl: '/materials/ww2-documentary.mp4',
    uploadedBy: 'Dr. Emily Rodriguez',
    uploadedAt: '2024-01-08',
  },
  {
    id: 'm4',
    title: 'Shakespeare: Romeo and Juliet',
    subject: 'English',
    class: '10',
    description: 'Complete text and analysis of Romeo and Juliet',
    fileType: 'pdf',
    fileUrl: '/materials/romeo-juliet.pdf',
    uploadedBy: 'Prof. David Williams',
    uploadedAt: '2024-01-05',
  },
  {
    id: 'm5',
    title: 'Newton\'s Laws of Motion',
    subject: 'Physics',
    class: '10',
    description: 'Interactive simulations and explanations',
    fileType: 'link',
    fileUrl: 'https://phet.colorado.edu/sims/newtons-laws',
    uploadedBy: 'Dr. Sarah Johnson',
    uploadedAt: '2024-01-14',
  },
];

export const feeRecords: FeeRecord[] = [
  {
    id: 'f1',
    studentId: 's1',
    amount: 5000,
    dueDate: '2024-01-31',
    paidDate: '2024-01-20',
    status: 'paid',
    description: 'Tuition Fee - January 2024',
    receiptNumber: 'RCP-2024-001',
  },
  {
    id: 'f2',
    studentId: 's2',
    amount: 5000,
    dueDate: '2024-01-31',
    status: 'pending',
    description: 'Tuition Fee - January 2024',
  },
  {
    id: 'f3',
    studentId: 's3',
    amount: 5000,
    dueDate: '2024-01-15',
    status: 'overdue',
    description: 'Tuition Fee - January 2024',
  },
  {
    id: 'f4',
    studentId: 's4',
    amount: 5000,
    dueDate: '2024-01-31',
    paidDate: '2024-01-18',
    status: 'paid',
    description: 'Tuition Fee - January 2024',
    receiptNumber: 'RCP-2024-002',
  },
  {
    id: 'f5',
    studentId: 's5',
    amount: 5000,
    dueDate: '2024-01-10',
    status: 'overdue',
    description: 'Tuition Fee - January 2024',
  },
];

export const marks: Mark[] = [
  // Student s1 - Emma Wilson
  { id: 'mk1', studentId: 's1', subject: 'Mathematics', examType: 'Mid-Term', marks: 85, maxMarks: 100, date: '2024-01-10', grade: 'A' },
  { id: 'mk2', studentId: 's1', subject: 'Physics', examType: 'Mid-Term', marks: 78, maxMarks: 100, date: '2024-01-11', grade: 'B+' },
  { id: 'mk3', studentId: 's1', subject: 'Chemistry', examType: 'Mid-Term', marks: 92, maxMarks: 100, date: '2024-01-12', grade: 'A+' },
  { id: 'mk4', studentId: 's1', subject: 'Biology', examType: 'Mid-Term', marks: 88, maxMarks: 100, date: '2024-01-13', grade: 'A' },
  { id: 'mk5', studentId: 's1', subject: 'English', examType: 'Mid-Term', marks: 90, maxMarks: 100, date: '2024-01-14', grade: 'A+' },

  // Previous exams for trend
  { id: 'mk6', studentId: 's1', subject: 'Mathematics', examType: 'Unit Test 1', marks: 75, maxMarks: 100, date: '2023-12-01', grade: 'B+' },
  { id: 'mk7', studentId: 's1', subject: 'Mathematics', examType: 'Unit Test 2', marks: 80, maxMarks: 100, date: '2023-12-15', grade: 'A-' },
  { id: 'mk8', studentId: 's1', subject: 'Physics', examType: 'Unit Test 1', marks: 70, maxMarks: 100, date: '2023-12-02', grade: 'B' },
  { id: 'mk9', studentId: 's1', subject: 'Physics', examType: 'Unit Test 2', marks: 75, maxMarks: 100, date: '2023-12-16', grade: 'B+' },

  // Student s2 - Liam Brown
  { id: 'mk10', studentId: 's2', subject: 'Mathematics', examType: 'Mid-Term', marks: 72, maxMarks: 100, date: '2024-01-10', grade: 'B' },
  { id: 'mk11', studentId: 's2', subject: 'Physics', examType: 'Mid-Term', marks: 68, maxMarks: 100, date: '2024-01-11', grade: 'B-' },
  { id: 'mk12', studentId: 's2', subject: 'Chemistry', examType: 'Mid-Term', marks: 75, maxMarks: 100, date: '2024-01-12', grade: 'B+' },
  { id: 'mk13', studentId: 's2', subject: 'Biology', examType: 'Mid-Term', marks: 80, maxMarks: 100, date: '2024-01-13', grade: 'A-' },
  { id: 'mk14', studentId: 's2', subject: 'English', examType: 'Mid-Term', marks: 78, maxMarks: 100, date: '2024-01-14', grade: 'B+' },
];
