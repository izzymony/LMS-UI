'use client'
import React, { useState, useEffect } from 'react'
import { Settings,Search, Bell, LogOut, LayoutDashboard, BookOpen, TrendingUp, Award, CreditCard,  Menu, X} from 'lucide-react'
import { LucideIcon } from 'lucide-react'
import Link from 'next/link'


import { StudentsOverview } from './student/StudentsOverview';
import { StudentsMaterials  } from './student/StudentsMaterials';
import ReportCard from './student/ReportCard';
import PerformanceAnalytics from './student/PerformanceAnalytics';
import { FeeManagement } from './student/FeeManagement'

type StudentTabs = 'overview' | 'materials' | 'report' | 'analytics' | 'fees';

const Header = () => {
  const [menuIsOpen, setMenuIsOpen] = useState(false)
  const [activeTabs, setActiveTabs] = useState('overview')
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true)
  


  interface NavItem {
    id: string;
    label: string;
    icon:  LucideIcon;
  }

  const navItems: NavItem[] = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "materials", label: "Study Materials", icon: BookOpen },
    { id: "report", label: "Report Card", icon: Award },
    { id: "analytics", label: "Performance", icon: TrendingUp },
    { id: "fees", label: "Fee Management", icon: CreditCard },
  ];


  const [navItem, setNaveItem] = useState<NavItem[]>(navItems)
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
    <header className="bg-white w-full border-b border-gray-200 sticky shadow-md top-0 z-20">
        <div className="px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4 lg:gap-6">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuIsOpen(!menuIsOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              title="Menu"
            >
              {menuIsOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop Sidebar Toggle Button */}
            <button
              onClick={() => setDesktopSidebarOpen(!desktopSidebarOpen)}
              className="hidden md:block p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              title="Toggle Sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#101828] rounded-lg flex items-center justify-center">
                <span className="text-white text-xs sm:text-sm">EP</span>
              </div>
              <span className="text-gray-900 text-sm sm:text-base font-medium hidden sm:block">EduPortal</span>
            </div>

            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses, materials..."
                className="pl-9 pr-4 text-gray-900 py-2 border border-gray-300 rounded-lg w-48 lg:w-64 xl:w-80 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mobile Search Icon */}
            <button
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>

            <button title='btn' className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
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
                placeholder="Search courses, materials..."
                className="pl-9 pr-4 py-2 text-gray-900  border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>
        )}
      </header>

      <div className='flex'>
        {/* Desktop Sidebar */}
        {desktopSidebarOpen && (
          <aside className="hidden md:flex flex-col w-74 bg-gray border-r border-gray-200 h-screen sticky top-0 transition-all duration-300">
            <div className="flex items-center justify-between px-4 pt-6 pb-4">
              <h1 className='text-gray-700 font-medium'>
                MAIN MENU
              </h1>
              <button
                onClick={() => setDesktopSidebarOpen(false)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg"
                title="Close Sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation */}
            <div className="flex-1 overflow-y-auto px-4">
              <nav className="space-y-5 pb-4">
                {navItem.map((item)=>(
                  <button key={item.id} className={` flex items-center gap-3 px-4 py-2 text-gray-400 hover:border-2 border-gray-400 hover:text-black hover:bg-white  text-black rounded-lg transition-coors ${activeTabs === item.id ? "bg-white p-2 border-2 border-black" : "bg-transparent" }`}
                  onClick={() => setActiveTabs(item.id as StudentTabs)}>
                    <item.icon className="w-5 h-5"/>
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
               <div>
                              <p className='text-black'>View other page designs below</p>
                              <div className='flex flex-col gap-4'>
                                  <button title='btn' className='bg-white border-gray-300 w-full py-2 rounded-lg text-[13px] text-gray-500   shadow-md'>
                              <Link href={"/dashboard/admin"} >
                                  <p>Admin</p>
                              </Link>
                              </button>  
                                
                                  <button title='btn' className='bg-white border-gray-300 w-full py-2 text-[13px] text-gray-500 rounded-lg shadow-md'>
                              <Link href={"/dashboard/teacher"} >
                                  <p>teacher</p>
                              </Link>
                              </button>  
                              </div>
                            
                            </div>
            </div>

            {/* Profile, Settings, and Logout at bottom - Fixed */}
            <div className="px-4 pb-6 space-y-3 border-t border-gray-300 pt-4 bg-gray">
              <div className="flex items-center gap-3 px-4 py-2">
                <div className="w-9 h-9 bg-gradient-to-br from-[#abacfb] to-[#c4d2fd] rounded-full flex items-center justify-center text-white text-sm">
                </div>
                <div>
                  <p className="text-gray-900 text-sm font-medium">Student</p>
                  <p className="text-gray-500 text-xs">Grade 10A</p>
                </div>
              </div>

              <button title='Settings' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors">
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
            <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#fbf9f7] h-screen z-40 md:hidden animate-slideInLeft flex flex-col">
              <div className="flex items-center justify-between px-4 pt-6 pb-4">
                <h1 className='text-gray-700 font-medium'>
                  MAIN MENU
                </h1>
                <button
                  onClick={() => setMenuIsOpen(false)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-200 rounded-lg"
                  title="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Navigation */}
              <div className="flex-1 overflow-y-auto px-4">
                <nav className="space-y-5 pb-4">
                  {navItem.map((item)=>(
                    <button  key={item.id} className={` flex items-center gap-3 px-4 py-2 text-gray-400 hover:border-2 border-gray-400 hover:text-black hover:bg-white  text-black rounded-lg transition-coors ${activeTabs === item.id ? "bg-white p-2 border-2 border-black" : "bg-transparent" }`}
                    onClick={() => {
                      setActiveTabs(item.id as StudentTabs)
                      setMenuIsOpen(false)
                    }}>
                      <item.icon className="w-5 h-5"/>
                      <span className="text-sm font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
                   <div>
                              <p className='text-black'>View other page designs below</p>
                              <div className='flex flex-col gap-4'>
                                  <button title='btn' className='bg-white border-gray-300 w-full py-2 rounded-lg text-gray-500   shadow-md'>
                              <Link href={"/dashboard/admin"} >
                                  <p>Admin</p>
                              </Link>
                              </button>  
                                
                                  <button title='btn' className='bg-white border-gray-300 w-full py-2 text-[13px] text-gray-500 rounded-lg shadow-md'>
                              <Link href={"/dashboard/teacher"} >
                                  <p>teacher</p>
                              </Link>
                              </button>  
                              </div>
                            
                            </div>
              </div>

              {/* Profile, Settings, and Logout at bottom - Fixed */}
              <div className="pb-6 px-4 space-y-3 border-t border-gray-300 pt-4 bg-[#fbf9f7]">
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#abacfb] to-[#c4d2fd] rounded-full flex items-center justify-center text-white text-sm">
                  </div>
                  <div>
                    <p className="text-gray-900 text-sm font-medium">Student</p>
                    <p className="text-gray-500 text-xs">Grade 10A</p>
                  </div>
                </div>

                <button title='Settings' className="flex items-center gap-3 px-4 py-2 w-full text-gray-600 hover:text-gray-900 hover:bg-white rounded-lg transition-colors">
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
        <main className="flex-1 p-3 sm:p-4 lg:p-6">
          {activeTabs === 'overview' && <StudentsOverview />}
          {activeTabs === 'materials' && <StudentsMaterials />}
          {activeTabs === "report" && <ReportCard />}
          {activeTabs === "analytics" && <PerformanceAnalytics />}
          {activeTabs === "fees" && <FeeManagement/>}
        </main>
      </div>
      </div>
  )
}

export default Header