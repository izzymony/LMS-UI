'use client'
import React, { useState } from 'react'
import { Search, Mail, Phone, Plus, Calendar, Edit, Trash2, ChevronLeft, ChevronRight, MapPin, Heart, BookOpen, User } from 'lucide-react'
import Image from 'next/image'
import StudentAdd from './StudentAdd';

interface Result {
  subject: string;
  marks: number;
  total: number;
  grade: string;
}

interface Student {
  image: string;
  name: string;
  nickname?: string;
  email: string;
  id: string;
  year: string;
  class: string;
  phone: string;
  status: 'active' | 'inactive';
  department?: string;
  gender?: string;
  dateOfBirth?: string;
  address?: string;
  presentAddress?: string;
  hobbies?: string[];
  bio?: string;
  certifications?: { year: string; description: string }[];
  results?: Result[];
}

const initialStudents: Student[] = [
  {
    image: '/students/student1.jpg',
    name: 'John Doe',
    nickname: 'Johnny',
    email: 'john.doe@eduportal.com',
    id: 'STU001',
    year: '2024',
    class: 'Grade 10-A',
    phone: '+1 (555) 123-4567',
    status: 'active',
    department: 'Science',
    gender: 'Male',
    dateOfBirth: '15/03/2008',
    address: '123 Main St, Springfield, IL 62701',
    presentAddress: '456 Oak Ave, Springfield, IL 62702',
    hobbies: ['Reading', 'Soccer', 'Chess'],
    bio: "Hi, I'm John, a 10th grade student. I love science and mathematics. In my free time, I enjoy playing soccer and reading books.",
    certifications: [{ year: '2023', description: 'Science Olympiad - Gold Medal' }],
    results: [
      { subject: 'Math', marks: 95, total: 100, grade: 'Very good' },
      { subject: 'English', marks: 88, total: 100, grade: 'Good' },
      { subject: 'Science', marks: 92, total: 100, grade: 'Very good' },
      { subject: 'History', marks: 78, total: 100, grade: 'Good' },
      { subject: 'Geography', marks: 85, total: 100, grade: 'Good' },
    ]
  },
  {
    image: '/pexels-mikhail-nilov-8297161.jpg',
    name: 'Jane Smith',
    nickname: 'Janey',
    email: 'jane.smith@eduportal.com',
    id: 'STU002',
    year: '2023',
    class: 'Grade 11-B',
    phone: '+1 (555) 234-5678',
    status: 'active',
    department: 'Arts',
    gender: 'Female',
    dateOfBirth: '22/07/2007',
    address: '789 Elm St, Chicago, IL 60601',
    presentAddress: '789 Elm St, Chicago, IL 60601',
    hobbies: ['Painting', 'Music', 'Dancing'],
    bio: "I'm Jane, passionate about arts and creative expression. I play piano and love to paint landscapes.",
    certifications: [{ year: '2022', description: 'Art Competition - First Place' }],
    results: [
      { subject: 'Math', marks: 82, total: 100, grade: 'Good' },
      { subject: 'English', marks: 94, total: 100, grade: 'Very good' },
      { subject: 'Art', marks: 98, total: 100, grade: 'Excellent' },
      { subject: 'History', marks: 86, total: 100, grade: 'Good' },
      { subject: 'Music', marks: 95, total: 100, grade: 'Very good' },
    ]
  },
  {
    image: '/pexels-cottonbro-6209058.jpg',
    name: 'Michael Johnson',
    nickname: 'Mike',
    email: 'michael.j@eduportal.com',
    id: 'STU003',
    year: '2024',
    class: 'Grade 10-A',
    phone: '+1 (555) 345-6789',
    status: 'active',
    department: 'Science',
    gender: 'Male',
    dateOfBirth: '10/11/2008',
    address: '321 Pine St, Boston, MA 02101',
    presentAddress: '321 Pine St, Boston, MA 02101',
    hobbies: ['Basketball', 'Video Games', 'Coding'],
    bio: "Hey! I'm Michael. I'm really into technology and sports. I want to become a software engineer.",
    certifications: [{ year: '2023', description: 'Coding Bootcamp Certificate' }],
    results: [
      { subject: 'Math', marks: 90, total: 100, grade: 'Very good' },
      { subject: 'English', marks: 75, total: 100, grade: 'Good' },
      { subject: 'Science', marks: 88, total: 100, grade: 'Good' },
      { subject: 'Computer', marks: 96, total: 100, grade: 'Excellent' },
      { subject: 'Physics', marks: 84, total: 100, grade: 'Good' },
    ]
  },
  {
    image: '/image.png',
    name: 'Emily Davis',
    nickname: 'Em',
    email: 'emily.davis@eduportal.com',
    id: 'STU004',
    year: '2024',
    class: 'Grade 9-C',
    phone: '+1 (555) 456-7890',
    status: 'active',
    department: 'Commerce',
    gender: 'Female',
    dateOfBirth: '05/05/2009',
    address: '654 Maple Ave, New York, NY 10001',
    presentAddress: '654 Maple Ave, New York, NY 10001',
    hobbies: ['Reading', 'Writing', 'Debate'],
    bio: "I'm Emily, a 9th grader who loves literature and public speaking. I'm part of the debate club.",
    certifications: [{ year: '2023', description: 'Debate Championship - Runner Up' }],
    results: [
      { subject: 'Math', marks: 80, total: 100, grade: 'Good' },
      { subject: 'English', marks: 96, total: 100, grade: 'Excellent' },
      { subject: 'Economics', marks: 88, total: 100, grade: 'Good' },
      { subject: 'History', marks: 91, total: 100, grade: 'Very good' },
      { subject: 'Geography', marks: 83, total: 100, grade: 'Good' },
    ]
  },
  {
    image: '/pexels-cottonbro-4769493.jpg',
    name: 'David Wilson',
    nickname: 'Dave',
    email: 'david.wilson@eduportal.com',
    id: 'STU005',
    year: '2023',
    class: 'Grade 11-A',
    phone: '+1 (555) 567-8901',
    status: 'inactive',
    department: 'Science',
    gender: 'Male',
    dateOfBirth: '18/09/2007',
    address: '987 Cedar Blvd, Los Angeles, CA 90001',
    presentAddress: '987 Cedar Blvd, Los Angeles, CA 90001',
    hobbies: ['Swimming', 'Photography', 'Traveling'],
    bio: "I'm David, currently on a break. I enjoy photography and capturing moments during my travels.",
    certifications: [{ year: '2022', description: 'Swimming State Championship - Bronze' }],
    results: [
      { subject: 'Math', marks: 72, total: 100, grade: 'Good' },
      { subject: 'English', marks: 78, total: 100, grade: 'Good' },
      { subject: 'Science', marks: 68, total: 100, grade: 'Not good' },
      { subject: 'Physics', marks: 65, total: 100, grade: 'Not good' },
      { subject: 'Chemistry', marks: 70, total: 100, grade: 'Good' },
    ]
  }
];

const StudentManagement = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [addModal, setAddModal] = useState(false);
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(initialStudents[0]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedExam, setSelectedExam] = useState('Annual exam');

  const handleAddStudent = (formData: {
    name: string;
    email: string;
    id: string;
    class: string;
    year: string;
    phone: string;
    image: string;
  }) => {
    const newStudent: Student = {
      ...formData,
      status: 'active'
    };
    setStudents((prev) => [newStudent, ...prev]);
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.class.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteStudent = (studentId: string) => {
    setStudents((prev) => prev.filter((student) => student.id !== studentId));
    if (selectedStudent?.id === studentId) {
      setSelectedStudent(students[0] || null);
    }
  };

  // Calendar helpers
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const days: (number | null)[] = [];

    // Add empty slots for days before the first day of the month
    for (let i = 0; i < (startingDay === 0 ? 6 : startingDay - 1); i++) {
      days.push(null);
    }

    // Add the days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                      'July', 'August', 'September', 'October', 'November', 'December'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const isToday = (day: number | null) => {
    if (!day) return false;
    const today = new Date();
    return day === today.getDate() &&
           currentDate.getMonth() === today.getMonth() &&
           currentDate.getFullYear() === today.getFullYear();
  };

  const getGradeColor = (grade: string) => {
    switch (grade.toLowerCase()) {
      case 'excellent': return 'text-[#9a9df7]';
      case 'very good': return 'text-green-600';
      case 'good': return 'text-gray-600';
      case 'not good': return 'text-orange-500';
      case 'fail': return 'text-red-500';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Student Management</h1>
          <p className="text-gray-600 text-sm md:text-base">Monitor and manage students</p>
        </div>
        <div className="p-[3px] rounded-xl bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] cursor-pointer self-start" onClick={() => setAddModal(true)}>
          <div className="bg-white rounded-xl whitespace-nowrap flex gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors">
            <Plus className="w-5 h-5" />
            Add Student
          </div>
        </div>
      </div>

      {addModal && (
        <StudentAdd
          onClose={() => setAddModal(false)}
          onSubmit={handleAddStudent}
        />
      )}

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Panel - Student List */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent text-gray-800"
              />
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200 text-xs font-medium text-gray-500">
            <div className="col-span-1">Profile</div>
            <div className="col-span-5">Name</div>
            <div className="col-span-4">Student ID</div>
            <div className="col-span-2">Year</div>
          </div>

          {/* Student List */}
          <div className="max-h-[600px] overflow-y-auto">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                onClick={() => setSelectedStudent(student)}
                className={`grid grid-cols-12 gap-2 px-4 py-3 cursor-pointer transition-colors items-center ${
                  selectedStudent?.id === student.id
                    ? 'bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="col-span-1">
                  {student.image ? (
                    <Image
                      src={student.image}
                      alt={student.name}
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      selectedStudent?.id === student.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] text-white'
                    }`}>
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                </div>
                <div className="col-span-5">
                  <p className={`text-sm font-medium truncate ${selectedStudent?.id === student.id ? 'text-white' : 'text-gray-900'}`}>
                    {student.name}
                  </p>
                  <p className={`text-xs truncate ${selectedStudent?.id === student.id ? 'text-white/70' : 'text-gray-500'}`}>
                    {student.class}
                  </p>
                </div>
                <div className={`col-span-4 text-xs truncate ${selectedStudent?.id === student.id ? 'text-white/90' : 'text-gray-600'}`}>
                  {student.id}
                </div>
                <div className={`col-span-2 text-xs ${selectedStudent?.id === student.id ? 'text-white/90' : 'text-gray-600'}`}>
                  {student.year}
                </div>
              </div>
            ))}

            {filteredStudents.length === 0 && (
              <div className="p-8 text-center">
                <Search className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 text-sm">No students found</p>
              </div>
            )}
          </div>
        </div>

        {/* Middle Panel - Student Profile */}
        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {selectedStudent ? (
            <div className="h-full overflow-y-auto">
              {/* Profile Header */}
              <div className="flex flex-col items-center py-6 border-b border-gray-200">
                {selectedStudent.image ? (
                  <Image
                    src={selectedStudent.image}
                    alt={selectedStudent.name}
                    width={100}
                    height={100}
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] flex items-center justify-center text-white font-bold text-2xl border-4 border-gray-100 shadow-md">
                    {selectedStudent.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 mt-4">
                  {selectedStudent.name} {selectedStudent.nickname && <span className="text-gray-500 font-normal">({selectedStudent.nickname})</span>}
                </h2>
                <p className="text-gray-500 text-sm">Stu ID : {selectedStudent.id}</p>
              </div>

              {/* Basic Details */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Basic Details</h3>
                <div className="space-y-3">
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Department</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedStudent.department || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Class</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedStudent.class}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Gender</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedStudent.gender || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Mobile</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-[#9a9df7] text-sm">{selectedStudent.phone}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Email</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-[#9a9df7] text-sm">{selectedStudent.email}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Date of birth</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedStudent.dateOfBirth || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Address</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm flex-1">{selectedStudent.address || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Present add.</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm flex-1">{selectedStudent.presentAddress || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Hobbies</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedStudent.hobbies?.join(', ') || 'N/A'}</span>
                  </div>
                </div>

                {/* About the Student */}
                {selectedStudent.bio && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">About the Student</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{selectedStudent.bio}</p>
                  </div>
                )}

                {/* Certification */}
                {selectedStudent.certifications && selectedStudent.certifications.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Certification</h3>
                    {selectedStudent.certifications.map((cert, index) => (
                      <div key={index} className="mb-2">
                        <p className="text-gray-500 text-sm">{cert.year}</p>
                        <p className="text-gray-700 text-sm">{cert.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white rounded-lg text-sm font-medium hover:from-[#8386f5] hover:to-[#b3b6f9] transition-all"
                  >
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    type="button"
                    title="Delete student"
                    onClick={() => handleDeleteStudent(selectedStudent.id)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-red-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full p-8">
              <div className="text-center">
                <User className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Select a student to view details</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Calendar & Results */}
        <div className="lg:col-span-4 space-y-6">
          {/* Calendar */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                title="Previous month"
                type="button"
              >
                <ChevronLeft className="w-5 h-5 text-[#9a9df7]" />
              </button>
              <h3 className="text-gray-900 font-semibold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              <button
                onClick={() => navigateMonth('next')}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                title="Next month"
                type="button"
              >
                <ChevronRight className="w-5 h-5 text-[#9a9df7]" />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentDate).map((day, index) => (
                <div
                  key={index}
                  className={`text-center py-2 text-sm rounded-lg cursor-pointer transition-colors ${
                    day === null
                      ? ''
                      : isToday(day)
                        ? 'bg-[#9a9df7] text-white font-medium'
                        : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Activity Notes */}
          {selectedStudent && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="space-y-4">
                <div>
                  <h4 className="text-gray-900 font-semibold text-sm mb-1">Wednesday</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    : On Wednesday {selectedStudent.name.split(' ')[0]} comes to school and reading carefully. Activity is so good.
                  </p>
                </div>
                <div>
                  <h4 className="text-gray-900 font-semibold text-sm mb-1">Home work</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    : {selectedStudent.name.split(' ')[0]} completed the home work. {selectedStudent.gender === 'Female' ? 'She' : 'He'} is one of the most active students of the class.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Result Sheet */}
          {selectedStudent && selectedStudent.results && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 font-bold text-lg">Result Sheet</h3>
                <select
                  title="Select exam type"
                  value={selectedExam}
                  onChange={(e) => setSelectedExam(e.target.value)}
                  className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 text-gray-700 focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
                >
                  <option>Annual exam</option>
                  <option>Mid-term</option>
                  <option>Quarterly</option>
                </select>
              </div>

              {/* Results Table */}
              <div className="overflow-hidden">
                <div className="grid grid-cols-3 gap-4 pb-2 border-b border-gray-200 text-xs font-medium text-gray-500">
                  <div>Subject</div>
                  <div>Mark obtained</div>
                  <div>Grade remark</div>
                </div>
                <div className="divide-y divide-gray-100">
                  {selectedStudent.results.map((result, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 py-3 text-sm">
                      <div className="text-gray-700">{result.subject}</div>
                      <div className="text-gray-900 font-medium">
                        {result.marks}<span className="text-gray-400">/{result.total}</span>
                      </div>
                      <div className={`font-medium ${getGradeColor(result.grade)}`}>
                        {result.grade}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentManagement
