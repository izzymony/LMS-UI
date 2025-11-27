'use client'
import React, { useState } from 'react'
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight, Clock, BookOpen,  Users, Calendar, FileText, Download, PlayCircle } from 'lucide-react'
import Image from 'next/image'

interface Lesson {
  title: string;
  duration: string;
  type: 'video' | 'document' | 'quiz';
}

interface Module {
  title: string;
  lessons: Lesson[];
}

interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  instructor: string;
  instructorImage: string;
  department: string;
  duration: string;
  totalLessons: number;
  enrolledStudents: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'active' | 'draft' | 'archived';
  rating: number;
  price: string;
  startDate: string;
  schedule: { day: string; time: string }[];
  modules: Module[];
  materials: { title: string; type: string; size: string }[];
}

const initialCourses: Course[] = [
  {
    id: 'CRS001',
    title: 'Advanced Mathematics',
    description: 'Comprehensive course covering calculus, linear algebra, and differential equations. Perfect for students preparing for advanced studies in engineering and sciences.',
    image: '/courses/math.jpg',
    instructor: 'Michael Brown',
    instructorImage: '/teachers/teacher2.jpg',
    department: 'Mathematics',
    duration: '12 weeks',
    totalLessons: 48,
    enrolledStudents: 156,
    level: 'Advanced',
    status: 'active',
    rating: 4.8,
    price: 'Free',
    startDate: '2024-01-15',
    schedule: [
      { day: 'Monday', time: '9:00 AM - 11:00 AM' },
      { day: 'Wednesday', time: '9:00 AM - 11:00 AM' },
      { day: 'Friday', time: '10:00 AM - 12:00 PM' }
    ],
    modules: [
      {
        title: 'Introduction to Calculus',
        lessons: [
          { title: 'Limits and Continuity', duration: '45 min', type: 'video' },
          { title: 'Derivatives Basics', duration: '50 min', type: 'video' },
          { title: 'Practice Problems', duration: '30 min', type: 'document' }
        ]
      },
      {
        title: 'Linear Algebra Fundamentals',
        lessons: [
          { title: 'Vectors and Matrices', duration: '55 min', type: 'video' },
          { title: 'Matrix Operations', duration: '40 min', type: 'video' },
          { title: 'Quiz: Linear Algebra', duration: '20 min', type: 'quiz' }
        ]
      }
    ],
    materials: [
      { title: 'Course Syllabus', type: 'PDF', size: '2.4 MB' },
      { title: 'Formula Sheet', type: 'PDF', size: '1.1 MB' },
      { title: 'Practice Workbook', type: 'PDF', size: '5.8 MB' }
    ]
  },
  {
    id: 'CRS002',
    title: 'English Literature',
    description: 'Explore classic and contemporary literature through critical analysis and creative writing. Develop strong analytical and communication skills.',
    image: '/courses/english.jpg',
    instructor: 'Emily Chen',
    instructorImage: '/teachers/teacher3.jpg',
    department: 'Languages',
    duration: '10 weeks',
    totalLessons: 40,
    enrolledStudents: 124,
    level: 'Intermediate',
    status: 'active',
    rating: 4.6,
    price: 'Free',
    startDate: '2024-01-20',
    schedule: [
      { day: 'Tuesday', time: '10:00 AM - 12:00 PM' },
      { day: 'Thursday', time: '10:00 AM - 12:00 PM' }
    ],
    modules: [
      {
        title: 'Classical Literature',
        lessons: [
          { title: 'Shakespeare Introduction', duration: '60 min', type: 'video' },
          { title: 'Hamlet Analysis', duration: '45 min', type: 'video' },
          { title: 'Essay Writing Guide', duration: '30 min', type: 'document' }
        ]
      },
      {
        title: 'Modern Literature',
        lessons: [
          { title: '20th Century Authors', duration: '50 min', type: 'video' },
          { title: 'Literary Criticism', duration: '40 min', type: 'video' }
        ]
      }
    ],
    materials: [
      { title: 'Reading List', type: 'PDF', size: '850 KB' },
      { title: 'Essay Templates', type: 'DOCX', size: '1.2 MB' }
    ]
  },
  {
    id: 'CRS003',
    title: 'Physics Fundamentals',
    description: 'Master the fundamental concepts of physics including mechanics, thermodynamics, and electromagnetism with hands-on experiments.',
    image: '/courses/physics.jpg',
    instructor: 'Sarah Johnson',
    instructorImage: '/teachers/teacher1.jpg',
    department: 'Science',
    duration: '14 weeks',
    totalLessons: 56,
    enrolledStudents: 189,
    level: 'Beginner',
    status: 'active',
    rating: 4.9,
    price: 'Free',
    startDate: '2024-02-01',
    schedule: [
      { day: 'Monday', time: '2:00 PM - 4:00 PM' },
      { day: 'Wednesday', time: '2:00 PM - 4:00 PM' },
      { day: 'Friday', time: '2:00 PM - 3:00 PM' }
    ],
    modules: [
      {
        title: 'Mechanics',
        lessons: [
          { title: 'Motion and Forces', duration: '55 min', type: 'video' },
          { title: 'Newton Laws', duration: '60 min', type: 'video' },
          { title: 'Lab: Force Measurement', duration: '45 min', type: 'document' }
        ]
      },
      {
        title: 'Thermodynamics',
        lessons: [
          { title: 'Heat and Temperature', duration: '50 min', type: 'video' },
          { title: 'Laws of Thermodynamics', duration: '55 min', type: 'video' }
        ]
      }
    ],
    materials: [
      { title: 'Physics Handbook', type: 'PDF', size: '8.5 MB' },
      { title: 'Lab Manual', type: 'PDF', size: '4.2 MB' },
      { title: 'Problem Sets', type: 'PDF', size: '2.1 MB' }
    ]
  },
  {
    id: 'CRS004',
    title: 'World History',
    description: 'Journey through major historical events and civilizations. Understand the past to better comprehend the present world.',
    image: '/courses/history.jpg',
    instructor: 'Jessica Martinez',
    instructorImage: '/teachers/teacher5.jpg',
    department: 'Social Studies',
    duration: '12 weeks',
    totalLessons: 36,
    enrolledStudents: 98,
    level: 'Intermediate',
    status: 'active',
    rating: 4.5,
    price: 'Free',
    startDate: '2024-01-25',
    schedule: [
      { day: 'Tuesday', time: '1:00 PM - 3:00 PM' },
      { day: 'Thursday', time: '1:00 PM - 3:00 PM' }
    ],
    modules: [
      {
        title: 'Ancient Civilizations',
        lessons: [
          { title: 'Mesopotamia and Egypt', duration: '50 min', type: 'video' },
          { title: 'Greek and Roman Empire', duration: '55 min', type: 'video' }
        ]
      },
      {
        title: 'Modern History',
        lessons: [
          { title: 'Industrial Revolution', duration: '45 min', type: 'video' },
          { title: 'World Wars Overview', duration: '60 min', type: 'video' }
        ]
      }
    ],
    materials: [
      { title: 'Timeline Charts', type: 'PDF', size: '3.5 MB' },
      { title: 'Map Collection', type: 'PDF', size: '6.8 MB' }
    ]
  },
  {
    id: 'CRS005',
    title: 'Physical Education & Health',
    description: 'Comprehensive program focusing on physical fitness, sports techniques, and health education for overall well-being.',
    image: '/courses/pe.jpg',
    instructor: 'David Williams',
    instructorImage: '/teachers/teacher4.jpg',
    department: 'Physical Education',
    duration: '16 weeks',
    totalLessons: 32,
    enrolledStudents: 210,
    level: 'Beginner',
    status: 'active',
    rating: 4.7,
    price: 'Free',
    startDate: '2024-01-10',
    schedule: [
      { day: 'Monday', time: '7:00 AM - 9:00 AM' },
      { day: 'Wednesday', time: '7:00 AM - 9:00 AM' },
      { day: 'Friday', time: '7:00 AM - 9:00 AM' }
    ],
    modules: [
      {
        title: 'Fitness Fundamentals',
        lessons: [
          { title: 'Warm-up Techniques', duration: '30 min', type: 'video' },
          { title: 'Cardio Exercises', duration: '45 min', type: 'video' },
          { title: 'Strength Training Basics', duration: '40 min', type: 'video' }
        ]
      },
      {
        title: 'Sports Skills',
        lessons: [
          { title: 'Basketball Fundamentals', duration: '50 min', type: 'video' },
          { title: 'Swimming Techniques', duration: '45 min', type: 'video' }
        ]
      }
    ],
    materials: [
      { title: 'Fitness Guide', type: 'PDF', size: '4.2 MB' },
      { title: 'Nutrition Handbook', type: 'PDF', size: '2.8 MB' }
    ]
  }
];

const Courses = () => {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(initialCourses[0]);
  const [, setAddModal] = useState(false);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [expandedModule, setExpandedModule] = useState<number | null>(0);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteCourse = (courseId: string) => {
    setCourses((prev) => prev.filter((course) => course.id !== courseId));
    if (selectedCourse?.id === courseId) {
      setSelectedCourse(courses[0] || null);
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

    for (let i = 0; i < (startingDay === 0 ? 6 : startingDay - 1); i++) {
      days.push(null);
    }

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

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'draft': return 'bg-yellow-100 text-yellow-700';
      case 'archived': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircle className="w-4 h-4 text-[#9a9df7]" />;
      case 'document': return <FileText className="w-4 h-4 text-blue-500" />;
      case 'quiz': return <FileText className="w-4 h-4 text-orange-500" />;
      default: return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Course Management</h1>
          <p className="text-gray-600 text-sm md:text-base">Create and manage courses</p>
        </div>
        <div className="p-[3px] rounded-xl bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] cursor-pointer self-start" onClick={() => setAddModal(true)}>
          <div className="bg-white rounded-xl whitespace-nowrap flex gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors">
            <Plus className="w-5 h-5" />
            Add Course
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e8e9fd] to-[#f0f1fe] flex items-center justify-center mb-3">
            <BookOpen className="w-5 h-5 text-[#9a9df7]" />
          </div>
          <p className="text-gray-900 font-bold text-2xl">{courses.length}</p>
          <p className="text-gray-600 text-sm">Total Courses</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center mb-3">
            <BookOpen className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-900 font-bold text-2xl">{courses.filter(c => c.status === 'active').length}</p>
          <p className="text-gray-600 text-sm">Active Courses</p>
        </div> 

        <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center mb-3">
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-gray-900 font-bold text-2xl">{courses.reduce((sum, c) => sum + c.enrolledStudents, 0)}</p>
          <p className="text-gray-600 text-sm">Total Enrollments</p>
        </div>

        <div className="bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] text-white p-5 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-sm text-white/90">Average Rating</p>
          <p className="text-white font-bold text-2xl mt-2">
            {(courses.reduce((sum, c) => sum + c.rating, 0) / courses.length).toFixed(1)}
          </p>
          <p className="text-white/90 text-sm">Out of 5.0</p>
        </div>
      </div>

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Panel - Course List */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent text-gray-800"
              />
            </div>
          </div>

          {/* Course List */}
          <div className="max-h-[600px] overflow-y-auto">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className={`p-4 cursor-pointer transition-colors border-b border-gray-100 ${
                  selectedCourse?.id === course.id
                    ? 'bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb]'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    selectedCourse?.id === course.id
                      ? 'bg-white/20'
                      : 'bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb]'
                  }`}>
                    <BookOpen className={`w-6 h-6 ${selectedCourse?.id === course.id ? 'text-white' : 'text-white'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${selectedCourse?.id === course.id ? 'text-white' : 'text-gray-900'}`}>
                      {course.title}
                    </p>
                    <p className={`text-xs truncate ${selectedCourse?.id === course.id ? 'text-white/70' : 'text-gray-500'}`}>
                      {course.instructor}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs ${selectedCourse?.id === course.id ? 'text-white/80' : 'text-gray-500'}`}>
                        {course.totalLessons} lessons
                      </span>
                      <span className={`text-xs ${selectedCourse?.id === course.id ? 'text-white/80' : 'text-gray-500'}`}>
                        • {course.enrolledStudents} students
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredCourses.length === 0 && (
              <div className="p-8 text-center">
                <Search className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 text-sm">No courses found</p>
              </div>
            )}
          </div>
        </div>

        {/* Middle Panel - Course Details */}
        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {selectedCourse ? (
            <div className="h-full overflow-y-auto">
              {/* Course Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getLevelColor(selectedCourse.level)}`}>
                        {selectedCourse.level}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedCourse.status)}`}>
                        {selectedCourse.status.charAt(0).toUpperCase() + selectedCourse.status.slice(1)}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedCourse.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">Course ID: {selectedCourse.id}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                    <span className="text-yellow-500">★</span>
                    <span className="text-gray-700 font-semibold text-sm">{selectedCourse.rating}</span>
                  </div>
                </div>

                {/* Instructor */}
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  {selectedCourse.instructorImage ? (
                    <Image
                      src={selectedCourse.instructorImage}
                      alt={selectedCourse.instructor}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] flex items-center justify-center text-white font-bold text-sm">
                      {selectedCourse.instructor.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                  <div>
                    <p className="text-gray-900 text-sm font-medium">{selectedCourse.instructor}</p>
                    <p className="text-gray-500 text-xs">{selectedCourse.department}</p>
                  </div>
                </div>
              </div>

              {/* Course Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">About this Course</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{selectedCourse.description}</p>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4 text-[#9a9df7]" />
                      <span className="text-gray-500 text-xs">Duration</span>
                    </div>
                    <p className="text-gray-900 font-semibold text-sm">{selectedCourse.duration}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <BookOpen className="w-4 h-4 text-[#9a9df7]" />
                      <span className="text-gray-500 text-xs">Lessons</span>
                    </div>
                    <p className="text-gray-900 font-semibold text-sm">{selectedCourse.totalLessons} lessons</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-[#9a9df7]" />
                      <span className="text-gray-500 text-xs">Enrolled</span>
                    </div>
                    <p className="text-gray-900 font-semibold text-sm">{selectedCourse.enrolledStudents} students</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-[#9a9df7]" />
                      <span className="text-gray-500 text-xs">Start Date</span>
                    </div>
                    <p className="text-gray-900 font-semibold text-sm">{selectedCourse.startDate}</p>
                  </div>
                </div>

                {/* Course Modules */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">Course Content</h3>
                <div className="space-y-3 mb-6">
                  {selectedCourse.modules.map((module, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setExpandedModule(expandedModule === index ? null : index)}
                        className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-gray-900 font-medium text-sm">{module.title}</span>
                        <span className="text-gray-500 text-xs">{module.lessons.length} lessons</span>
                      </button>
                      {expandedModule === index && (
                        <div className="p-3 space-y-2">
                          {module.lessons.map((lesson, lessonIndex) => (
                            <div key={lessonIndex} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg">
                              <div className="flex items-center gap-2">
                                {getLessonIcon(lesson.type)}
                                <span className="text-gray-700 text-sm">{lesson.title}</span>
                              </div>
                              <span className="text-gray-500 text-xs">{lesson.duration}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white rounded-lg text-sm font-medium hover:from-[#8386f5] hover:to-[#b3b6f9] transition-all"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Course
                  </button>
                  <button
                    type="button"
                    title="Delete course"
                    onClick={() => handleDeleteCourse(selectedCourse.id)}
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
                <BookOpen className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Select a course to view details</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Schedule, Materials */}
        <div className="lg:col-span-4 space-y-6">
          {/* Calendar */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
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

            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
                <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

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

          {/* Class Schedule */}
          {selectedCourse && selectedCourse.schedule && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Class Schedule</h3>
              </div>
              <div className="space-y-3">
                {selectedCourse.schedule.map((schedule, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#9a9df7]/20 to-[#c4c6fb]/20 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-[#9a9df7]" />
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium text-sm">{schedule.day}</p>
                        <p className="text-gray-500 text-xs">{schedule.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Course Materials */}
          {selectedCourse && selectedCourse.materials && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Course Materials</h3>
              </div>
              <div className="space-y-2">
                {selectedCourse.materials.map((material, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-red-500" />
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium text-sm">{material.title}</p>
                        <p className="text-gray-500 text-xs">{material.type} • {material.size}</p>
                      </div>
                    </div>
                    <button type="button" title="Download" className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Download className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Stats */}
          {selectedCourse && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Enrollment Stats</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">Total Enrolled</span>
                  <span className="text-gray-900 font-semibold">{selectedCourse.enrolledStudents}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] h-2 rounded-full"
                    style={{ width: `${Math.min((selectedCourse.enrolledStudents / 250) * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="text-gray-500 text-xs">Capacity: 250 students</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Courses
