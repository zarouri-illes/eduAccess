"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FileText, Users, Calendar, Plus, X } from "lucide-react"


export default function HomeworkPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showHomeworkModal, setShowHomeworkModal] = useState(false)
  const [homeworkForm, setHomeworkForm] = useState({
    dueDate: "",
    course: "",
    file: null ,
  })

  const homework = [
    { id: 1, title: "Projet IHM", course: "IHM", dueDate: "2025-01-15", students: 32 },
    { id: 2, name: "TP SE", course: "SE", dueDate: "2025-01-18", students: 35 },
   ,
  ]

  const courses = [
    "IHM",
    "Réseaux",
    "Operating Systems",
    "Compilation",
    "Probabilities",
    "Envs",
  ]

  const handleHomeworkSubmit = (e) => {
    e.preventDefault()
    console.log("Homework submitted:", homeworkForm)
    setShowHomeworkModal(false)
    setHomeworkForm({ dueDate: "", course: "", file: null })
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setHomeworkForm((prev) => ({ ...prev, file }))
    }
  }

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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Homework</h1>
                <p className="text-muted-foreground mt-1">Assign and track homework assignments.</p>
              </div>
              <button
                onClick={() => setShowHomeworkModal(true)}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <Plus size={20} />
                Add Homework
              </button>
            </div>

            <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {homework.map((hw) => (
                <motion.div
                  key={hw.id}
                  variants={itemVariants}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{hw.title || hw.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{hw.course}</p>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      Due: {hw.dueDate}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2" />
                      {hw.students} students
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {showHomeworkModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHomeworkModal(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full">
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <h2 className="text-xl font-bold text-foreground">Add Homework</h2>
                  <button
                    onClick={() => setShowHomeworkModal(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleHomeworkSubmit} className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Due Date</label>
                    <input
                      type="date"
                      required
                      value={homeworkForm.dueDate}
                      onChange={(e) => setHomeworkForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Group/Course</label>
                    <select
                      required
                      value={homeworkForm.course}
                      onChange={(e) => setHomeworkForm((prev) => ({ ...prev, course: e.target.value }))}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a course...</option>
                      {courses.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Upload File</label>
                    <div className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors">
                      <input type="file" onChange={handleFileChange} className="hidden" id="file-input" />
                      <label htmlFor="file-input" className="cursor-pointer block">
                        {homeworkForm.file ? (
                          <p className="text-sm text-primary font-medium">{homeworkForm.file.name}</p>
                        ) : (
                          <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowHomeworkModal(false)}
                      className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium"
                    >
                      Create
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
