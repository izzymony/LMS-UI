'use client'
import { useState } from 'react'
import {
  Users,
  BookOpen,
  Clock,
  CheckCircle,
  TrendingUp,
  Calendar,
  Bell,
  ChevronRight,
  GraduationCap,
  ClipboardCheck,
  FileText,
  BarChart3,
  Target,
  Award,
  Zap
} from 'lucide-react'

interface ClassSchedule {
  id: string
  subject: string
  class: string
  time: string
  room: string
  status: 'upcoming' | 'ongoing' | 'completed'
}

interface Activity {
  id: string
  type: 'attendance' | 'grade' | 'material' | 'announcement'
  message: string
  time: string
}

interface Task {
  id: string
  title: string
  dueDate: string
  priority: 'high' | 'medium' | 'low'
  completed: boolean
}

interface ClassPerformance {
  class: string
  avgScore: number
  trend: 'up' | 'down' | 'stable'
  students: number
}

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today')

  const todaySchedule: ClassSchedule[] = [
    { id: '1', subject: 'Mathematics', class: 'Grade 10A', time: '08:00 - 08:45', room: 'Room 101', status: 'completed' },
    { id: '2', subject: 'Mathematics', class: 'Grade 11B', time: '09:00 - 09:45', room: 'Room 102', status: 'completed' },
    { id: '3', subject: 'Mathematics', class: 'Grade 10B', time: '10:00 - 10:45', room: 'Room 101', status: 'ongoing' },
    { id: '4', subject: 'Mathematics', class: 'Grade 12A', time: '11:00 - 11:45', room: 'Room 103', status: 'upcoming' },
    { id: '5', subject: 'Mathematics', class: 'Grade 9A', time: '13:00 - 13:45', room: 'Room 101', status: 'upcoming' },
  ]

  const recentActivity: Activity[] = [
    { id: '1', type: 'attendance', message: 'Marked attendance for Grade 10A', time: '2 hours ago' },
    { id: '2', type: 'material', message: 'Uploaded Trigonometry Notes for Grade 11B', time: '3 hours ago' },
    { id: '3', type: 'grade', message: 'Graded 25 assignments for Grade 10B', time: 'Yesterday' },
    { id: '4', type: 'announcement', message: 'Posted exam schedule announcement', time: 'Yesterday' },
    { id: '5', type: 'attendance', message: 'Marked attendance for Grade 12A', time: '2 days ago' },
  ]

  const pendingTasks: Task[] = [
    { id: '1', title: 'Grade Math Quiz - Grade 10A', dueDate: 'Today', priority: 'high', completed: false },
    { id: '2', title: 'Prepare lesson plan for next week', dueDate: 'Tomorrow', priority: 'medium', completed: false },
    { id: '3', title: 'Submit monthly attendance report', dueDate: 'Nov 30', priority: 'high', completed: false },
    { id: '4', title: 'Review student project submissions', dueDate: 'Dec 2', priority: 'low', completed: false },
  ]

  const classPerformance: ClassPerformance[] = [
    { class: 'Grade 10A', avgScore: 85, trend: 'up', students: 32 },
    { class: 'Grade 10B', avgScore: 78, trend: 'stable', students: 30 },
    { class: 'Grade 11B', avgScore: 82, trend: 'up', students: 28 },
    { class: 'Grade 12A', avgScore: 88, trend: 'down', students: 25 },
    { class: 'Grade 9A', avgScore: 75, trend: 'up', students: 35 },
  ]

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'attendance': return ClipboardCheck
      case 'grade': return Award
      case 'material': return FileText
      case 'announcement': return Bell
      default: return Bell
    }
  }

  const getActivityColor = (type: Activity['type']) => {
    switch (type) {
      case 'attendance': return 'bg-green-100 text-green-600'
      case 'grade': return 'bg-purple-100 text-purple-600'
      case 'material': return 'bg-blue-100 text-blue-600'
      case 'announcement': return 'bg-yellow-100 text-yellow-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-600'
      case 'medium': return 'bg-yellow-100 text-yellow-600'
      case 'low': return 'bg-green-100 text-green-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const getStatusColor = (status: ClassSchedule['status']) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-600'
      case 'ongoing': return 'bg-[#653dd0] text-white'
      case 'upcoming': return 'bg-gray-100 text-gray-600'
      default: return 'bg-gray-100 text-gray-600'
    }
  }

  const getTrendIcon = (trend: ClassPerformance['trend']) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down': return <TrendingUp className="w-4 h-4 text-red-500 rotate-180" />
      case 'stable': return <div className="w-4 h-0.5 bg-gray-400 rounded" />
      default: return null
    }
  }

  const completedClasses = todaySchedule.filter(c => c.status === 'completed').length
  const ongoingClass = todaySchedule.find(c => c.status === 'ongoing')

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-[#653dd0] to-[#8b6ce0] rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Good Morning, John mayor</h1>
            <p className="text-white/80 mt-1">Here&apos;s what&apos;s happening with your classes today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <p className="text-sm text-white/80">Today&apos;s Date</p>
              <p className="font-semibold">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-[#653dd0]/10 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#653dd0]" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">Today</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{todaySchedule.length}</p>
          <p className="text-sm text-gray-500">Classes Scheduled</p>
          <p className="text-xs text-gray-400 mt-1">{completedClasses} completed</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full">Total</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">150</p>
          <p className="text-sm text-gray-500">Total Students</p>
          <p className="text-xs text-gray-400 mt-1">Across 5 classes</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">+2.5%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">94.2%</p>
          <p className="text-sm text-gray-500">Attendance Rate</p>
          <p className="text-xs text-gray-400 mt-1">This week</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xs font-medium text-orange-600 bg-orange-100 px-2 py-1 rounded-full">Pending</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{pendingTasks.filter(t => !t.completed).length}</p>
          <p className="text-sm text-gray-500">Pending Tasks</p>
          <p className="text-xs text-gray-400 mt-1">{pendingTasks.filter(t => t.priority === 'high').length} high priority</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-gray-200 rounded-xl p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-[#653dd0] hover:bg-[#653dd0]/5 transition-all group">
            <div className="w-12 h-12 bg-[#653dd0]/10 rounded-xl flex items-center justify-center group-hover:bg-[#653dd0] transition-colors">
              <ClipboardCheck className="w-6 h-6 text-[#653dd0] group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-medium text-gray-700">Take Attendance</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-[#653dd0] hover:bg-[#653dd0]/5 transition-all group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-[#653dd0] transition-colors">
              <BookOpen className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-medium text-gray-700">Upload Material</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-[#653dd0] hover:bg-[#653dd0]/5 transition-all group">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-[#653dd0] transition-colors">
              <Award className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-medium text-gray-700">Enter Grades</span>
          </button>

          <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-[#653dd0] hover:bg-[#653dd0]/5 transition-all group">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center group-hover:bg-[#653dd0] transition-colors">
              <GraduationCap className="w-6 h-6 text-yellow-600 group-hover:text-white transition-colors" />
            </div>
            <span className="text-sm font-medium text-gray-700">View Students</span>
          </button>
        </div>
      </div>

      {/* Current Class Alert */}
      {ongoingClass && (
        <div className="bg-[#653dd0]/5 border border-[#653dd0]/20 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 bg-[#653dd0] rounded-xl flex items-center justify-center animate-pulse">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-[#653dd0] font-medium">Currently Teaching</p>
            <p className="text-gray-900 font-semibold">{ongoingClass.subject} - {ongoingClass.class}</p>
            <p className="text-sm text-gray-500">{ongoingClass.time} • {ongoingClass.room}</p>
          </div>
          <button className="px-4 py-2 bg-[#653dd0] text-white rounded-lg hover:bg-[#5432b3] transition-colors text-sm font-medium">
            Mark Attendance
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#653dd0]" />
              <h2 className="text-lg font-semibold text-gray-900">Today&apos;s Schedule</h2>
            </div>
            <button className="text-[#653dd0] text-sm font-medium hover:underline flex items-center gap-1">
              View Full Schedule <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="p-5 space-y-3">
            {todaySchedule.map((schedule) => (
              <div
                key={schedule.id}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                  schedule.status === 'ongoing'
                    ? 'border-[#653dd0] bg-[#653dd0]/5'
                    : 'border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <div className="hidden sm:block text-center min-w-[80px]">
                  <p className="text-sm font-medium text-gray-900">{schedule.time.split(' - ')[0]}</p>
                  <p className="text-xs text-gray-400">{schedule.time.split(' - ')[1]}</p>
                </div>
                <div className="w-1 h-12 bg-[#653dd0] rounded-full hidden sm:block"></div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{schedule.subject}</p>
                  <p className="text-sm text-gray-500">{schedule.class} • {schedule.room}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(schedule.status)}`}>
                  {schedule.status.charAt(0).toUpperCase() + schedule.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white border border-gray-200 rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-orange-500" />
              <h2 className="text-lg font-semibold text-gray-900">Pending Tasks</h2>
            </div>
            <span className="bg-orange-100 text-orange-600 text-xs font-medium px-2 py-1 rounded-full">
              {pendingTasks.filter(t => !t.completed).length} pending
            </span>
          </div>
          <div className="p-5 space-y-3">
            {pendingTasks.map((task) => (
              <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <input aria-label='gf'
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => {}}
                  className="mt-1 w-4 h-4 text-[#653dd0] border-gray-300 rounded focus:ring-[#653dd0]"
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{task.dueDate}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <button className="w-full mt-2 text-center text-sm text-[#653dd0] font-medium py-2 hover:bg-[#653dd0]/5 rounded-lg transition-colors">
              + Add New Task
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Performance */}
        <div className="bg-white border border-gray-200 rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 className="w-5 h-5 text-[#653dd0]" />
              <h2 className="text-lg font-semibold text-gray-900">Class Performance</h2>
            </div>
            <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
              {(['today', 'week', 'month'] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                    selectedPeriod === period
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="p-5 space-y-4">
            {classPerformance.map((perf) => (
              <div key={perf.class} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900">{perf.class}</p>
                    <div className="flex items-center gap-2">
                      {getTrendIcon(perf.trend)}
                      <span className="text-sm font-semibold text-gray-900">{perf.avgScore}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#653dd0] to-[#8b6ce0] rounded-full transition-all"
                      style={{ width: `${perf.avgScore}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{perf.students} students</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white border border-gray-200 rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-[#653dd0]" />
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
            <button className="text-[#653dd0] text-sm font-medium hover:underline">
              View All
            </button>
          </div>
          <div className="p-5 space-y-4">
            {recentActivity.map((activity) => {
              const Icon = getActivityIcon(activity.type)
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${getActivityColor(activity.type)}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
