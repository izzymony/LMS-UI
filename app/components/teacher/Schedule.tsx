'use client'
import React, { useState } from 'react'
import {
  Calendar,
  Clock,
  BookOpen,
  Coffee,
  Users,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Plus,
  Edit3,
  Trash2,
  X,
  Bell,
  AlertCircle
} from 'lucide-react'

interface Period {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  type: 'class' | 'break' | 'lunch' | 'free';
  subject?: string;
  class?: string;
  room?: string;
  day: string;
}

interface ScheduleEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'meeting' | 'exam' | 'event' | 'deadline';
  description?: string;
}

const Schedule = () => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [currentWeek, setCurrentWeek] = useState(0);
  const [showAddPeriodModal, setShowAddPeriodModal] = useState(false);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingPeriod, setEditingPeriod] = useState<Period | null>(null);

  const [periods, setPeriods] = useState<Period[]>([
    { id: '1', name: 'Period 1', startTime: '08:00', endTime: '08:45', type: 'class', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', day: 'Monday' },
    { id: '2', name: 'Period 2', startTime: '08:50', endTime: '09:35', type: 'class', subject: 'Mathematics', class: 'Grade 11-B', room: 'Room 102', day: 'Monday' },
    { id: '3', name: 'Short Break', startTime: '09:35', endTime: '09:50', type: 'break', day: 'Monday' },
    { id: '4', name: 'Period 3', startTime: '09:50', endTime: '10:35', type: 'class', subject: 'Advanced Algebra', class: 'Grade 12-A', room: 'Room 103', day: 'Monday' },
    { id: '5', name: 'Period 4', startTime: '10:40', endTime: '11:25', type: 'free', day: 'Monday' },
    { id: '6', name: 'Lunch Break', startTime: '11:25', endTime: '12:10', type: 'lunch', day: 'Monday' },
    { id: '7', name: 'Period 5', startTime: '12:10', endTime: '12:55', type: 'class', subject: 'Calculus', class: 'Grade 12-B', room: 'Room 104', day: 'Monday' },
    { id: '8', name: 'Period 6', startTime: '13:00', endTime: '13:45', type: 'class', subject: 'Geometry', class: 'Grade 10-B', room: 'Room 101', day: 'Monday' },
    { id: '9', name: 'Period 7', startTime: '13:50', endTime: '14:35', type: 'class', subject: 'Statistics', class: 'Grade 11-A', room: 'Room 102', day: 'Monday' },

    // Tuesday
    { id: '10', name: 'Period 1', startTime: '08:00', endTime: '08:45', type: 'class', subject: 'Calculus', class: 'Grade 12-B', room: 'Room 104', day: 'Tuesday' },
    { id: '11', name: 'Period 2', startTime: '08:50', endTime: '09:35', type: 'free', day: 'Tuesday' },
    { id: '12', name: 'Short Break', startTime: '09:35', endTime: '09:50', type: 'break', day: 'Tuesday' },
    { id: '13', name: 'Period 3', startTime: '09:50', endTime: '10:35', type: 'class', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', day: 'Tuesday' },
    { id: '14', name: 'Period 4', startTime: '10:40', endTime: '11:25', type: 'class', subject: 'Geometry', class: 'Grade 10-B', room: 'Room 101', day: 'Tuesday' },
    { id: '15', name: 'Lunch Break', startTime: '11:25', endTime: '12:10', type: 'lunch', day: 'Tuesday' },
    { id: '16', name: 'Period 5', startTime: '12:10', endTime: '12:55', type: 'class', subject: 'Statistics', class: 'Grade 11-A', room: 'Room 102', day: 'Tuesday' },
    { id: '17', name: 'Period 6', startTime: '13:00', endTime: '13:45', type: 'class', subject: 'Advanced Algebra', class: 'Grade 12-A', room: 'Room 103', day: 'Tuesday' },
    { id: '18', name: 'Period 7', startTime: '13:50', endTime: '14:35', type: 'class', subject: 'Mathematics', class: 'Grade 11-B', room: 'Room 102', day: 'Tuesday' },

    // Wednesday
    { id: '19', name: 'Period 1', startTime: '08:00', endTime: '08:45', type: 'class', subject: 'Statistics', class: 'Grade 11-A', room: 'Room 102', day: 'Wednesday' },
    { id: '20', name: 'Period 2', startTime: '08:50', endTime: '09:35', type: 'class', subject: 'Calculus', class: 'Grade 12-B', room: 'Room 104', day: 'Wednesday' },
    { id: '21', name: 'Short Break', startTime: '09:35', endTime: '09:50', type: 'break', day: 'Wednesday' },
    { id: '22', name: 'Period 3', startTime: '09:50', endTime: '10:35', type: 'free', day: 'Wednesday' },
    { id: '23', name: 'Period 4', startTime: '10:40', endTime: '11:25', type: 'class', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', day: 'Wednesday' },
    { id: '24', name: 'Lunch Break', startTime: '11:25', endTime: '12:10', type: 'lunch', day: 'Wednesday' },
    { id: '25', name: 'Period 5', startTime: '12:10', endTime: '12:55', type: 'class', subject: 'Geometry', class: 'Grade 10-B', room: 'Room 101', day: 'Wednesday' },
    { id: '26', name: 'Period 6', startTime: '13:00', endTime: '13:45', type: 'class', subject: 'Advanced Algebra', class: 'Grade 12-A', room: 'Room 103', day: 'Wednesday' },
    { id: '27', name: 'Period 7', startTime: '13:50', endTime: '14:35', type: 'class', subject: 'Mathematics', class: 'Grade 11-B', room: 'Room 102', day: 'Wednesday' },

    // Thursday
    { id: '28', name: 'Period 1', startTime: '08:00', endTime: '08:45', type: 'class', subject: 'Mathematics', class: 'Grade 11-B', room: 'Room 102', day: 'Thursday' },
    { id: '29', name: 'Period 2', startTime: '08:50', endTime: '09:35', type: 'class', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', day: 'Thursday' },
    { id: '30', name: 'Short Break', startTime: '09:35', endTime: '09:50', type: 'break', day: 'Thursday' },
    { id: '31', name: 'Period 3', startTime: '09:50', endTime: '10:35', type: 'class', subject: 'Geometry', class: 'Grade 10-B', room: 'Room 101', day: 'Thursday' },
    { id: '32', name: 'Period 4', startTime: '10:40', endTime: '11:25', type: 'class', subject: 'Statistics', class: 'Grade 11-A', room: 'Room 102', day: 'Thursday' },
    { id: '33', name: 'Lunch Break', startTime: '11:25', endTime: '12:10', type: 'lunch', day: 'Thursday' },
    { id: '34', name: 'Period 5', startTime: '12:10', endTime: '12:55', type: 'free', day: 'Thursday' },
    { id: '35', name: 'Period 6', startTime: '13:00', endTime: '13:45', type: 'class', subject: 'Calculus', class: 'Grade 12-B', room: 'Room 104', day: 'Thursday' },
    { id: '36', name: 'Period 7', startTime: '13:50', endTime: '14:35', type: 'class', subject: 'Advanced Algebra', class: 'Grade 12-A', room: 'Room 103', day: 'Thursday' },

    // Friday
    { id: '37', name: 'Period 1', startTime: '08:00', endTime: '08:45', type: 'class', subject: 'Advanced Algebra', class: 'Grade 12-A', room: 'Room 103', day: 'Friday' },
    { id: '38', name: 'Period 2', startTime: '08:50', endTime: '09:35', type: 'class', subject: 'Calculus', class: 'Grade 12-B', room: 'Room 104', day: 'Friday' },
    { id: '39', name: 'Short Break', startTime: '09:35', endTime: '09:50', type: 'break', day: 'Friday' },
    { id: '40', name: 'Period 3', startTime: '09:50', endTime: '10:35', type: 'class', subject: 'Mathematics', class: 'Grade 10-A', room: 'Room 101', day: 'Friday' },
    { id: '41', name: 'Period 4', startTime: '10:40', endTime: '11:25', type: 'class', subject: 'Mathematics', class: 'Grade 11-B', room: 'Room 102', day: 'Friday' },
    { id: '42', name: 'Lunch Break', startTime: '11:25', endTime: '12:10', type: 'lunch', day: 'Friday' },
    { id: '43', name: 'Period 5', startTime: '12:10', endTime: '12:55', type: 'class', subject: 'Geometry', class: 'Grade 10-B', room: 'Room 101', day: 'Friday' },
    { id: '44', name: 'Period 6', startTime: '13:00', endTime: '13:45', type: 'class', subject: 'Statistics', class: 'Grade 11-A', room: 'Room 102', day: 'Friday' },
    { id: '45', name: 'Period 7', startTime: '13:50', endTime: '14:35', type: 'free', day: 'Friday' },
  ]);

  const [upcomingEvents] = useState<ScheduleEvent[]>([
    { id: '1', title: 'Staff Meeting', date: '2024-11-28', time: '15:00', type: 'meeting', description: 'Monthly staff meeting in conference room' },
    { id: '2', title: 'Grade 12 Final Exam', date: '2024-12-05', time: '09:00', type: 'exam', description: 'Mathematics final examination' },
    { id: '3', title: 'Parent-Teacher Conference', date: '2024-12-10', time: '14:00', type: 'event', description: 'Meet with parents to discuss student progress' },
    { id: '4', title: 'Grade Submission Deadline', date: '2024-12-15', time: '23:59', type: 'deadline', description: 'Submit all grades for semester' },
  ]);

  const [periodForm, setPeriodForm] = useState({
    name: '',
    startTime: '08:00',
    endTime: '08:45',
    type: 'class' as Period['type'],
    subject: '',
    class: '',
    room: '',
    day: 'Monday'
  });

  const resetPeriodForm = () => {
    setPeriodForm({
      name: '',
      startTime: '08:00',
      endTime: '08:45',
      type: 'class',
      subject: '',
      class: '',
      room: '',
      day: selectedDay
    });
  };

  const generateId = () => {
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(2, 9);
    return `period-${timestamp}-${randomStr}`;
  };

  const handleAddPeriod = () => {
    const newPeriod: Period = {
      id: generateId(),
      ...periodForm
    };
    setPeriods(prev => [...prev, newPeriod]);
    setShowAddPeriodModal(false);
    resetPeriodForm();
  };

  const handleEditPeriod = () => {
    if (!editingPeriod) return;
    setPeriods(prev => prev.map(p =>
      p.id === editingPeriod.id ? { ...periodForm, id: editingPeriod.id } : p
    ));
    setEditingPeriod(null);
    setShowAddPeriodModal(false);
    resetPeriodForm();
  };

  const handleDeletePeriod = (id: string) => {
    setPeriods(prev => prev.filter(p => p.id !== id));
  };

  const openEditModal = (period: Period) => {
    setEditingPeriod(period);
    setPeriodForm({
      name: period.name,
      startTime: period.startTime,
      endTime: period.endTime,
      type: period.type,
      subject: period.subject || '',
      class: period.class || '',
      room: period.room || '',
      day: period.day
    });
    setShowAddPeriodModal(true);
  };

  const filteredPeriods = periods.filter(p => p.day === selectedDay).sort((a, b) =>
    a.startTime.localeCompare(b.startTime)
  );

  const getPeriodTypeStyles = (type: Period['type']) => {
    switch (type) {
      case 'class':
        return 'bg-[#653dd0] text-white';
      case 'break':
        return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'lunch':
        return 'bg-green-100 text-green-800 border border-green-200';
      case 'free':
        return 'bg-gray-100 text-gray-600 border border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPeriodIcon = (type: Period['type']) => {
    switch (type) {
      case 'class':
        return <BookOpen className="w-5 h-5" />;
      case 'break':
        return <Coffee className="w-5 h-5" />;
      case 'lunch':
        return <Coffee className="w-5 h-5" />;
      case 'free':
        return <Clock className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getEventTypeStyles = (type: ScheduleEvent['type']) => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 text-blue-800';
      case 'exam':
        return 'bg-red-100 text-red-800';
      case 'event':
        return 'bg-purple-100 text-purple-800';
      case 'deadline':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate stats
  const todayClasses = filteredPeriods.filter(p => p.type === 'class').length;
  const totalClassesWeek = periods.filter(p => p.type === 'class').length;
  const freePeriodsToday = filteredPeriods.filter(p => p.type === 'free').length;
  const uniqueClasses = [...new Set(periods.filter(p => p.class).map(p => p.class))].length;

  const getWeekDates = () => {
    const today = new Date();
    const monday = new Date(today);
    monday.setDate(today.getDate() - today.getDay() + 1 + (currentWeek * 7));

    return days.map((day, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return {
        day,
        date: date.getDate(),
        month: date.toLocaleString('default', { month: 'short' }),
        isToday: date.toDateString() === today.toDateString()
      };
    });
  };

  const weekDates = getWeekDates();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Schedule Management</h1>
          <p className="text-gray-600 mt-1">Manage your classes, periods, and breaks</p>
        </div>
        <button
          onClick={() => {
            resetPeriodForm();
            setEditingPeriod(null);
            setShowAddPeriodModal(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#653dd0] text-white rounded-lg hover:bg-[#5632b3] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Period
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-[#653dd0]/10 rounded-xl flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-[#653dd0]" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Today&apos;s Classes</p>
            <p className="text-xl font-bold text-gray-900">{todayClasses}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
            <Calendar className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Weekly Classes</p>
            <p className="text-xl font-bold text-gray-900">{totalClassesWeek}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Free Periods Today</p>
            <p className="text-xl font-bold text-gray-900">{freePeriodsToday}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-gray-500 text-sm">Assigned Classes</p>
            <p className="text-xl font-bold text-gray-900">{uniqueClasses}</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Schedule Column - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Week Navigation */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <button
                title="Previous week"
                onClick={() => setCurrentWeek(prev => prev - 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-lg font-semibold text-gray-900">
                {currentWeek === 0 ? 'This Week' : currentWeek > 0 ? `${currentWeek} Week(s) Ahead` : `${Math.abs(currentWeek)} Week(s) Ago`}
              </h2>
              <button
                title="Next week"
                onClick={() => setCurrentWeek(prev => prev + 1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Day Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {weekDates.map(({ day, date, month, isToday }) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`flex-1 min-w-[80px] px-3 py-3 rounded-xl text-center transition-all ${
                    selectedDay === day
                      ? 'bg-[#653dd0] text-white shadow-md'
                      : isToday
                      ? 'bg-[#653dd0]/10 text-[#653dd0] border-2 border-[#653dd0]'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <p className="text-xs font-medium">{day.slice(0, 3)}</p>
                  <p className="text-lg font-bold">{date}</p>
                  <p className="text-xs">{month}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Schedule Timeline */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">{selectedDay}&apos;s Schedule</h3>

            {filteredPeriods.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No periods scheduled for {selectedDay}</p>
                <button
                  onClick={() => {
                    setPeriodForm(prev => ({ ...prev, day: selectedDay }));
                    setShowAddPeriodModal(true);
                  }}
                  className="mt-4 text-[#653dd0] hover:underline"
                >
                  Add a period
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredPeriods.map((period, index) => (
                  <div
                    key={period.id}
                    className={`relative flex items-stretch gap-4 ${
                      index !== filteredPeriods.length - 1 ? 'pb-3' : ''
                    }`}
                  >
                    {/* Timeline */}
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full ${
                        period.type === 'class' ? 'bg-[#653dd0]' :
                        period.type === 'break' ? 'bg-amber-400' :
                        period.type === 'lunch' ? 'bg-green-400' : 'bg-gray-300'
                      }`} />
                      {index !== filteredPeriods.length - 1 && (
                        <div className="w-0.5 flex-1 bg-gray-200 mt-1" />
                      )}
                    </div>

                    {/* Period Card */}
                    <div className={`flex-1 rounded-xl p-4 ${getPeriodTypeStyles(period.type)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          {getPeriodIcon(period.type)}
                          <div>
                            <h4 className="font-semibold">{period.name}</h4>
                            <p className="text-sm opacity-80">
                              {period.startTime} - {period.endTime}
                            </p>
                          </div>
                        </div>

                        {period.type === 'class' && (
                          <div className="flex gap-2">
                            <button
                              title="Edit period"
                              onClick={() => openEditModal(period)}
                              className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              title="Delete period"
                              onClick={() => handleDeletePeriod(period.id)}
                              className="p-1.5 bg-white/20 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>

                      {period.type === 'class' && (
                        <div className="mt-3 flex flex-wrap gap-3 text-sm">
                          {period.subject && (
                            <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-md">
                              <BookOpen className="w-3.5 h-3.5" />
                              {period.subject}
                            </span>
                          )}
                          {period.class && (
                            <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-md">
                              <Users className="w-3.5 h-3.5" />
                              {period.class}
                            </span>
                          )}
                          {period.room && (
                            <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-md">
                              <MapPin className="w-3.5 h-3.5" />
                              {period.room}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar - Events and Reminders */}
        <div className="space-y-6">
          {/* Today's Summary */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-[#653dd0]" />
              Today&apos;s Summary
            </h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">First Class</span>
                <span className="font-medium text-gray-900">
                  {filteredPeriods.find(p => p.type === 'class')?.startTime || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Last Class</span>
                <span className="font-medium text-gray-900">
                  {filteredPeriods.filter(p => p.type === 'class').slice(-1)[0]?.endTime || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600">Lunch Break</span>
                <span className="font-medium text-gray-900">
                  {filteredPeriods.find(p => p.type === 'lunch')?.startTime || 'N/A'}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-gray-600">Total Teaching Hours</span>
                <span className="font-medium text-gray-900">
                  {(todayClasses * 45 / 60).toFixed(1)}h
                </span>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Upcoming Events
              </h3>
              <button
                onClick={() => setShowEventModal(true)}
                className="text-[#653dd0] text-sm hover:underline"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {upcomingEvents.slice(0, 4).map(event => (
                <div
                  key={event.id}
                  className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">{event.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(event.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric'
                        })} at {event.time}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeStyles(event.type)}`}>
                      {event.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-3">
                <Calendar className="w-5 h-5 text-[#653dd0]" />
                <span className="text-gray-700">Export Weekly Schedule</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#653dd0]" />
                <span className="text-gray-700">Set Reminders</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-3">
                <Users className="w-5 h-5 text-[#653dd0]" />
                <span className="text-gray-700">Request Substitution</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Period Modal */}
      {showAddPeriodModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingPeriod ? 'Edit Period' : 'Add New Period'}
              </h2>
              <button
                title="Close modal"
                onClick={() => {
                  setShowAddPeriodModal(false);
                  setEditingPeriod(null);
                  resetPeriodForm();
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Period Name</label>
                <input
                  type="text"
                  aria-label="Period name"
                  value={periodForm.name}
                  onChange={(e) => setPeriodForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Period 1"
                  className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
                <select
                  aria-label="Select day"
                  value={periodForm.day}
                  onChange={(e) => setPeriodForm(prev => ({ ...prev, day: e.target.value }))}
                  className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                >
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                  <input
                    type="time"
                    aria-label="Start time"
                    value={periodForm.startTime}
                    onChange={(e) => setPeriodForm(prev => ({ ...prev, startTime: e.target.value }))}
                    className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                  <input
                    type="time"
                    aria-label="End time"
                    value={periodForm.endTime}
                    onChange={(e) => setPeriodForm(prev => ({ ...prev, endTime: e.target.value }))}
                    className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  aria-label="Period type"
                  value={periodForm.type}
                  onChange={(e) => setPeriodForm(prev => ({ ...prev, type: e.target.value as Period['type'] }))}
                  className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                >
                  <option value="class">Class</option>
                  <option value="break">Short Break</option>
                  <option value="lunch">Lunch Break</option>
                  <option value="free">Free Period</option>
                </select>
              </div>

              {periodForm.type === 'class' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input
                      type="text"
                      aria-label="Subject"
                      value={periodForm.subject}
                      onChange={(e) => setPeriodForm(prev => ({ ...prev, subject: e.target.value }))}
                      placeholder="e.g., Mathematics"
                      className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                    <input
                      type="text"
                      aria-label="Class"
                      value={periodForm.class}
                      onChange={(e) => setPeriodForm(prev => ({ ...prev, class: e.target.value }))}
                      placeholder="e.g., Grade 10-A"
                      className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                    <input
                      type="text"
                      aria-label="Room"
                      value={periodForm.room}
                      onChange={(e) => setPeriodForm(prev => ({ ...prev, room: e.target.value }))}
                      placeholder="e.g., Room 101"
                      className="w-full px-4 py-2 border text-gray-700 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#653dd0] focus:border-transparent"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="p-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => {
                  setShowAddPeriodModal(false);
                  setEditingPeriod(null);
                  resetPeriodForm();
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={editingPeriod ? handleEditPeriod : handleAddPeriod}
                className="flex-1 px-4 py-2 bg-[#653dd0] text-white rounded-lg hover:bg-[#5632b3] transition-colors"
              >
                {editingPeriod ? 'Save Changes' : 'Add Period'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Events Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">All Upcoming Events</h2>
              <button
                title="Close events modal"
                onClick={() => setShowEventModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {upcomingEvents.map(event => (
                <div
                  key={event.id}
                  className="p-4 bg-gray-50 rounded-xl border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{event.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${getEventTypeStyles(event.type)}`}>
                      {event.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(event.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })} at {event.time}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={() => setShowEventModal(false)}
                className="w-full px-4 py-2 bg-[#653dd0] text-white rounded-lg hover:bg-[#5632b3] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Schedule
