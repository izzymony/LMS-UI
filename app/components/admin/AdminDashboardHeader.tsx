'use client'
import React, { useState, useEffect } from 'react'
import { Settings, Search, Bell, LogOut, LayoutDashboard, Users, DollarSign, BookOpen, BarChart3,  Menu, X, Shield } from 'lucide-react'
import { LucideIcon } from 'lucide-react'
import AdminDashboard from './AdminDashboard'
import StudentManagement from './StudentManagement'
import Finance from './Finance'
import TeachersManagement from './TeachersManagement'
import Courses from './Courses'
import Reports from './Reports'
import Link from 'next/link'
type AdminTabs = 'dashboard' | 'students' | 'teachers' | 'finance' | 'courses' | 'reports' | 'settings';

const AdminDashboardHeader = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false)
  const [activeTabs, setActiveTabs] = useState<AdminTabs>('dashboard')
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true)

  interface NavItem {
    id: AdminTabs;
    label: string;
    icon: LucideIcon;
  }

  const navItems: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "students", label: "Students", icon: Users },
    { id: "teachers", label: "Teachers", icon: Users },
    { id: "finance", label: "Finance", icon: DollarSign },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuIsOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [menuIsOpen])

  return (
    <div>
      <header className="bg-white w-full border-b border-gray-200 sticky shadow-sm top-0 z-20">
        <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuIsOpen(!menuIsOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Menu"
            >
              {menuIsOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop Sidebar Toggle Button */}
            <button
              onClick={() => setDesktopSidebarOpen(!desktopSidebarOpen)}
              className="hidden md:block p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Toggle Sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#9a9df7] to-[#c4c6fb] rounded-lg flex items-center justify-center shadow-md">
                <Shield className="text-white w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="hidden sm:block">
                <span className="text-gray-900 text-sm sm:text-base font-semibold">EduPortal Admin</span>
                <p className="text-xs text-gray-500">Super Administrator</p>
              </div>
            </div>

            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students, teachers, courses..."
                className="pl-9 pr-4 text-gray-900 py-2 border border-gray-300 rounded-lg w-48 lg:w-64 xl:w-80 focus:outline-none focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile Search Icon */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button title='Notifications' className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="md:hidden px-6 pb-4 animate-fadeIn">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search students, teachers, courses..."
                className="pl-9 pr-4 py-2 text-gray-900 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#9a9df7] focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}
      </header>

      <div className='flex'>
        {/* Desktop Sidebar */}
        {desktopSidebarOpen && (
          <aside className="hidden md:flex text-white flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0 transition-all duration-300">
            <div className="flex items-center justify-between px-4 pt-6 pb-4">
              <h1 className='text-gray-700 font-semibold text-sm tracking-wide'>
                MAIN MENU
              </h1>
              <button
                onClick={() => setDesktopSidebarOpen(false)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                title="Close Sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Navigation */}
            <div className="flex-1 overflow-y-auto px-4">
              <nav className="space-y-2 pb-4">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    className={`flex items-center text-black gap-3 px-4 py-3 w-full text-left rounded-lg transition-all ${
                      activeTabs === item.id
                        ? "bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md"
                        : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                    }`}
                    onClick={() => setActiveTabs(item.id)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
               <div>
                                            <p className='text-black'>View other page designs below</p>
                                            <div className='flex flex-col gap-4'>
                                                <button title='btn' className='bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md w-full py-2 rounded-lg text-[13px] text-white  '>
                                            <Link href={"/dashboard/student"} >
                                                <p>student</p>
                                            </Link>
                                            </button>  
                                              
                                                <button title='btn' className='bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md w-full py-2 text-[13px] rounded-lg '>
                                            <Link href={"/dashboard/teacher"} >
                                                <p>teacher</p>
                                            </Link>
                                            </button>  
                                            </div>
                                          
                                          </div>
            </div>

            {/* Profile, Settings, and Logout at bottom - Fixed */}
            <div className="px-4 pb-6 space-y-3 border-t border-gray-300 pt-4 bg-white">
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="p-3 bg-[#653dd0] rounded-full flex items-center justify-center text-white text-sm font-bold">
                  SA
                </div>
                <div>
                  <p className="text-gray-900 text-sm font-medium">Super Admin</p>
                  <p className="text-gray-500 text-xs">System Administrator</p>
                </div>
              </div>

              <button title='Settings' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5" />
                <span className="text-sm font-medium">Settings</span>
              </button>

              <button title='Logout' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </aside>
        )}

        {/* Mobile Sidebar */}
        {menuIsOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/30 bg-opacity-50 z-30 md:hidden animate-fadeIn"
              onClick={() => setMenuIsOpen(false)}
            ></div>

            {/* Sidebar */}
            <aside className="fixed left-0 bg-white top-0 bottom-0 w-64 h-screen z-40 md:hidden animate-slideInLeft flex flex-col shadow-2xl">
              <div className="flex items-center justify-between px-4 pt-6 pb-4">
                <h1 className='text-gray-700 font-semibold text-sm tracking-wide'>
                  MAIN MENU
                </h1>
                <button
                  onClick={() => setMenuIsOpen(false)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Navigation */}
              <div className="flex-1 overflow-y-auto px-4">
                <nav className="space-y-2 pb-4">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      className={`flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg transition-all ${
                        activeTabs === item.id
                          ? "bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                      }`}
                      onClick={() => {
                        setActiveTabs(item.id)
                        setMenuIsOpen(false)
                      }}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
                <div>
                                            <p className='text-black'>View other page designs below</p>
                                            <div className='flex flex-col gap-4'>
                                                <button title='btn' className='bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md w-full py-2 rounded-lg text-[13px] text-white  '>
                                            <Link href={"/dashboard/student"} >
                                                <p>student</p>
                                            </Link>
                                            </button>  
                                              
                                                <button title='btn' className='bg-gradient-to-r from-[#9a9df7] to-[#c4c6fb] text-white shadow-md w-full py-2 text-[13px] rounded-lg '>
                                            <Link href={"/dashboard/teacher"} >
                                                <p>teacher</p>
                                            </Link>
                                            </button>  
                                            </div>
                                          
                                          </div>
              </div>

              {/* Profile, Settings, and Logout at bottom - Fixed */}
              <div className="pb-6 px-4 space-y-3 border-t border-gray-300 pt-4 bg-white">
                <div className="flex items-center gap-3 px-4 py-2 bg-white">
                  <div className="w-9 h-9 bg-[#653dd0] rounded-full flex items-center justify-center text-white text-sm font-bold">
                    SA
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-medium">Super Admin</p>
                    <p className="text-gray-500 text-xs">System Administrator</p>
                  </div>
                </div>

                <button title='Settings' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Settings className="w-5 h-5" />
                  <span className="text-sm font-medium">Settings</span>
                </button>

                <button title='Logout' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </div>
            </aside>
          </>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-3 bg-white sm:p-4 lg:p-6 min-h-screen">
          {activeTabs === 'dashboard' && <AdminDashboard />}
          {activeTabs === 'students' &&  <StudentManagement/>}
          {activeTabs === 'teachers' && <TeachersManagement/>}
          {activeTabs === 'courses' && <Courses/>}
          {activeTabs === 'finance' && <Finance/>}
          {activeTabs === 'courses' && <div className="text-gray-600">Course Management - Coming Soon</div>}
          {activeTabs === 'reports' && <Reports/>}
          {activeTabs === 'settings' && <div className="text-gray-600">Settings - Coming Soon</div>}
        </main>
      </div>
    </div>
  )
}

export default AdminDashboardHeader
