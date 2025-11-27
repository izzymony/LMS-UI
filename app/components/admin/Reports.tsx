'use client'
import React, { useState } from 'react'
import {
  Download,
  FileText,
  Users,
  BookOpen,
  TrendingUp,
  Calendar,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  GraduationCap,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
  Printer
} from 'lucide-react'

interface ReportData {
  id: string;
  title: string;
  type: 'student' | 'teacher' | 'course' | 'attendance' | 'performance';
  generatedDate: string;
  status: 'ready' | 'processing' | 'scheduled';
  size: string;
}

interface PerformanceMetric {
  label: string;
  value: number;
  change: number;
  trend: 'up' | 'down';
}

interface AttendanceData {
  month: string;
  students: number;
  teachers: number;
}

interface CoursePerformance {
  course: string;
  enrolled: number;
  completed: number;
  rating: number;
}

const recentReports: ReportData[] = [
  { id: 'RPT001', title: 'Monthly Student Performance Report', type: 'student', generatedDate: '2024-11-25', status: 'ready', size: '2.4 MB' },
  { id: 'RPT002', title: 'Teacher Attendance Summary', type: 'teacher', generatedDate: '2024-11-24', status: 'ready', size: '1.1 MB' },
  { id: 'RPT003', title: 'Course Enrollment Analytics', type: 'course', generatedDate: '2024-11-23', status: 'ready', size: '3.2 MB' },
  { id: 'RPT004', title: 'Weekly Attendance Report', type: 'attendance', generatedDate: '2024-11-22', status: 'processing', size: '-' },
  { id: 'RPT005', title: 'Annual Performance Review', type: 'performance', generatedDate: '2024-11-20', status: 'ready', size: '5.8 MB' },
];

const performanceMetrics: PerformanceMetric[] = [
  { label: 'Average Grade', value: 78.5, change: 4.2, trend: 'up' },
  { label: 'Pass Rate', value: 92.3, change: 2.1, trend: 'up' },
  { label: 'Attendance Rate', value: 94.7, change: -1.3, trend: 'down' },
  { label: 'Course Completion', value: 87.2, change: 5.8, trend: 'up' },
];

const monthlyAttendance: AttendanceData[] = [
  { month: 'Jan', students: 92, teachers: 98 },
  { month: 'Feb', students: 94, teachers: 97 },
  { month: 'Mar', students: 91, teachers: 99 },
  { month: 'Apr', students: 95, teachers: 96 },
  { month: 'May', students: 93, teachers: 98 },
  { month: 'Jun', students: 89, teachers: 95 },
  { month: 'Jul', students: 88, teachers: 94 },
  { month: 'Aug', students: 96, teachers: 99 },
  { month: 'Sep', students: 94, teachers: 97 },
  { month: 'Oct', students: 95, teachers: 98 },
  { month: 'Nov', students: 93, teachers: 97 },
];

const topCourses: CoursePerformance[] = [
  { course: 'Physics Fundamentals', enrolled: 189, completed: 156, rating: 4.9 },
  { course: 'Advanced Mathematics', enrolled: 156, completed: 134, rating: 4.8 },
  { course: 'Physical Education', enrolled: 210, completed: 198, rating: 4.7 },
  { course: 'English Literature', enrolled: 124, completed: 98, rating: 4.6 },
  { course: 'World History', enrolled: 98, completed: 72, rating: 4.5 },
];

const gradeDistribution = [
  { grade: 'A', count: 145, percentage: 29 },
  { grade: 'B', count: 210, percentage: 42 },
  { grade: 'C', count: 98, percentage: 19.6 },
  { grade: 'D', count: 35, percentage: 7 },
  { grade: 'F', count: 12, percentage: 2.4 },
];

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('This Month');
  const [selectedReportType, setSelectedReportType] = useState('all');
  const [currentDate, setCurrentDate] = useState(new Date());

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

  const getReportTypeIcon = (type: string) => {
    switch (type) {
      case 'student': return <GraduationCap className="w-4 h-4 text-blue-500" />;
      case 'teacher': return <Users className="w-4 h-4 text-green-500" />;
      case 'course': return <BookOpen className="w-4 h-4 text-purple-500" />;
      case 'attendance': return <Calendar className="w-4 h-4 text-orange-500" />;
      case 'performance': return <TrendingUp className="w-4 h-4 text-[#9a9df7]" />;
      default: return <FileText className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ready':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Ready</span>;
      case 'processing':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full flex items-center gap-1"><Clock className="w-3 h-3" /> Processing</span>;
      case 'scheduled':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full flex items-center gap-1"><Calendar className="w-3 h-3" /> Scheduled</span>;
      default:
        return null;
    }
  };

  const maxAttendance = Math.max(...monthlyAttendance.map(d => Math.max(d.students, d.teachers)));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Reports and Analytics</h1>
          <p className="text-gray-600 text-sm md:text-base">View insights and generate reports</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent"
            title="Select period"
          >
            <option>This Week</option>
            <option>This Month</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white rounded-lg text-sm font-medium hover:from-[#8386f5] hover:to-[#b3b6f9] transition-all"
          >
            <FileText className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-3">
              <span className="text-gray-500 text-sm">{metric.label}</span>
              <div className={`flex items-center gap-1 text-xs font-medium ${metric.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                {metric.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(metric.change)}%
              </div>
            </div>
            <p className="text-gray-900 font-bold text-2xl">{metric.value}%</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full ${metric.trend === 'up' ? 'bg-green-500' : 'bg-red-400'}`}
                style={{ width: `${metric.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 font-bold text-lg">Attendance Overview</h3>
                <p className="text-gray-500 text-sm">Monthly attendance rates for students and teachers</p>
              </div>
              <button
                type="button"
                className="flex items-center gap-2 px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>

            <div className="flex items-end justify-between gap-2 h-48 mb-4">
              {monthlyAttendance.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end justify-center h-40">
                    <div
                      className="w-3 bg-[#9a9df7] rounded-t-sm transition-all hover:bg-[#8386f5]"
                      style={{ height: `${(data.students / maxAttendance) * 100}%` }}
                      title={`Students: ${data.students}%`}
                    ></div>
                    <div
                      className="w-3 bg-green-400 rounded-t-sm transition-all hover:bg-green-500"
                      style={{ height: `${(data.teachers / maxAttendance) * 100}%` }}
                      title={`Teachers: ${data.teachers}%`}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-[#9a9df7] rounded-sm"></div>
                <span className="text-sm text-gray-600">Students</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
                <span className="text-sm text-gray-600">Teachers</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 font-bold text-lg">Grade Distribution</h3>
                <PieChart className="w-5 h-5 text-[#9a9df7]" />
              </div>
              <div className="space-y-3">
                {gradeDistribution.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${
                      item.grade === 'A' ? 'bg-green-100 text-green-700' :
                      item.grade === 'B' ? 'bg-blue-100 text-blue-700' :
                      item.grade === 'C' ? 'bg-yellow-100 text-yellow-700' :
                      item.grade === 'D' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {item.grade}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700">{item.count} students</span>
                        <span className="text-sm font-medium text-gray-900">{item.percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            item.grade === 'A' ? 'bg-green-500' :
                            item.grade === 'B' ? 'bg-blue-500' :
                            item.grade === 'C' ? 'bg-yellow-500' :
                            item.grade === 'D' ? 'bg-orange-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-900 font-bold text-lg">Top Courses</h3>
                <BarChart3 className="w-5 h-5 text-[#9a9df7]" />
              </div>
              <div className="space-y-3">
                {topCourses.map((course, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-900 truncate">{course.course}</span>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">*</span>
                        <span className="text-sm font-semibold text-gray-700">{course.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{course.enrolled} enrolled</span>
                      <span>{Math.round((course.completed / course.enrolled) * 100)}% completed</span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                      <div
                        className="bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] h-1 rounded-full"
                        style={{ width: `${(course.completed / course.enrolled) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-gray-900 font-bold text-lg">Recent Reports</h3>
                  <p className="text-gray-500 text-sm">Download or view generated reports</p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={selectedReportType}
                    onChange={(e) => setSelectedReportType(e.target.value)}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-[#9a9df7]"
                    title="Filter reports"
                  >
                    <option value="all">All Types</option>
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="course">Course</option>
                    <option value="attendance">Attendance</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Report</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Size</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentReports
                    .filter(report => selectedReportType === 'all' || report.type === selectedReportType)
                    .map((report) => (
                    <tr key={report.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                            <FileText className="w-5 h-5 text-gray-500" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{report.title}</p>
                            <p className="text-xs text-gray-500">{report.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {getReportTypeIcon(report.type)}
                          <span className="text-sm text-gray-600 capitalize">{report.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{report.generatedDate}</td>
                      <td className="px-6 py-4">{getStatusBadge(report.status)}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{report.size}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            title="View report"
                            className="p-2 text-gray-500 hover:text-[#9a9df7] hover:bg-[#f0f1fe] rounded-lg transition-colors"
                            disabled={report.status !== 'ready'}
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Download report"
                            className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            disabled={report.status !== 'ready'}
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Print report"
                            className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            disabled={report.status !== 'ready'}
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <button
                type="button"
                className="w-full py-2 text-[#9a9df7] text-sm font-medium hover:text-[#8386f5] transition-colors"
              >
                View All Reports
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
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

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <h3 className="text-gray-900 font-bold text-lg mb-4">Quick Reports</h3>
            <div className="space-y-3">
              <button
                type="button"
                className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Student Report</p>
                  <p className="text-xs text-gray-500">Performance and attendance</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Teacher Report</p>
                  <p className="text-xs text-gray-500">Attendance and performance</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Course Report</p>
                  <p className="text-xs text-gray-500">Enrollment and completion</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Attendance Report</p>
                  <p className="text-xs text-gray-500">Daily and monthly records</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <h3 className="text-gray-900 font-bold text-lg mb-4">Export Data</h3>
            <div className="space-y-2">
              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-red-500" />
                  <span className="text-sm font-medium text-gray-700">Export as PDF</span>
                </div>
                <Download className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">Export as Excel</span>
                </div>
                <Download className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Export as CSV</span>
                </div>
                <Download className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <h3 className="text-gray-900 font-bold text-lg mb-4">Alerts</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">Attendance Drop</p>
                  <p className="text-xs text-yellow-600">Student attendance dropped 1.3% this month</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-green-800">Performance Up</p>
                  <p className="text-xs text-green-600">Average grades improved by 4.2%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports
