'use client'
import React, { useState } from 'react'
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Search,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Receipt,
  PiggyBank,
  Building,
  Users,
  FileText,
  MoreVertical
} from 'lucide-react'

interface Transaction {
  id: string;
  studentName: string;
  studentId: string;
  type: 'tuition' | 'library' | 'lab' | 'transport' | 'exam' | 'misc';
  amount: number;
  date: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  method: 'card' | 'bank' | 'cash' | 'online';
}

interface FinanceSummary {
  label: string;
  value: number;
  change: number;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

interface PendingPayment {
  id: string;
  studentName: string;
  studentId: string;
  amount: number;
  dueDate: string;
  overdueDays: number;
  feeType: string;
}

interface ExpenseCategory {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

const recentTransactions: Transaction[] = [
  { id: 'TXN001', studentName: 'John Smith', studentId: 'STU001', type: 'tuition', amount: 2500, date: '2024-11-25', status: 'completed', method: 'card' },
  { id: 'TXN002', studentName: 'Sarah Johnson', studentId: 'STU002', type: 'library', amount: 150, date: '2024-11-25', status: 'completed', method: 'online' },
  { id: 'TXN003', studentName: 'Mike Wilson', studentId: 'STU003', type: 'lab', amount: 300, date: '2024-11-24', status: 'pending', method: 'bank' },
  { id: 'TXN004', studentName: 'Emily Davis', studentId: 'STU004', type: 'transport', amount: 450, date: '2024-11-24', status: 'completed', method: 'cash' },
  { id: 'TXN005', studentName: 'James Brown', studentId: 'STU005', type: 'exam', amount: 200, date: '2024-11-23', status: 'failed', method: 'card' },
  { id: 'TXN006', studentName: 'Lisa Anderson', studentId: 'STU006', type: 'tuition', amount: 2500, date: '2024-11-23', status: 'completed', method: 'online' },
  { id: 'TXN007', studentName: 'Robert Taylor', studentId: 'STU007', type: 'misc', amount: 75, date: '2024-11-22', status: 'refunded', method: 'card' },
];

const pendingPayments: PendingPayment[] = [
  { id: 'PND001', studentName: 'David Miller', studentId: 'STU008', amount: 2500, dueDate: '2024-11-20', overdueDays: 6, feeType: 'Tuition Fee' },
  { id: 'PND002', studentName: 'Jennifer White', studentId: 'STU009', amount: 450, dueDate: '2024-11-22', overdueDays: 4, feeType: 'Transport Fee' },
  { id: 'PND003', studentName: 'Chris Martin', studentId: 'STU010', amount: 300, dueDate: '2024-11-24', overdueDays: 2, feeType: 'Lab Fee' },
  { id: 'PND004', studentName: 'Amanda Lee', studentId: 'STU011', amount: 150, dueDate: '2024-11-25', overdueDays: 1, feeType: 'Library Fee' },
  { id: 'PND005', studentName: 'Kevin Harris', studentId: 'STU012', amount: 2500, dueDate: '2024-11-26', overdueDays: 0, feeType: 'Tuition Fee' },
];

const expenseCategories: ExpenseCategory[] = [
  { category: 'Salaries', amount: 125000, percentage: 45, color: 'bg-[#9a9df7]' },
  { category: 'Infrastructure', amount: 55000, percentage: 20, color: 'bg-blue-500' },
  { category: 'Utilities', amount: 27500, percentage: 10, color: 'bg-green-500' },
  { category: 'Supplies', amount: 22000, percentage: 8, color: 'bg-yellow-500' },
  { category: 'Maintenance', amount: 19250, percentage: 7, color: 'bg-orange-500' },
  { category: 'Others', amount: 27500, percentage: 10, color: 'bg-gray-400' },
];

const monthlyRevenue = [
  { month: 'Jan', income: 85000, expense: 62000 },
  { month: 'Feb', income: 92000, expense: 58000 },
  { month: 'Mar', income: 78000, expense: 65000 },
  { month: 'Apr', income: 95000, expense: 70000 },
  { month: 'May', income: 88000, expense: 61000 },
  { month: 'Jun', income: 102000, expense: 72000 },
  { month: 'Jul', income: 75000, expense: 55000 },
  { month: 'Aug', income: 110000, expense: 68000 },
  { month: 'Sep', income: 98000, expense: 71000 },
  { month: 'Oct', income: 105000, expense: 74000 },
  { month: 'Nov', income: 115000, expense: 76000 },
];

const Finance = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [currentDate, setCurrentDate] = useState(new Date());

  const financeSummary: FinanceSummary[] = [
    { label: 'Total Revenue', value: 1143000, change: 12.5, trend: 'up', icon: <DollarSign className="w-6 h-6" />, color: 'bg-green-500' },
    { label: 'Total Expenses', value: 732000, change: 8.3, trend: 'up', icon: <CreditCard className="w-6 h-6" />, color: 'bg-red-500' },
    { label: 'Net Profit', value: 411000, change: 18.2, trend: 'up', icon: <TrendingUp className="w-6 h-6" />, color: 'bg-[#9a9df7]' },
    { label: 'Pending Dues', value: 45600, change: -5.4, trend: 'down', icon: <Clock className="w-6 h-6" />, color: 'bg-orange-500' },
  ];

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Completed</span>;
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full flex items-center gap-1"><Clock className="w-3 h-3" /> Pending</span>;
      case 'failed':
        return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full flex items-center gap-1"><XCircle className="w-3 h-3" /> Failed</span>;
      case 'refunded':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full flex items-center gap-1"><Receipt className="w-3 h-3" /> Refunded</span>;
      default:
        return null;
    }
  };

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'card': return <CreditCard className="w-4 h-4 text-blue-500" />;
      case 'bank': return <Building className="w-4 h-4 text-green-500" />;
      case 'cash': return <Wallet className="w-4 h-4 text-yellow-600" />;
      case 'online': return <DollarSign className="w-4 h-4 text-purple-500" />;
      default: return <DollarSign className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  const maxRevenue = Math.max(...monthlyRevenue.map(d => Math.max(d.income, d.expense)));

  const filteredTransactions = recentTransactions.filter(txn => {
    const matchesSearch = txn.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          txn.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || txn.status === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-gray-900 text-2xl md:text-3xl font-bold">Finance Management</h1>
          <p className="text-gray-600 text-sm md:text-base">Track revenue, expenses, and payments</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white rounded-lg text-sm font-medium hover:from-[#8386f5] hover:to-[#b3b6f9] transition-all"
          >
            <DollarSign className="w-4 h-4" />
            Record Payment
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {financeSummary.map((item, index) => (
          <div key={index} className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl ${item.color} bg-opacity-10 flex items-center justify-center`}>
                <div className={`${item.color === 'bg-green-500' ? 'text-green-500' :
                                  item.color === 'bg-red-500' ? 'text-red-500' :
                                  item.color === 'bg-[#9a9df7]' ? 'text-[#9a9df7]' :
                                  'text-orange-500'}`}>
                  {item.icon}
                </div>
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${item.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                {item.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {Math.abs(item.change)}%
              </div>
            </div>
            <p className="text-gray-500 text-sm mb-1">{item.label}</p>
            <p className="text-gray-900 font-bold text-2xl">{formatCurrency(item.value)}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-gray-900 font-bold text-lg">Revenue vs Expenses</h3>
                <p className="text-gray-500 text-sm">Monthly comparison for current year</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#9a9df7] rounded-sm"></div>
                  <span className="text-sm text-gray-600">Income</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-sm"></div>
                  <span className="text-sm text-gray-600">Expense</span>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between gap-2 h-52 mb-4">
              {monthlyRevenue.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end justify-center h-44">
                    <div
                      className="w-3 bg-[#9a9df7] rounded-t-sm transition-all hover:bg-[#8386f5]"
                      style={{ height: `${(data.income / maxRevenue) * 100}%` }}
                      title={`Income: ${formatCurrency(data.income)}`}
                    ></div>
                    <div
                      className="w-3 bg-red-400 rounded-t-sm transition-all hover:bg-red-500"
                      style={{ height: `${(data.expense / maxRevenue) * 100}%` }}
                      title={`Expense: ${formatCurrency(data.expense)}`}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{data.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-gray-900 font-bold text-lg">Recent Transactions</h3>
                  <p className="text-gray-500 text-sm">Latest payment activities</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Search transactions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent w-48"
                    />
                  </div>
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-[#9a9df7]"
                    title="Filter transactions"
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                    <option value="refunded">Refunded</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Transaction</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Method</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTransactions.map((txn) => (
                    <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{txn.id}</p>
                          <p className="text-xs text-gray-500">{txn.date}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{txn.studentName}</p>
                          <p className="text-xs text-gray-500">{txn.studentId}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600 capitalize">{txn.type}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-gray-900">{formatCurrency(txn.amount)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {getMethodIcon(txn.method)}
                          <span className="text-sm text-gray-600 capitalize">{txn.method}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">{getStatusBadge(txn.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            title="View details"
                            className="p-2 text-gray-500 hover:text-[#9a9df7] hover:bg-[#f0f1fe] rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="Download receipt"
                            className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            title="More options"
                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <MoreVertical className="w-4 h-4" />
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
                View All Transactions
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
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 font-bold text-lg">Expense Breakdown</h3>
              <PiggyBank className="w-5 h-5 text-[#9a9df7]" />
            </div>
            <div className="space-y-3">
              {expenseCategories.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{item.category}</span>
                    <span className="text-sm font-medium text-gray-900">{formatCurrency(item.amount)}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${item.color} h-2 rounded-full`}
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{item.percentage}% of total</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Total Expenses</span>
                <span className="text-lg font-bold text-gray-900">{formatCurrency(276250)}</span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900 font-bold text-lg">Pending Payments</h3>
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                {pendingPayments.length} overdue
              </span>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {pendingPayments.map((payment) => (
                <div key={payment.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{payment.studentName}</p>
                      <p className="text-xs text-gray-500">{payment.studentId}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(payment.amount)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{payment.feeType}</span>
                    {payment.overdueDays > 0 ? (
                      <span className="text-xs text-red-600 font-medium">{payment.overdueDays} days overdue</span>
                    ) : (
                      <span className="text-xs text-yellow-600 font-medium">Due today</span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="mt-2 w-full py-1.5 bg-[#9a9df7] text-white text-xs font-medium rounded-lg hover:bg-[#8386f5] transition-colors"
                  >
                    Send Reminder
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <h3 className="text-gray-900 font-bold text-lg mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Receipt className="w-5 h-5 text-[#9a9df7]" />
                  <span className="text-sm font-medium text-gray-700">Generate Invoice</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium text-gray-700">Bulk Payment Entry</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Financial Report</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>

              <button
                type="button"
                className="w-full flex items-center justify-between p-3 border border-gray-200 hover:border-[#9a9df7] hover:bg-[#f8f8ff] rounded-lg transition-colors"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700">Defaulter List</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] rounded-xl shadow-sm p-4 text-white">
            <h3 className="font-bold text-lg mb-2">Monthly Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Collections</span>
                <span className="font-semibold">$115,000</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Expenses</span>
                <span className="font-semibold">$76,000</span>
              </div>
              <div className="h-px bg-white/20"></div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-white/80">Net Balance</span>
                <span className="font-bold text-lg">$39,000</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Finance
