// components/StudentsOverviewUpdated.tsx
import React, { useState } from 'react';
import {
  BookOpen,
 
  Calendar,
  CheckCircle,
  Monitor,
  Database,
  FileText,
  Map,
  ChevronRight,
  
} from 'lucide-react';

type CourseItem = {
  title: string;
  professor: string;
  status: string;
  statusColor: string;
};

type ScheduleItem = {
  title: string;
  subtitle: string;
  week: string;
  time: string;
  progress: number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
};

type FileItem = {
  title: string;
  subtitle: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  users: string[];
};

type ActivityItem = {
  title: string;
  time: string;
  type: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
};

type AssignmentItem = {
  title: string;
  course: string;
  dueDate: string;
  status: string;
  urgent: boolean;
};

export function StudentsOverview() {
  const [activeTab, setActiveTab] = useState<'courses' | 'timeline'>('courses');

  const todaySchedule: ScheduleItem[] = [
    {
      title: 'Algorithms 101',
      subtitle: 'Prof. Hermione Granger',
      week: 'Week 4 of 16',
      time: 'Today at 9:00 AM',
      progress: 51,
      icon: BookOpen,
      color: 'bg-blue-500',
    },
    {
      title: 'Introduction to Database',
      subtitle: 'Prof. Severus Snape',
      week: 'Week 6 of 16',
      time: 'Today at 10:00 AM',
      progress: 38,
      icon: Database,
      color: 'bg-pink-500',
    },
    {
      title: 'Complete',
      subtitle: 'Prof. Albus Dumbledore',
      week: 'Week 8 of 8',
      time: 'Today at 2:00 PM',
      progress: 100,
      icon: Monitor,
      color: 'bg-blue-500',
    },
  ];

  const recentFiles: FileItem[] = [
    {
      title: 'Flowchart Template',
      subtitle: 'Opened 5 days ago',
      color: 'bg-purple-500',
      icon: FileText,
      users: ['/api/placeholder/32/32', '/api/placeholder/32/32'],
    },
    {
      title: 'Mind Mapping HCI Learning',
      subtitle: 'Opened 4 days ago',
      color: 'bg-orange-500',
      icon: Map,
      users: ['/api/placeholder/32/32'],
    },
  ];

  const courses: CourseItem[] = [
    {
      title: 'Algorithms 101',
      professor: 'Prof. Hermione Granger',
      status: 'Sunday',
      statusColor: 'bg-yellow-100 text-yellow-700',
    },
    {
      title: 'Basic Mathematics',
      professor: 'Prof. Severus Snape',
      status: 'Monday',
      statusColor: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Introduction to Database',
      professor: 'Prof. Severus Snape',
      status: 'Sunday',
      statusColor: 'bg-yellow-100 text-yellow-700',
    },
    {
      title: 'Human Computer Interaction',
      professor: 'Prof. Filius Flitwick',
      status: 'Wednesday',
      statusColor: 'bg-green-100 text-green-700',
    },
    {
      title: 'Introduction to Management',
      professor: 'Prof. Severus Snape',
      status: 'Monday',
      statusColor: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Computers and Society',
      professor: 'Prof. Severus Snape',
      status: 'Sunday',
      statusColor: 'bg-yellow-100 text-yellow-700',
    },
  ];

  const recentActivities: ActivityItem[] = [
    {
      title: 'Graded: Week 4 Assignment Human Computer Interaction - 10/10/24',
      time: '2 hours ago',
      type: 'grade',
      icon: CheckCircle,
      color: 'text-green-500',
    },
    {
      title: 'New Assignment: Week 5 Introduction of Database',
      time: '5 hours ago',
      type: 'assignment',
      icon: FileText,
      color: 'text-purple-500',
    },
    {
      title: 'Submitted: Week 3 Paper Algorithms 101',
      time: '1 day ago',
      type: 'submit',
      icon: CheckCircle,
      color: 'text-pink-500',
    },
  ];

  const upcomingAssignments: AssignmentItem[] = [
    {
      title: 'Paper on HCI Book by Alan Dix',
      course: 'Human Computer Interaction',
      dueDate: 'Start 23',
      status: '1 day left',
      urgent: true,
    },
    {
      title: 'Database Normalization Exercise',
      course: 'Introduction to Database',
      dueDate: 'Start 25',
      status: '2 days left',
      urgent: true,
    },
    {
      title: 'Quiz: Algorithms 101',
      course: 'Algorithms 101',
      dueDate: 'Start 29',
      status: '6 days left',
      urgent: false,
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left (Main) */}
      <div className="flex-1 space-y-6">
        {/* Upcoming Assignments (PRIORITY) */}
        <section className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900 text-lg sm:text-xl font-semibold">Upcoming Assignments</h2>
            <div className="flex items-center gap-2">
              <button className="text-xs text-gray-600 hover:text-gray-900">View all</button>
            </div>
          </div>

          <div className="space-y-3">
            {upcomingAssignments.map((a, i) => (
              <article
                key={i}
                className="flex items-start justify-between gap-4 border border-gray-100 rounded-lg p-3 hover:shadow-sm transition"
              >
                <div className="flex items-start gap-3">
                  {/* urgency indicator */}
                  <div className="pt-1">
                    <span
                      className={`inline-block w-3 h-3 rounded-full ${a.urgent ? 'bg-red-500' : 'bg-green-400'}`}
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-gray-900 font-medium text-sm">{a.title}</h3>
                    <p className="text-gray-500 text-xs">{a.course}</p>
                    <div className="mt-2 text-xs">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${a.urgent ? 'text-red-600 bg-red-50' : 'text-green-700 bg-green-50'}`}>
                        {a.status}
                      </span>
                      <span className="ml-3 text-xs text-gray-400">Due: {a.dueDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="text-xs text-gray-600 hover:text-gray-900 border border-gray-200 rounded-md px-3 py-2"
                    title="View details"
                  >
                    View
                  </button>
                  <button
                    className="text-xs text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-md"
                    title="Mark as done"
                  >
                    Mark done
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* My Courses */}
        <section className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-gray-900 text-lg sm:text-xl font-semibold">My Courses</h2>
              <p className="text-xs text-gray-500 mt-1">Quick access to active classes and progress</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('courses')}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
                    activeTab === 'courses' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Courses
                </button>
                <button
                  onClick={() => setActiveTab('timeline')}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors ${
                    activeTab === 'timeline' ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  Timeline
                </button>
              </div>

              <select className="text-xs sm:text-sm border border-gray-300 rounded-lg px-2 sm:px-3 py-2 text-gray-600" title="Sort courses">
                <option>Last Accessed</option>
                <option>Recently Added</option>
                <option>Name A-Z</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.map((course, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-gray-900 font-semibold mb-1">{course.title}</h3>
                    <p className="text-gray-500 text-sm">{course.professor}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${course.statusColor}`}>{course.status}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      {/* placeholder progress */}
                      <div className="w-1/3 h-2.5 rounded-full bg-indigo-500" />
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Progress: 33%</p>
                  </div>

                  <button
                    type="button"
                    className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1 py-2 px-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Files */}
        <section className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900 text-lg sm:text-xl font-semibold">Recent Files</h2>
            <button className="text-xs text-gray-600 hover:text-gray-900">See all</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recentFiles.map((file, idx) => {
              const Icon = file.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-4 border border-gray-100 hover:shadow-sm transition-shadow flex items-center gap-4">
                  <div className={`${file.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-gray-900 font-semibold text-sm mb-1">{file.title}</h3>
                    <p className="text-gray-500 text-xs">{file.subtitle}</p>
                  </div>
                  <div className="flex -space-x-2">
                    {file.users.map((u, i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 border-2 border-white" />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Right Sidebar */}
      <aside className="w-full lg:w-80 space-y-6">
        {/* Compact Today's Schedule */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900 text-sm sm:text-base font-semibold">Today's Schedule</h3>
            <button title="Open calendar" className="text-gray-400 hover:text-gray-600">
              <Calendar className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3">
            {todaySchedule.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="flex items-center gap-3">
                  <div className={`${s.color} p-2 rounded-md`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-900 font-medium">{s.title}</p>
                      <span className="text-xs text-gray-400">{s.progress}%</span>
                    </div>
                    <p className="text-xs text-gray-500">{s.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <h3 className="text-gray-900 text-base sm:text-lg font-semibold mb-3">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div key={idx} className="flex items-start gap-3">
                  <div className={`${act.color} mt-1`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 text-sm mb-1">{act.title}</p>
                    <p className="text-xs text-gray-500">{act.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mini Progress / Quick Links (Optional) */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
          <h4 className="text-gray-900 text-sm font-semibold mb-3">Quick Overview</h4>
          <div className="text-xs text-gray-500 space-y-2">
            <div className="flex items-center justify-between">
              <span>Attendance</span>
              <span className="font-medium text-gray-900">92%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Overall Grade</span>
              <span className="font-medium text-gray-900">B+</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Pending Fees</span>
              <span className="font-medium text-gray-900">₦12,000</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
