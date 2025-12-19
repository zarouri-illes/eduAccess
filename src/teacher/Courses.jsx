"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { useState } from "react"
import { motion } from "framer-motion"
import { BookOpen, Users, FileText } from "lucide-react"

export default function CoursesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const courses = [
    { id: 1, name: "IHM", students: 32, exercises: 12 },
    { id: 2, name: "Réseaux", students: 28, exercises: 8 },
    { id: 3, name: "Operating Systems", students: 35, exercises: 15 },
    { id: 4, name: "Compilation", students: 30, exercises: 10 },
    { id: 5, name: "Probabilities", students: 24, exercises: 18 },
    { id: 6, name: "Envs", students: 26, exercises: 14 },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-6">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Courses</h1>
              <p className="text-muted-foreground mt-1">Manage all your courses and their content.</p>
            </div>

            <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {courses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={itemVariants}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{course.name}</h3>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2" />
                      {course.students} students
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <FileText className="w-4 h-4 mr-2" />
                      {course.exercises} homework assignments
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
