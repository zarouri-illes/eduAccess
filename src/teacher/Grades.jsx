"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, Edit2 } from "lucide-react"

export default function GradesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [filterStudentId, setFilterStudentId] = useState("")
  const [filterName, setFilterName] = useState("")
  const [filterCourse, setFilterCourse] = useState("")
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [grades, setGrades] = useState([
    { id: 1, student: "Haithem", course: "IHM", presence: 5, participation: 7, exam: 6, total: 18 },
    { id: 2, student: "Illes", course: "Réseaux", presence: 6, participation: 8, exam: 5, total: 19 },
    { id: 3, student: "Mohamed", course: "Operating Systems", presence: 4, participation: 6, exam: 7, total: 17 },
    { id: 4, student: "Sarah", course: "Compilation", presence: 7, participation: 8, exam: 5, total: 20 },
    { id: 5, student: "Aymen", course: "Chemistry Lab", presence: 5, participation: 5, exam: 6, total: 16 },

  ])

  const courses = [
    "IHM",
    "Réseaux",
    "Operating Systems",
    "Compilation",
    "Probabilities",
  ]

  const filteredGrades = grades.filter((grade) => {
    const matchesId = filterStudentId === "" || grade.id.toString().includes(filterStudentId)
    const matchesName = filterName === "" || grade.student.toLowerCase().includes(filterName.toLowerCase())
    const matchesCourse = filterCourse === "" || grade.course.toLowerCase().includes(filterCourse.toLowerCase())
    return matchesId && matchesName && matchesCourse
  })

  const clearFilters = () => {
    setFilterStudentId("")
    setFilterName("")
    setFilterCourse("")
  }

  const hasActiveFilters = filterStudentId || filterName || filterCourse

  const handleGradeUpdate = (studentId, presence, participation, exam) => {
    setGrades(
      grades.map((g) => {
        if (g.id === studentId) {
          return {
            ...g,
            presence,
            participation,
            exam,
            total: presence + participation + exam,
          }
        }
        return g
      }),
    )
    setSelectedStudent(null)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-6">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Grades</h1>
              <p className="text-muted-foreground mt-1">Track and manage student grades across courses.</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-foreground">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-colors"
                  >
                    <X size={14} />
                    Clear all
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <label className="block text-xs font-medium text-muted-foreground mb-2">Student ID</label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by ID..."
                      value={filterStudentId}
                      onChange={(e) => setFilterStudentId(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-medium text-muted-foreground mb-2">Student Name</label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by name..."
                      value={filterName}
                      onChange={(e) => setFilterName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="block text-xs font-medium text-muted-foreground mb-2">Course</label>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search by course..."
                      value={filterCourse}
                      onChange={(e) => setFilterCourse(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg overflow-hidden">
              {filteredGrades.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-muted-foreground">No grades found matching your filters.</p>
                </div>
              ) : (
                <>
                  <table className="w-full">
                    <thead className="bg-muted border-b border-border">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Student</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Course</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Presence</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Participation</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Exam</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Total</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredGrades.map((grade, idx) => (
                        <motion.tr
                          key={grade.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border-b border-border hover:bg-muted/50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-foreground">{grade.student}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{grade.course}</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.presence}</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.participation}</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.exam}</td>
                          <td className="px-6 py-4 text-sm font-semibold">
                            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs">
                              {grade.total}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm">
                            <button
                              onClick={() => setSelectedStudent(grade)}
                              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
                            >
                              <Edit2 size={16} />
                              <span>Edit</span>
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="px-6 py-3 bg-muted/30 text-xs text-muted-foreground border-t border-border">
                    Showing {filteredGrades.length} of {grades.length} grades
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {selectedStudent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStudent(null)}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-foreground">Edit Grades</h2>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Student: <span className="text-foreground font-semibold">{selectedStudent.student}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  Course: <span className="text-foreground font-semibold">{selectedStudent.course}</span>
                </p>
              </div>

              <GradeEditForm
                student={selectedStudent}
                onSubmit={handleGradeUpdate}
                onClose={() => setSelectedStudent(null)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function GradeEditForm({ student, onSubmit, onClose }) {
  const [presence, setPresence] = useState(student.presence)
  const [participation, setParticipation] = useState(student.participation)
  const [exam, setExam] = useState(student.exam)
  const total = presence + participation + exam

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(student.id, presence, participation, exam)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Presence (max 10)</label>
        <input
          type="number"
          min="0"
          max="10"
          value={presence}
          onChange={(e) => setPresence(Math.min(10, Math.max(0, Number(e.target.value))))}
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Participation (max 5)</label>
        <input
          type="number"
          min="0"
          max="5"
          value={participation}
          onChange={(e) => setParticipation(Math.min(5, Math.max(0, Number(e.target.value))))}
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Exam (max 5)</label>
        <input
          type="number"
          min="0"
          max="5"
          value={exam}
          onChange={(e) => setExam(Math.min(5, Math.max(0, Number(e.target.value))))}
          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="bg-primary/10 p-3 rounded-md">
        <p className="text-sm text-foreground">
          Total: <span className="font-bold text-primary">{total}/20</span>
        </p>
      </div>

      <div className="flex gap-2 pt-4">
        <button
          type="submit"
          className="flex-1 bg-primary text-white py-2 rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          Save Grades
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 bg-muted text-foreground py-2 rounded-md font-medium hover:bg-muted/80 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
