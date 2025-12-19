"use client"

import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, BookOpen, Award, FileText, Home, LogOut, ChevronRight } from "lucide-react"

const StudentSidebar = ({ userType = "student" }) => {

  const location = useLocation()

  const studentLinks = [
    { path: "/student", label: "Dashboard", icon: Home },
    { path: "/student/homework", label: "Homework", icon: FileText },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      

      {/* Sidebar */}
      <AnimatePresence>
        (
          <>
            

            {/* Sidebar Panel */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 20 }}
              className="w-64 bg-sidebar border-r border-sidebar-border h-screen flex flex-col fixed lg:relative z-40"
            >
              {/* Logo */}
              <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-sidebar-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-sidebar-foreground">EduAccess</span>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {studentLinks.map((link) => {
                  const Icon = link.icon
                  const active = isActive(link.path)
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative overflow-hidden ${
                        active
                          ? "bg-sidebar-primary text-sidebar-primary-foreground"
                          : "text-sidebar-foreground hover:bg-sidebar-accent/10"
                      }`}
                    >
                      <Icon className="w-5 h-5 relative z-10" />
                      <span className="font-medium relative z-10">{link.label}</span>
                      {active && (
                        <motion.div
                          layoutId="sidebar-active"
                          className="absolute inset-0 bg-sidebar-primary rounded-lg -z-10"
                          transition={{ type: "spring", damping: 20 }}
                        />
                      )}
                     
                    </Link>
                  )
                })}
              </nav>

              {/* Logout */}
              <div className="p-4 border-t border-sidebar-border">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-all">
                  <Link to={"/"} className="flex items-center">
                  <LogOut className="w-5 h-5 text-red-600"  />
                  <span className="font-medium text-red-600">Logout</span></Link>
                </button>
              </div>
            </motion.div>
          </>
        )
      </AnimatePresence>
    </>
  )
}

export default StudentSidebar
