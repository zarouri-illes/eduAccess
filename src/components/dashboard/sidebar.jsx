"use client"
import { LogOut } from "lucide-react"

import { Link, useLocation } from "react-router-dom"
import { BookOpen, Users, BarChart3, FileText, ChevronLeft } from "lucide-react"
import { motion } from "framer-motion"


const navigationItems = [
  {
    label: "Dashboard",
    href: "/teacher",
    icon: BookOpen,
  },
  {
    label: "Courses",
    href: "/teacher/courses",
    icon: BookOpen,
  },
  {
    label: "Students",
    href: "/teacher/students",
    icon: Users,
  },
  {
    label: "Grades",
    href: "/teacher/grades",
    icon: BarChart3,
  },
  {
    label: "Homework",
    href: "/teacher/homework",
    icon: FileText,
  },
]

export function Sidebar({ isOpen, onToggle }) {
  const location = useLocation()

  return (
    <>

      <aside
        className={`hidden md:flex md:flex-col bg-card border-r border-border transition-all duration-300 ${
          isOpen ? "w-64" : "w-20"
        }`}
      >

        <div className="flex items-center justify-between h-16 px-4 border-b border-border">
          {isOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-blue-800" />
              </div>
              <span className="font-semibold text-blue-800 truncate">EduAccess</span>
            </div>
          )}
          <button
            onClick={() => onToggle(!isOpen)}
            className="h-8 w-8 ml-auto flex items-center justify-center hover:bg-muted rounded-lg"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${!isOpen && "rotate-180"}`} />
          </button>
        </div>

     
        <nav className="flex-1 px-2 py-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href

            return (
              <Link
                key={item.href}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? "bg-blue-800 text-muted" : "text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

      
        <div className="p-4 border-t border-sidebar-border">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-all">
                  <Link to={"/"} className="flex items-center">
                  <LogOut className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-red-600">Logout</span></Link>
                </button>
              </div>
      </aside>

  
      {isOpen && (
        <motion.div
          className="md:hidden fixed inset-0 z-40 bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onToggle(false)}
        >
          <motion.aside
            className="w-64 h-screen bg-card border-r border-border flex flex-col"
            initial={{ x: -256 }}
            animate={{ x: 0 }}
            exit={{ x: -256 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">EduAccess</span>
              </div>
              <button
                onClick={() => onToggle(false)}
                className="h-8 w-8 flex items-center justify-center hover:bg-muted rounded-lg"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 px-2 py-4 space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon
                const isActive = location.pathname === item.href

                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => onToggle(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </nav>

            <div className="p-4 border-t border-sidebar-border">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-all">
                  <Link to={"/"} className="flex items-center">
                  <LogOut className="w-5 h-5 text-red-600" />
                  <span className="font-medium text-red-600">Logout</span></Link>
                </button>
              </div>
          </motion.aside>
        </motion.div>
      )}
    </>
  )
}
