'use client'
import { useState } from 'react';
import { TrendingUp, TrendingDown, Award, Target, BookOpen, Clock, Calendar, BarChart3 } from 'lucide-react';
import {Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function PerformanceAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('semester');

  // Mock data for charts
  const monthlyProgress = [
    { month: 'Jan', average: 78, target: 80 },
    { month: 'Feb', average: 82, target: 80 },
    { month: 'Mar', average: 85, target: 80 },
    { month: 'Apr', average: 83, target: 80 },
    { month: 'May', average: 88, target: 85 },
    { month: 'Jun', average: 90, target: 85 },
  ];

  const subjectPerformance = [
    { subject: 'Math', current: 92, previous: 88, target: 90 },
    { subject: 'Physics', current: 89, previous: 85, target: 85 },
    { subject: 'Chemistry', current: 86, previous: 84, target: 85 },
    { subject: 'English', current: 91, previous: 89, target: 88 },
    { subject: 'CS', current: 95, previous: 92, target: 90 },
    { subject: 'PE', current: 88, previous: 86, target: 85 },
  ];

  const skillsRadar = [
    { skill: 'Problem Solving', score: 92 },
    { skill: 'Critical Thinking', score: 88 },
    { skill: 'Creativity', score: 85 },
    { skill: 'Communication', score: 90 },
    { skill: 'Teamwork', score: 87 },
    { skill: 'Leadership', score: 83 },
  ];

  const attendanceData = [
    { week: 'Week 1', present: 5, total: 5 },
    { week: 'Week 2', present: 5, total: 5 },
    { week: 'Week 3', present: 4, total: 5 },
    { week: 'Week 4', present: 5, total: 5 },
    { week: 'Week 5', present: 5, total: 5 },
    { week: 'Week 6', present: 5, total: 5 },
  ];

  const stats = [
    {
      title: 'Overall Average',
      value: '90.2%',
      change: '+5.2%',
      trend: 'up',
      icon: Award,
      color: 'blue',
    },
    {
      title: 'Class Rank',
      value: '#3',
      change: '+2 positions',
      trend: 'up',
      icon: Target,
      color: 'green',
    },
    {
      title: 'Attendance Rate',
      value: '96%',
      change: '+2%',
      trend: 'up',
      icon: Calendar,
      color: 'purple',
    },
    {
      title: 'Study Hours',
      value: '24hrs',
      change: '+4hrs',
      trend: 'up',
      icon: Clock,
      color: 'orange',
    },
  ];

  const recentAchievements = [
    { title: 'Perfect Score in Mathematics', date: 'Nov 20, 2024', badge: 'gold' },
    { title: 'Top 3 in Class Performance', date: 'Nov 15, 2024', badge: 'silver' },
    { title: 'Excellent Attendance Award', date: 'Nov 10, 2024', badge: 'bronze' },
  ];

  const upcomingTests = [
    { subject: 'Physics', date: 'Nov 28, 2024', type: 'Final Exam', preparation: 85 },
    { subject: 'Chemistry', date: 'Nov 30, 2024', type: 'Unit Test', preparation: 70 },
    { subject: 'Mathematics', date: 'Dec 2, 2024', type: 'Quiz', preparation: 90 },
  ];

  return (
    <div className="space-y-6 px-4 md:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-gray-900 mb-1 text-2xl md:text-3xl font-bold">Performance Analytics</h2>
          <p className="text-gray-600 text-sm md:text-base">Track your academic progress and achievements</p>
        </div>
        <select
          value={selectedPeriod}
          onChange={(e) => setSelectedPeriod(e.target.value)}
          className="px-4 py-2 text-gray-900 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          title="Select time period"
          aria-label="Select time period for performance analytics"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="semester">This Semester</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg bg-${stat.color}-100 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
              <p className="text-gray-900 text-2xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-gray-900 text-lg font-semibold">Monthly Progress</h3>
              <p className="text-gray-600 text-sm">Average scores over time</p>
            </div>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={monthlyProgress}>
              <defs>
                <linearGradient id="colorAverage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area type="monotone" dataKey="average" stroke="#3b82f6" strokeWidth={2} fill="url(#colorAverage)" name="Average Score" />
              <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Performance Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-gray-900 text-lg font-semibold">Subject Performance</h3>
              <p className="text-gray-600 text-sm">Current vs Previous term</p>
            </div>
            <BookOpen className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={subjectPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="subject" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="previous" fill="#94a3b8" name="Previous Term" radius={[4, 4, 0, 0]} />
              <Bar dataKey="current" fill="#3b82f6" name="Current Term" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Skills Radar Chart */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="mb-6">
            <h3 className="text-gray-900 text-lg font-semibold">Skills Assessment</h3>
            <p className="text-gray-600 text-sm">Your strengths across key areas</p>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={skillsRadar}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="skill" stroke="#6b7280" style={{ fontSize: '11px' }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" style={{ fontSize: '11px' }} />
              <Radar name="Skills" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.5} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '12px'
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Achievements & Upcoming Tests */}
        <div className="space-y-6">
          {/* Recent Achievements */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5 text-yellow-500" />
              <h3 className="text-gray-900 text-lg font-semibold">Recent Achievements</h3>
            </div>
            <div className="space-y-3">
              {recentAchievements.map((achievement, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    achievement.badge === 'gold' ? 'bg-yellow-100' :
                    achievement.badge === 'silver' ? 'bg-gray-200' :
                    'bg-orange-100'
                  }`}>
                    <Award className={`w-4 h-4 ${
                      achievement.badge === 'gold' ? 'text-yellow-600' :
                      achievement.badge === 'silver' ? 'text-gray-600' :
                      'text-orange-600'
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 text-sm font-medium">{achievement.title}</p>
                    <p className="text-gray-500 text-xs">{achievement.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Tests */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-blue-500" />
              <h3 className="text-gray-900 text-lg font-semibold">Upcoming Tests</h3>
            </div>
            <div className="space-y-3">
              {upcomingTests.map((test, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-gray-900 text-sm font-semibold">{test.subject}</p>
                      <p className="text-gray-500 text-xs">{test.date} &quot; {test.type}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-600">Preparation</span>
                      <span className="text-gray-900 font-medium">{test.preparation}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          test.preparation >= 80 ? 'bg-green-500' :
                          test.preparation >= 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${test.preparation}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Overview */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900 text-lg font-semibold">Attendance Overview</h3>
            <p className="text-gray-600 text-sm">Weekly attendance tracking</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">96%</p>
            <p className="text-xs text-gray-500">Overall Rate</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={attendanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="week" stroke="#6b7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} domain={[0, 5]} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Bar dataKey="present" fill="#10b981" name="Days Present" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
