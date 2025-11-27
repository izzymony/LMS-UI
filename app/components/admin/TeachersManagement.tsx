'use client'
import React, {useState} from 'react'
import { Search, Plus,  Edit, Trash2, ChevronLeft, ChevronRight, Clock, BookOpen, User, Award } from 'lucide-react';
import Image from 'next/image';

interface Schedule{
  classes:string[];
  timeTable:string;
}

interface Performance{
  remarks:string;
  attendance:string;
}

interface Teacher{
  image:string;
  id:string;
  name:string;
  nickname?:string;
  email:string;
  Phone:string;
  gender?:string;
  dateOfBirth?:string;
  yearEmployed:string;
  certifications?:{year:string; description:string}[];
  hobbies?: string;
  bio?:string;
  department?:string;
  subjects?:string[];
  shedule?:Schedule[];
  performances?:Performance[];
}

const initialTeachers: Teacher[] = [
  {
    image: '/teachers/teacher1.jpg',
    id:"WA49",
    name: 'Sarah Johnson',
    nickname: 'Ms. Sarah',
    email: 'sarah.johnson@eduportal.com',
    Phone: '+1 (555) 111-2222',
    gender: 'Female',
    dateOfBirth: '12/05/1985',
    yearEmployed: '2018',
    certifications: [
      { year: '2015', description: 'Masters in Education - Harvard University' },
      { year: '2018', description: 'Teaching Excellence Award' }
    ],
    hobbies: 'Reading, Yoga, Traveling',
    bio: "I'm Sarah, a passionate educator with over 10 years of experience. I believe in making learning fun and engaging for all students.",
    department: 'Science',
    subjects: ['Physics', 'Chemistry'],
    shedule: [
      { classes: ['Grade 10-A', 'Grade 11-B'], timeTable: '8:00 AM - 12:00 PM' },
      { classes: ['Grade 9-C'], timeTable: '1:00 PM - 3:00 PM' }
    ],
    performances: [
      { remarks: 'Excellent classroom management and student engagement.', attendance: '98%' }
    ]
  },
  {
    image: '/teachers/teacher2.jpg',
    id:"WA60",
    name: 'Michael Brown',
    nickname: 'Mr. Mike',
    email: 'michael.brown@eduportal.com',
    Phone: '+1 (555) 222-3333',
    gender: 'Male',
    dateOfBirth: '23/08/1980',
    yearEmployed: '2015',
    certifications: [
      { year: '2010', description: 'PhD in Mathematics - MIT' },
      { year: '2020', description: 'Best Teacher Award - State Level' }
    ],
    hobbies: 'Chess, Coding, Music',
    bio: "Mathematics enthusiast dedicated to helping students overcome their fear of numbers. I make complex concepts simple and enjoyable.",
    department: 'Mathematics',
    subjects: ['Algebra', 'Calculus', 'Statistics'],
    shedule: [
      { classes: ['Grade 11-A', 'Grade 12-B'], timeTable: '9:00 AM - 1:00 PM' },
      { classes: ['Grade 10-A'], timeTable: '2:00 PM - 4:00 PM' }
    ],
    performances: [
      { remarks: 'Students consistently score high in board exams.', attendance: '95%' }
    ]
  },
  {
    image: '/teachers/teacher3.jpg',
    id:"WA50",
    name: 'Emily Chen',
    nickname: 'Ms. Em',
    email: 'emily.chen@eduportal.com',
    Phone: '+1 (555) 333-4444',
    gender: 'Female',
    dateOfBirth: '07/11/1990',
    yearEmployed: '2020',
    certifications: [
      { year: '2018', description: 'BA in English Literature - Yale University' },
      { year: '2019', description: 'TESOL Certification' }
    ],
    hobbies: 'Writing, Poetry, Theater',
    bio: "Language lover and aspiring author. I encourage students to express themselves through creative writing and public speaking.",
    department: 'Languages',
    subjects: ['English', 'Literature', 'Creative Writing'],
    shedule: [
      { classes: ['Grade 9-A', 'Grade 9-B', 'Grade 10-C'], timeTable: '8:30 AM - 12:30 PM' }
    ],
    performances: [
      { remarks: 'Great at fostering creativity and critical thinking.', attendance: '97%' }
    ]
  },
  {
    image: '/teachers/teacher4.jpg',
    id:"WA20",
    name: 'David Williams',
    nickname: 'Coach Dave',
    email: 'david.williams@eduportal.com',
    Phone: '+1 (555) 444-5555',
    gender: 'Male',
    dateOfBirth: '30/03/1978',
    yearEmployed: '2012',
    certifications: [
      { year: '2005', description: 'BSc in Physical Education' },
      { year: '2015', description: 'National Coaching License' }
    ],
    hobbies: 'Basketball, Swimming, Hiking',
    bio: "Former professional athlete turned educator. I believe physical fitness is essential for academic success.",
    department: 'Physical Education',
    subjects: ['Physical Education', 'Health Science'],
    shedule: [
      { classes: ['Grade 9-A', 'Grade 10-A', 'Grade 11-A'], timeTable: '7:00 AM - 11:00 AM' },
      { classes: ['Grade 12-A'], timeTable: '3:00 PM - 5:00 PM' }
    ],
    performances: [
      { remarks: 'School sports teams have won multiple championships.', attendance: '99%' }
    ]
  },
  {
    image: '/teachers/teacher5.jpg',
    id:"WA45",
    name: 'Jessica Martinez',
    nickname: 'Ms. Jess',
    email: 'jessica.martinez@eduportal.com',
    Phone: '+1 (555) 555-6666',
    gender: 'Female',
    dateOfBirth: '14/09/1988',
    yearEmployed: '2019',
    certifications: [
      { year: '2014', description: 'MA in History - Columbia University' },
      { year: '2021', description: 'Digital Teaching Certification' }
    ],
    hobbies: 'Museums, Documentaries, Gardening',
    bio: "History buff who brings the past to life. I use storytelling and interactive methods to make history relevant and exciting.",
    department: 'Social Studies',
    subjects: ['History', 'Geography', 'Civics'],
    shedule: [
      { classes: ['Grade 10-B', 'Grade 11-C'], timeTable: '10:00 AM - 2:00 PM' }
    ],
    performances: [
      { remarks: 'Innovative teaching methods appreciated by students.', attendance: '94%' }
    ]
  }
];

const TeachersManagement = () => {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setAddModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(initialTeachers[0]);
  const [currentDate, setCurrentDate] = useState(new Date());

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeleteTeacher = (teacherId: string) => {
    setTeachers((prev) => prev.filter((teacher) => teacher.id !== teacherId));
    if (selectedTeacher?.id === teacherId) {
      setSelectedTeacher(teachers[0] || null);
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

  return (
    <div className='space-y-6'>
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Teacher Management</h1>
          <p className="text-gray-600 text-sm md:text-base">Monitor and manage teachers</p>
        </div>
        <div className="p-[3px] rounded-xl bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] cursor-pointer self-start" onClick={() => setAddModal(true)}>
          <div className="bg-white rounded-xl whitespace-nowrap flex gap-2 px-4 py-2 text-gray-600 hover:bg-gray-50 transition-colors">
            <Plus className="w-5 h-5" />
            Add Teacher
          </div>
        </div>
      </div>

      {/* 3-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Panel - Teacher List */}
        <div className="lg:col-span-3 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search teachers..."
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
            <div className="col-span-4">Teacher ID</div>
            <div className="col-span-2">Year</div>
          </div>

          {/* Teacher List */}
          <div className='max-h-[600px] overflow-y-auto'>
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                onClick={() => setSelectedTeacher(teacher)}
                className={`grid grid-cols-12 gap-2 px-4 py-3 cursor-pointer transition-colors items-center ${
                  selectedTeacher?.id === teacher.id
                    ? 'bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className='col-span-1'>
                  {teacher.image ? (
                    <Image
                      src={teacher.image}
                      alt={teacher.name}
                      width={32}
                      height={32}
                      className='w-8 h-8 rounded-full object-cover'
                    />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                      selectedTeacher?.id === teacher.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] text-white'
                    }`}>
                      {teacher.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                </div>
                <div className='col-span-5'>
                  <p className={`text-sm font-medium truncate ${selectedTeacher?.id === teacher.id ? "text-white" : "text-gray-900"}`}>
                    {teacher.name}
                  </p>
                  <p className={`text-xs truncate ${selectedTeacher?.id === teacher.id ? "text-white/70" : "text-gray-500"}`}>
                    {teacher.department}
                  </p>
                </div>
                <div className={`col-span-4 text-xs truncate ${selectedTeacher?.id === teacher.id ? "text-white/90" : "text-gray-600"}`}>
                  {teacher.id}
                </div>
                <div className={`col-span-2 text-xs ${selectedTeacher?.id === teacher.id ? "text-white/90" : "text-gray-600"}`}>
                  {teacher.yearEmployed}
                </div>
              </div>
            ))}

            {filteredTeachers.length === 0 && (
              <div className="p-8 text-center">
                <Search className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 text-sm">No teachers found</p>
              </div>
            )}
          </div>
        </div>

        {/* Middle Panel - Teacher Profile */}
        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          {selectedTeacher ? (
            <div className="h-full overflow-y-auto">
              {/* Profile Header */}
              <div className="flex flex-col items-center py-6 border-b border-gray-200">
                {selectedTeacher.image ? (
                  <Image
                    src={selectedTeacher.image}
                    alt={selectedTeacher.name}
                    width={100}
                    height={100}
                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-100 shadow-md"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] flex items-center justify-center text-white font-bold text-2xl border-4 border-gray-100 shadow-md">
                    {selectedTeacher.name.split(' ').map(n => n[0]).join('')}
                  </div>
                )}
                <h2 className="text-xl font-bold text-gray-900 mt-4">
                  {selectedTeacher.name} {selectedTeacher.nickname && <span className="text-gray-500 font-normal">({selectedTeacher.nickname})</span>}
                </h2>
                <p className="text-gray-500 text-sm">Teacher ID : {selectedTeacher.id}</p>
              </div>

              {/* Basic Details */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Basic Details</h3>
                <div className="space-y-3">
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Department</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.department || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Subjects</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.subjects?.join(', ') || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Gender</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.gender || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Mobile</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-[#9a9df7] text-sm">{selectedTeacher.Phone}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Email</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-[#9a9df7] text-sm">{selectedTeacher.email}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Date of birth</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.dateOfBirth || 'N/A'}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Year Employed</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.yearEmployed}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-500 text-sm w-32">Hobbies</span>
                    <span className="text-gray-400 mr-2">:</span>
                    <span className="text-gray-700 text-sm">{selectedTeacher.hobbies || 'N/A'}</span>
                  </div>
                </div>

                {/* About the Teacher */}
                {selectedTeacher.bio && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">About the Teacher</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{selectedTeacher.bio}</p>
                  </div>
                )}

                {/* Certifications */}
                {selectedTeacher.certifications && selectedTeacher.certifications.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3">Certifications</h3>
                    {selectedTeacher.certifications.map((cert, index) => (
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
                    title="Delete teacher"
                    onClick={() => handleDeleteTeacher(selectedTeacher.id)}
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
                <p className="text-gray-500">Select a teacher to view details</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Calendar, Schedule & Performance */}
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

          {/* Today's Schedule */}
          {selectedTeacher && selectedTeacher.shedule && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Today&apos;s Schedule</h3>
              </div>
              <div className="space-y-3">
                {selectedTeacher.shedule.map((schedule, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-[#9a9df7] text-sm font-medium">{schedule.timeTable}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {schedule.classes.map((cls, idx) => (
                        <span key={idx} className="px-2 py-1 bg-white border border-gray-200 rounded-md text-xs text-gray-700">
                          {cls}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subjects */}
          {selectedTeacher && selectedTeacher.subjects && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Subjects</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedTeacher.subjects.map((subject, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-gradient-to-r from-[#9a9df7]/10 to-[#c4c6fb]/10 border border-[#9a9df7]/20 rounded-full text-sm text-[#9a9df7] font-medium"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Performance */}
          {selectedTeacher && selectedTeacher.performances && selectedTeacher.performances.length > 0 && (
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-[#9a9df7]" />
                <h3 className="text-gray-900 font-bold text-lg">Performance</h3>
              </div>
              {selectedTeacher.performances.map((perf, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-gray-600 text-sm">Attendance</span>
                    <span className="text-green-600 font-bold text-lg">{perf.attendance}</span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-gray-500 text-xs mb-1">Remarks</p>
                    <p className="text-gray-700 text-sm">{perf.remarks}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TeachersManagement
