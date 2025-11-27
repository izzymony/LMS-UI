import { useState } from 'react';
import { Download, Printer, Mail, Award, Calendar } from 'lucide-react';

export default function ReportCard() {
  const [selectedTerm, setSelectedTerm] = useState('mid-term-2024');

  const studentInfo = {
    name: 'Alex Johnson',
    rollNo: '10A-015',
    class: 'Grade 10 - Section A',
    academicYear: '2024-2025',
    dateOfBirth: 'January 15, 2010',
    attendance: '96%',
  };

  const subjects = [
    { name: 'Mathematics', theory: 92, practical: 95, total: 93, grade: 'A+', remarks: 'Excellent performance', teacher: 'Mr. John Smith' },
    { name: 'Physics', theory: 88, practical: 90, total: 89, grade: 'A', remarks: 'Very good understanding', teacher: 'Dr. Michael Brown' },
    { name: 'Chemistry', theory: 85, practical: 87, total: 86, grade: 'A', remarks: 'Consistent performer', teacher: 'Ms. Emily Davis' },
    { name: 'English Literature', theory: 91, practical: 0, total: 91, grade: 'A+', remarks: 'Outstanding writing skills', teacher: 'Ms. Sarah Williams' },
    { name: 'Computer Science', theory: 94, practical: 96, total: 95, grade: 'A+', remarks: 'Exceptional programming skills', teacher: 'Mr. David Wilson' },
    { name: 'Physical Education', theory: 0, practical: 88, total: 88, grade: 'A', remarks: 'Active participation', teacher: 'Coach Roberts' },
  ];

  const overallPercentage = Math.round(subjects.reduce((sum, s) => sum + s.total, 0) / subjects.length);
  const overallGrade = overallPercentage >= 90 ? 'A+' : overallPercentage >= 80 ? 'A' : 'B+';

  

  return (
    <div className="space-y-6 px-4 md:px-8 lg:px-16">
      {/* Header + Term Selector */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900 mb-1 text-2xl md:text-3xl font-bold">Report Card</h2>
          <p className="text-gray-600 text-sm md:text-base">View and download your academic performance report</p>
        </div>
        <select
          value={selectedTerm}
          onChange={(e) => setSelectedTerm(e.target.value)}
          aria-label="Select term"
          className="px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        >
          <option value="mid-term-2024">Mid-term 2024</option>
          <option value="final-2024">Final 2024</option>
          <option value="mid-term-2023">Mid-term 2023</option>
        </select>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg shadow hover:from-blue-700 hover:to-cyan-700 transition-all text-sm font-medium">
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
          <Mail className="w-4 h-4" />
          <span>Email Report</span>
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
          <Printer className="w-4 h-4" />
          <span>Print</span>
        </button>
      </div>

      {/* Report Card */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 md:p-8 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">EduPortal High School</h3>
                <p className="text-blue-100 text-sm">Academic Performance Report</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-blue-100 text-sm">Report Card</p>
              <p className="text-white font-semibold">{studentInfo.academicYear}</p>
            </div>
          </div>
        </div>

        {/* Student Info */}
        <div className="p-6 md:p-8 border-b border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-gray-600 text-sm">Student Name</p>
            <p className="text-gray-900 font-medium">{studentInfo.name}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Roll Number</p>
            <p className="text-gray-900 font-medium">{studentInfo.rollNo}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Class</p>
            <p className="text-gray-900 font-medium">{studentInfo.class}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Date of Birth</p>
            <p className="text-gray-900 font-medium">{studentInfo.dateOfBirth}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Attendance</p>
            <p className="text-gray-900 font-medium">{studentInfo.attendance}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Term</p>
            <p className="text-gray-900 font-medium">Mid-term 2024</p>
          </div>
        </div>

        {/* Grades Table - Desktop */}
        <div className="p-4 md:p-8 overflow-x-auto hidden md:block">
          <table className="min-w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold text-gray-900">Subject</th>
                <th className="px-4 py-3 text-sm font-semibold text-center text-gray-500">Theory</th>
                <th className="px-4 py-3 text-sm font-semibold text-center text-gray-500">Practical</th>
                <th className="px-4 py-3 text-sm font-semibold text-center text-gray-500">Total</th>
                <th className="px-4 py-3 text-sm font-semibold text-center text-gray-500">Grade</th>
                <th className="px-4 py-3 text-sm font-semibold text-left hidden lg:table-cell">Teacher</th>
                <th className="px-4 py-3 text-sm font-semibold text-left hidden xl:table-cell">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {subjects.map((sub, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{sub.name}</td>
                  <td className="px-4 py-3 text-center text-gray-700">{sub.theory || '-'}</td>
                  <td className="px-4 py-3 text-center text-gray-700">{sub.practical || '-'}</td>
                  <td className="px-4 py-3 text-center font-semibold text-gray-900">{sub.total}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 text-sm font-medium rounded-lg ${
                      sub.grade === 'A+' ? 'bg-green-100 text-green-700' :
                      sub.grade === 'A' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>{sub.grade}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 hidden lg:table-cell">{sub.teacher}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 hidden xl:table-cell">{sub.remarks}</td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2 border-gray-300">
              <tr>
                <td colSpan={3} className="px-4 py-3 font-bold text-gray-900">Overall</td>
                <td className="px-4 py-3 text-center font-bold text-gray-900">{overallPercentage}%</td>
                <td className="px-4 py-3 text-center font-bold text-gray-900">{overallGrade}</td>
                <td colSpan={2} className="hidden lg:table-cell"></td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Grades Cards - Mobile */}
        <div className="p-4 space-y-4 md:hidden">
          {subjects.map((sub, idx) => (
            <div key={idx} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-semibold text-gray-900 text-base">{sub.name}</h4>
                <span className={`px-3 py-1 text-sm font-medium rounded-lg ${
                  sub.grade === 'A+' ? 'bg-green-100 text-green-700' :
                  sub.grade === 'A' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>{sub.grade}</span>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1">Theory</p>
                  <p className="font-semibold text-gray-900">{sub.theory || '-'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1">Practical</p>
                  <p className="font-semibold text-gray-900">{sub.practical || '-'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-1">Total</p>
                  <p className="font-bold text-blue-600">{sub.total}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-300 space-y-2">
                <div>
                  <p className="text-xs text-gray-600">Teacher</p>
                  <p className="text-sm text-gray-900">{sub.teacher}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Remarks</p>
                  <p className="text-sm text-gray-700">{sub.remarks}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Overall Summary - Mobile */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg p-5 text-white">
            <h4 className="font-semibold mb-3 text-lg">Overall Performance</h4>
            <div className="flex justify-around items-center">
              <div className="text-center">
                <p className="text-blue-100 text-sm mb-1">Percentage</p>
                <p className="text-3xl font-bold">{overallPercentage}%</p>
              </div>
              <div className="w-px h-12 bg-white/30"></div>
              <div className="text-center">
                <p className="text-blue-100 text-sm mb-1">Grade</p>
                <p className="text-3xl font-bold">{overallGrade}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Remarks / Signatures */}
        <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-200 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-gray-900 font-semibold mb-2">Class Teacher&apos;s Remarks</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Alex has shown exceptional academic performance throughout the term. Strong analytical skills and class participation.
              </p>
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold mb-2">Principal&apos;s Message</h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Proud of consistent academic excellence and dedication to learning. Keep striving for excellence.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-6 border-t border-gray-300 pt-6">
            <div className="text-center w-full sm:w-auto">
              <div className="w-32 h-px bg-gray-400 mb-2 mx-auto"></div>
              <p className="text-gray-600 text-sm font-medium">Class Teacher</p>
            </div>
            <div className="text-center w-full sm:w-auto">
              <div className="w-32 h-px bg-gray-400 mb-2 mx-auto"></div>
              <p className="text-gray-600 text-sm font-medium">Principal</p>
            </div>
            <div className="text-center flex items-center justify-center gap-2 w-full sm:w-auto">
              <Calendar className="w-4 h-4 text-gray-500" />
              <p className="text-gray-700 text-sm font-medium">Nov 22, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
