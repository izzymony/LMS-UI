'use client'
import { useState } from 'react';
import {
  Download,
  CheckCircle,
  X,
  AlertCircle,
  Calendar,
  Users,
  Search,
  FileText,
  UserCheck,
  UserX,
  Clock
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rollNo: string;
  class: string;
  status: 'present' | 'absent' | 'late' | null;
  photo?: string;
}

export default function AttendanceManagement() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedClass, setSelectedClass] = useState('10A');
  const [searchQuery, setSearchQuery] = useState('');

  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Alex Johnson', rollNo: '10A-001', class: '10A', status: null },
    { id: '2', name: 'Sarah Williams', rollNo: '10A-002', class: '10A', status: null },
    { id: '3', name: 'Michael Brown', rollNo: '10A-003', class: '10A', status: null },
    { id: '4', name: 'Emily Davis', rollNo: '10A-004', class: '10A', status: null },
    { id: '5', name: 'David Wilson', rollNo: '10A-005', class: '10A', status: null },
    { id: '6', name: 'Emma Martinez', rollNo: '10A-006', class: '10A', status: null },
    { id: '7', name: 'James Anderson', rollNo: '10A-007', class: '10A', status: null },
    { id: '8', name: 'Olivia Taylor', rollNo: '10A-008', class: '10A', status: null },
    { id: '9', name: 'Daniel Thomas', rollNo: '10A-009', class: '10A', status: null },
    { id: '10', name: 'Sophia Garcia', rollNo: '10A-010', class: '10A', status: null },
  ]);

  const markAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setStudents(students.map(s => s.id === studentId ? { ...s, status } : s));
  };

  const markAllPresent = () => {
    setStudents(students.map(s => ({ ...s, status: 'present' })));
  };

  const clearAll = () => {
    setStudents(students.map(s => ({ ...s, status: null })));
  };

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const lateCount = students.filter(s => s.status === 'late').length;
  const unmarkedCount = students.filter(s => s.status === null).length;
  const attendancePercentage = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0;

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.rollNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900 mb-1 text-2xl md:text-3xl font-bold">Attendance Management</h2>
          <p className="text-gray-600 text-sm md:text-base">Mark and track student attendance</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
            <FileText className="w-4 h-4" />
            <span>View Reports</span>
          </button>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#653dd0] text-white rounded-lg shadow hover:bg-[#5632b8] transition-all text-sm font-medium">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-900 text-3xl font-bold">{students.length}</p>
          <p className="text-gray-600 text-sm mt-1">Total Students</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <CheckCircle className="w-8 h-8 text-emerald-500" />
          </div>
          <p className="text-gray-900 text-3xl font-bold">{presentCount}</p>
          <p className="text-gray-600 text-sm mt-1">Present</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <X className="w-8 h-8 text-red-500" />
          </div>
          <p className="text-gray-900 text-3xl font-bold">{absentCount}</p>
          <p className="text-gray-600 text-sm mt-1">Absent</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 text-amber-500" />
          </div>
          <p className="text-gray-900 text-3xl font-bold">{lateCount}</p>
          <p className="text-gray-600 text-sm mt-1">Late</p>
        </div>

        <div className="bg-[#653dd0] rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/90 text-sm font-medium">Attendance</span>
          </div>
          <p className="text-white text-3xl font-bold">{attendancePercentage}%</p>
          <p className="text-white/90 text-sm mt-1">Present Rate</p>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1 w-full lg:w-auto">
            <div className="relative flex-1 min-w-[200px]">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input aria-label='select date'
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#653dd0] text-sm text-gray-900"
              />
            </div>

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#653dd0] text-sm text-gray-900 min-w-[150px]"
              title="Select class"
            >
              <option value="10A">Class 10A</option>
              <option value="10B">Class 10B</option>
              <option value="9A">Class 9A</option>
              <option value="9B">Class 9B</option>
            </select>

            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#653dd0] text-sm"
              />
            </div>
          </div>

          <div className="flex gap-2 w-full lg:w-auto">
            <button
              onClick={markAllPresent}
              className="flex-1 lg:flex-none px-4 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm font-medium"
              title="Mark all present"
            >
              All Present
            </button>
            <button
              onClick={clearAll}
              className="flex-1 lg:flex-none px-4 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
              title="Clear all"
            >
              Clear All
            </button>
          </div>
        </div>

        {unmarkedCount > 0 && (
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <p className="text-amber-900 text-sm font-medium">
              {unmarkedCount} student{unmarkedCount > 1 ? 's' : ''} unmarked
            </p>
          </div>
        )}
      </div>

      {/* Student Attendance Table - Desktop */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hidden md:block">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-gray-900 text-lg font-semibold">Student List</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Roll No</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-900">Student Name</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-500">Class</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">Status</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-900 font-medium">{student.rollNo}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#653dd0] flex items-center justify-center text-white font-semibold text-sm">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-900 font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600 text-sm">{student.class}</td>
                  <td className="px-6 py-4 text-center">
                    {student.status === 'present' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-emerald-100 text-emerald-700">
                        <CheckCircle className="w-4 h-4" />
                        Present
                      </span>
                    )}
                    {student.status === 'absent' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-red-100 text-red-700">
                        <X className="w-4 h-4" />
                        Absent
                      </span>
                    )}
                    {student.status === 'late' && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-amber-100 text-amber-700">
                        <Clock className="w-4 h-4" />
                        Late
                      </span>
                    )}
                    {student.status === null && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-600">
                        Unmarked
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => markAttendance(student.id, 'present')}
                        className={`p-2 rounded-lg transition-all ${
                          student.status === 'present'
                            ? 'bg-emerald-600 text-white shadow-md'
                            : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                        }`}
                        title="Mark present"
                      >
                        <UserCheck className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'absent')}
                        className={`p-2 rounded-lg transition-all ${
                          student.status === 'absent'
                            ? 'bg-red-600 text-white shadow-md'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                        title="Mark absent"
                      >
                        <UserX className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'late')}
                        className={`p-2 rounded-lg transition-all ${
                          student.status === 'late'
                            ? 'bg-amber-600 text-white shadow-md'
                            : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                        }`}
                        title="Mark late"
                      >
                        <Clock className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Attendance Cards - Mobile */}
      <div className="space-y-4 md:hidden">
        {filteredStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#653dd0] flex items-center justify-center text-white font-bold">
                {student.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{student.name}</h4>
                <p className="text-gray-600 text-sm">{student.rollNo} &quot; {student.class}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => markAttendance(student.id, 'present')}
                className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 font-medium text-sm ${
                  student.status === 'present'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                Present
              </button>
              <button
                onClick={() => markAttendance(student.id, 'absent')}
                className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 font-medium text-sm ${
                  student.status === 'absent'
                    ? 'bg-red-600 text-white shadow-md'
                    : 'bg-red-100 text-red-700'
                }`}
              > 
                <UserX className="w-4 h-4" />
                Absent
              </button>
              <button
                onClick={() => markAttendance(student.id, 'late')}
                className={`flex-1 py-2.5 rounded-lg transition-all flex items-center justify-center gap-2 font-medium text-sm ${
                  student.status === 'late'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                <Clock className="w-4 h-4" />
                Late
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Save Button */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-gray-900 font-semibold">Ready to submit?</p>
          <p className="text-gray-600 text-sm">Make sure all students are marked before submitting</p>
        </div>
        <button
          disabled={unmarkedCount > 0}
          className={`px-6 py-3 rounded-lg font-medium transition-all w-full sm:w-auto ${
            unmarkedCount > 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-[#653dd0] text-white shadow-lg hover:bg-[#5632b8]'
          }`}
        >
          Submit Attendance
        </button>
      </div>
    </div>
  );
}
