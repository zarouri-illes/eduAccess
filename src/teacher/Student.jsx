"use client"

import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Plus, X } from "lucide-react"

export default function StudentsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedGroup, setExpandedGroup] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    id: "",
    group: "Group A",
    section: "Section 1",
  })

  const groups = {
    "Group A": [
      { id: 1, name: "illes", email: "illes@gmail.com", section: "Section 1" },
      { id: 2, name: "haithem", email: "haithem@gmail.com", section: "Section 1" },
      { id: 3, name: "mohamed", email: "mohamed@gmail.com", section: "Section 1" },
    ],
    "Group B": [
      { id: 4, name: "aymen", email: "aymlen@gmail.com", section: "Section 1" },
      { id: 5, name: "souhil", email: "souhil@gmail.com", section: "Section 1" },
    ],
    "Group C": [
      { id: 6, name: "illes", email: "illes@gmail.com", section: "Section 1" },
      { id: 7, name: "haithem", email: "haithem@gmail.com", section: "Section 1" },
      { id: 8, name: "mohamed", email: "mohamed@gmail.com", section: "Section 1" },
    ],
  }

  const handleAddStudent = () => {
    console.log("[v0] Adding student:", formData)
    setFormData({ name: "", id: "", group: "Group A", section: "Section 1" })
    setIsModalOpen(false)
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
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Students</h1>
                <p className="text-muted-foreground mt-1">Manage your enrolled students by group.</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Plus size={20} />
                Add Student
              </button>
            </div>

            <div className="space-y-4">
              {Object.entries(groups).map((entry) => {
                const [groupName, students] = entry
                const isExpanded = expandedGroup === groupName

                return (
                  <motion.div
                    key={groupName}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card border border-border rounded-lg overflow-hidden"
                  >
                    {/* Group Header */}
                    <button
                      onClick={() => setExpandedGroup(isExpanded ? null : groupName)}
                      className="w-full px-6 py-4 flex justify-between items-center hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-semibold text-foreground">{groupName}</span>
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {students.length} students
                        </span>
                      </div>
                      <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown size={20} className="text-muted-foreground" />
                      </motion.div>
                    </button>

                    {/* Expanded Students List */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-border"
                        >
                          <table className="w-full">
                            <thead className="bg-muted">
                              <tr>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">ID</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Section</th>
                              </tr>
                            </thead>
                            <tbody>
                              {students.map((student, idx) => (
                                <motion.tr
                                  key={student.id}
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ delay: idx * 0.05 }}
                                  className="border-b border-border hover:bg-muted/50 transition-colors last:border-b-0"
                                >
                                  <td className="px-6 py-4 text-sm font-medium text-foreground">{student.id}</td>
                                  <td className="px-6 py-4 text-sm text-foreground">{student.name}</td>
                                  <td className="px-6 py-4 text-sm text-muted-foreground">{student.email}</td>
                                  <td className="px-6 py-4 text-sm text-muted-foreground">{student.section}</td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </main>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              className="fixed inset-0 flex items-center justify-center z-50 p-4"
            >
              <div className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full">
                <div className="flex justify-between items-center px-6 py-4 border-b border-border">
                  <h2 className="text-xl font-bold text-foreground">Add Student</h2>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Student Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter student name"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Student ID</label>
                    <input
                      type="text"
                      value={formData.id}
                      onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                      placeholder="Enter student ID"
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Group</label>
                    <select
                      value={formData.group}
                      onChange={(e) => setFormData({ ...formData, group: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {Object.keys(groups).map((group) => (
                        <option key={group} value={group}>
                          {group}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Section</label>
                    <select
                      value={formData.section}
                      onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Section 1">Section 1</option>
                      <option value="Section 2">Section 2</option>
                      <option value="Section 3">Section 3</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3 px-6 py-4 border-t border-border">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddStudent}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                  >
                    Add Student
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
