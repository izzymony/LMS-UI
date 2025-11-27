'use client'
import { useState } from 'react';
import {
  DollarSign,
  Users,
  BookOpen,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
  Calendar,
  Download,
  Filter,
  Search,
  MoreVertical,
  UserCheck,
  GraduationCap,
  FileText
} from 'lucide-react';

interface StatCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

interface RecentTransaction {
  id: string;
  studentName: string;
  studentId: string;
  amount: number;
  type: string;
  status: 'completed' | 'pending' | 'overdue';
  date: string;
}

interface StudentSummary {
  name: string;
  id: string;
  class: string;
  totalFees: number;
  paid: number;
  pending: number;
  status: 'good' | 'warning' | 'critical';
}

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [searchQuery, setSearchQuery] = useState('');

  // Financial Stats
  const stats: StatCard[] = [
    {
      title: 'Total Collected',
      value: '$245,680',
      change: '+12.5%',
      trend: 'up',
      icon: <DollarSign className="w-6 h-6" />,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Pending Fees',
      value: '$48,250',
      change: '-8.2%',
      trend: 'down',
      icon: <Clock className="w-6 h-6" />,
      color: 'from-yellow-500 to-amber-600'
    },
    {
      title: 'Overdue Amount',
      value: '$12,450',
      change: '+3.1%',
      trend: 'up',
      icon: <AlertCircle className="w-6 h-6" />,
      color: 'from-red-500 to-rose-600'
    },
    {
      title: 'Total Students',
      value: '1,245',
      change: '+5.3%',
      trend: 'up',
      icon: <Users className="w-6 h-6" />,
      color: 'from-[#9a9df7] to-[#c4c6fb]'
    }
  ];

  // Recent Transactions
  const recentTransactions: RecentTransaction[] = [
    { id: '1', studentName: 'Alex Johnson', studentId: '10A-015', amount: 2500, type: 'Tuition Fee', status: 'completed', date: '2024-11-20' },
    { id: '2', studentName: 'Sarah Williams', studentId: '10A-022', amount: 2500, type: 'Tuition Fee', status: 'completed', date: '2024-11-19' },
    { id: '3', studentName: 'Michael Brown', studentId: '9B-018', amount: 2200, type: 'Tuition Fee', status: 'pending', date: '2024-11-18' },
    { id: '4', studentName: 'Emily Davis', studentId: '10A-031', amount: 2500, type: 'Library Fee', status: 'completed', date: '2024-11-17' },
    { id: '5', studentName: 'David Wilson', studentId: '9A-025', amount: 2200, type: 'Tuition Fee', status: 'overdue', date: '2024-10-15' },
  ];

  // Student Payment Summary
  const studentSummary: StudentSummary[] = [
    { name: 'Alex Johnson', id: '10A-015', class: 'Grade 10-A', totalFees: 5000, paid: 5000, pending: 0, status: 'good' },
    { name: 'Sarah Williams', id: '10A-022', class: 'Grade 10-A', totalFees: 5000, paid: 2500, pending: 2500, status: 'warning' },
    { name: 'Michael Brown', id: '9B-018', class: 'Grade 9-B', totalFees: 4400, paid: 2200, pending: 2200, status: 'warning' },
    { name: 'Emily Davis', id: '10A-031', class: 'Grade 10-A', totalFees: 5000, paid: 5000, pending: 0, status: 'good' },
    { name: 'David Wilson', id: '9A-025', class: 'Grade 9-A', totalFees: 4400, paid: 0, pending: 4400, status: 'critical' },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'overdue':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStudentStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      case 'critical':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  // Filter items requiring action
  const overdueTransactions = recentTransactions.filter(t => t.status === 'overdue');
  const pendingTransactions = recentTransactions.filter(t => t.status === 'pending');
  const criticalStudents = studentSummary.filter(s => s.status === 'critical');
  const warningStudents = studentSummary.filter(s => s.status === 'warning');

  return (
    <div className="space-y-6 ">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900 mb-1 text-2xl md:text-3xl font-bold">Admin Dashboard</h2>
          <p className="text-gray-600 text-sm md:text-base">Monitor and manage school finances and student data</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#9a9df7] text-sm text-gray-900"
            title="Select period"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white rounded-lg shadow hover:from-[#8386f5] hover:to-[#b3b6f9] transition-all text-sm font-medium">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Quick Action Cards - Moved to Top */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all text-left group">
          <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="text-gray-900 font-semibold mb-1">Generate Report</h4>
          <p className="text-gray-600 text-xs">Create comprehensive financial reports</p>
        </button>

        <button className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all text-left group">
          <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Users className="w-6 h-6 text-green-600" />
          </div>
          <h4 className="text-gray-900 font-semibold mb-1">Manage Students</h4>
          <p className="text-gray-600 text-xs">View and edit student information</p>
        </button>

        <button className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all text-left group">
          <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <BookOpen className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="text-gray-900 font-semibold mb-1">Course Management</h4>
          <p className="text-gray-600 text-xs">Manage courses and curriculum</p>
        </button>

        <button className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all text-left group">
          <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <AlertCircle className="w-6 h-6 text-yellow-600" />
          </div>
          <h4 className="text-gray-900 font-semibold mb-1">Send Reminders</h4>
          <p className="text-gray-600 text-xs">Notify students about pending fees</p>
        </button>
      </div>

      {/* Requires Attention Section */}
      {(overdueTransactions.length > 0 || criticalStudents.length > 0) && (
        <div className="bg-red-50 rounded-xl border border-red-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-red-900 text-lg font-semibold">Requires Immediate Attention</h3>
              <p className="text-red-700 text-sm">Items that need your urgent action</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Overdue Transactions */}
            {overdueTransactions.length > 0 && (
              <div className="bg-white rounded-lg border border-red-200 p-4">
                <h4 className="text-red-800 font-semibold text-sm mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Overdue Payments ({overdueTransactions.length})
                </h4>
                <div className="space-y-2">
                  {overdueTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-semibold text-xs">
                          {transaction.studentName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-gray-900 font-medium text-sm">{transaction.studentName}</p>
                          <p className="text-gray-500 text-xs">{transaction.studentId}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-red-600 font-semibold text-sm">${transaction.amount.toLocaleString()}</p>
                        <p className="text-gray-500 text-xs">{new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-3 w-full py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                  Send Payment Reminders
                </button>
              </div>
            )}

            {/* Critical Students */}
            {criticalStudents.length > 0 && (
              <div className="bg-white rounded-lg border border-red-200 p-4">
                <h4 className="text-red-800 font-semibold text-sm mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Critical Payment Status ({criticalStudents.length})
                </h4>
                <div className="space-y-2">
                  {criticalStudents.map((student, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-semibold text-xs">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-gray-900 font-medium text-sm">{student.name}</p>
                          <p className="text-gray-500 text-xs">{student.id} - {student.class}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-red-600 font-semibold text-sm">${student.pending.toLocaleString()}</p>
                        <p className="text-gray-500 text-xs">Unpaid</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-3 w-full py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                  Contact Students
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Pending Items Section */}
      {(pendingTransactions.length > 0 || warningStudents.length > 0) && (
        <div className="bg-yellow-50 rounded-xl border border-yellow-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-yellow-900 text-lg font-semibold">Pending Actions</h3>
              <p className="text-yellow-700 text-sm">Items awaiting completion</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Pending Transactions */}
            {pendingTransactions.length > 0 && (
              <div className="bg-white rounded-lg border border-yellow-200 p-4">
                <h4 className="text-yellow-800 font-semibold text-sm mb-3 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Pending Payments ({pendingTransactions.length})
                </h4>
                <div className="space-y-2">
                  {pendingTransactions.map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 font-semibold text-xs">
                          {transaction.studentName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-gray-900 font-medium text-sm">{transaction.studentName}</p>
                          <p className="text-gray-500 text-xs">{transaction.studentId}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-yellow-600 font-semibold text-sm">${transaction.amount.toLocaleString()}</p>
                        <p className="text-gray-500 text-xs">{new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Warning Students */}
            {warningStudents.length > 0 && (
              <div className="bg-white rounded-lg border border-yellow-200 p-4">
                <h4 className="text-yellow-800 font-semibold text-sm mb-3 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Partial Payments ({warningStudents.length})
                </h4>
                <div className="space-y-2">
                  {warningStudents.map((student, idx) => (
                    <div key={idx} className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center text-yellow-600 font-semibold text-xs">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-gray-900 font-medium text-sm">{student.name}</p>
                          <p className="text-gray-500 text-xs">{student.id} - {student.class}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-yellow-600 font-semibold text-sm">${student.pending.toLocaleString()}</p>
                        <p className="text-gray-500 text-xs">Remaining</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                {stat.icon}
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-gray-900 text-2xl md:text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#e8e9fd] to-[#f0f1fe] flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-[#9a9df7]" />
            </div>
            <span className="text-[#9a9df7] text-sm font-semibold">Active</span>
          </div>
          <p className="text-gray-900 text-2xl font-bold">1,187</p>
          <p className="text-gray-600 text-sm mt-1">Active Students</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="text-green-600 text-sm font-semibold">95.8%</span>
          </div>
          <p className="text-gray-900 text-2xl font-bold">1,193</p>
          <p className="text-gray-600 text-sm mt-1">Paid Students</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
              <UserCheck className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-purple-600 text-sm font-semibold">48</span>
          </div>
          <p className="text-gray-900 text-2xl font-bold">Teaching Staff</p>
          <p className="text-gray-600 text-sm mt-1">Total Teachers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-gray-900 text-lg font-semibold">Recent Transactions</h3>
            <button className="text-[#9a9df7] text-sm font-medium hover:text-[#8386f5]">
              View All
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] flex items-center justify-center text-white font-semibold text-sm">
                      {transaction.studentName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium text-sm">{transaction.studentName}</p>
                      <p className="text-gray-500 text-xs">{transaction.studentId} • {transaction.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900 font-semibold text-sm">${transaction.amount.toLocaleString()}</p>
                    <p className="text-gray-500 text-xs">{new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusBadge(transaction.status)}`}>
                    {transaction.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                    {transaction.status === 'pending' && <Clock className="w-3 h-3 mr-1" />}
                    {transaction.status === 'overdue' && <AlertCircle className="w-3 h-3 mr-1" />}
                    <span className="capitalize">{transaction.status}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Student Payment Summary */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 text-lg font-semibold">Student Payment Status</h3>
              <button title='btn' className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Filter className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 text-gray-800 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#9a9df7] text-sm"
              />
            </div>
          </div>
          <div className="divide-y divide-gray-200 max-h-[400px] overflow-y-auto">
            {studentSummary.map((student, idx) => (
              <div key={idx} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] flex items-center justify-center text-white font-semibold text-sm">
                      {student.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium text-sm">{student.name}</p>
                      <p className="text-gray-500 text-xs">{student.id} • {student.class}</p>
                    </div>
                  </div>
                  <button  title='btn' className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Total Fees</span>
                    <span className="text-gray-900 font-semibold">${student.totalFees.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Paid</span>
                    <span className="text-green-600 font-semibold">${student.paid.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600">Pending</span>
                    <span className={`font-semibold ${getStudentStatusColor(student.status)}`}>
                      ${student.pending.toLocaleString()}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        student.status === 'good' ? 'bg-green-500' :
                        student.status === 'warning' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${(student.paid / student.totalFees) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Overview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 text-lg font-semibold">Monthly Collection Overview</h3>
            <p className="text-gray-600 text-sm mt-1">Fee collection trends for the current academic year</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors">
            <Calendar className="w-4 h-4" />
            <span>Select Range</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, idx) => {
            const amounts = [85000, 92000, 88000, 95000, 91000, 87000];
            const targets = [90000, 90000, 90000, 95000, 95000, 90000];
            const percentage = Math.round((amounts[idx] / targets[idx]) * 100);
            return (
              <div key={month} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
                <p className="text-gray-600 text-xs font-medium mb-2">{month} 2024</p>
                <p className="text-gray-900 text-lg font-bold mb-1">${(amounts[idx] / 1000).toFixed(0)}K</p>
                <p className="text-gray-500 text-xs mb-2">Target: ${(targets[idx] / 1000).toFixed(0)}K</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${
                      percentage >= 95 ? 'bg-green-500' :
                      percentage >= 85 ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs font-medium mt-1 text-right text-gray-600">{percentage}%</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
