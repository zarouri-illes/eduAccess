"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FileText, Upload, X, Users } from "lucide-react"
import StudentSidebar from "@/components/dashboard/studentSideBar"
import { TopBar } from "@/components/dashboard/topbar"

const StudentHomeworkPage = () => {
    const [selectedHomework, setSelectedHomework] = useState(null)
    const [formData, setFormData] = useState({
      groupMembers: "",
      file: null,
      description: "",
    })
  

    const homeworkList = [
      {
        id: 1,
        title: "Algebra Problems",
        course: "Algebra",
        dueDate: "2025-12-15",
        groupMembers: ["Illes", "Haitham"],
        isGroupWork: true,
      },

      {
        id: 3,
        title: "IHM Project",
        course: "IHM",
        dueDate: "2025-12-20",
        groupMembers: ["Wissal"],
        isGroupWork: true,
      },
      
    ]
  
    const handleHomeworkClick = (homework) => {
      setSelectedHomework(homework)
      setFormData({
        groupMembers: homework.groupMembers.join(", "),
        file: null,
        description: "",
      })
    }
  
    const handleFileChange = (e) => {
      const file = e.target.files?.[0]
      if (file) {
        setFormData((prev) => ({ ...prev, file }))
      }
    }
  
    const handleSubmit = (e) => {
      e.preventDefault()
      console.log("[v0] Homework submission:", {
        homeworkId: selectedHomework.id,
        groupMembers: formData.groupMembers,
        file: formData.file?.name,
        description: formData.description,
      })
      setSelectedHomework(null)
      setFormData({ groupMembers: "", file: null, description: "" })
    }
  
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.2,
        },
      },
    }
  
    const itemVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
      },
    }
  
    return (
      <div className="flex h-screen bg-background">
        <StudentSidebar userType="student" />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-auto">
            <div className="p-6 lg:p-8 max-w-7xl mx-auto">
              {/* Header */}
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-3xl font-bold text-blue-800 flex items-center gap-2 mb-2">
                  <FileText className="w-8 h-8 text-blue-800" />
                  My Homework
                </h1>
                <p className="text-muted-foreground">View and submit your homework assignments</p>
              </motion.div>
  
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {homeworkList.map((homework) => (
                  <motion.div
                    key={homework.id}
                    variants={itemVariants}
                    onClick={() => handleHomeworkClick(homework)}
                    className="bg-card rounded-lg border border-border p-6 cursor-pointer hover:border-blue-800/50 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1">{homework.title}</h3>
                        <p className="text-sm text-foreground font-medium">{homework.course}</p>
                      </div>
                      <FileText className="w-5 h-5 text-foreground opacity-50" />
                    </div>
  
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Due Date:</span>
                        <span className="text-sm font-medium text-foreground">{homework.dueDate}</span>
                      </div>
  
                      {homework.isGroupWork && (
                        <div className="flex items-start gap-2">
                          <Users className="w-4 h-4 text-foreground mt-0.5 flex-shrink-0" />
                          <div className="text-sm">
                            <p className="text-xs text-muted-foreground mb-1">Group Members:</p>
                            <p className="text-xs text-foreground">{homework.groupMembers.join(", ")}</p>
                          </div>
                        </div>
                      )}
                    </div>
  
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleHomeworkClick(homework)
                      }}
                      className="w-full bg-blue-800 text-primary-foreground py-2 rounded-lg font-medium text-sm hover:bg-blue-800/90 transition-colors"
                    >
                      Submit Work
                    </motion.button>
                  </motion.div>
                ))}
              </motion.div>
  
              {/* Submission Modal */}
              <AnimatePresence>
                {selectedHomework && (
                  <>
                    {/* Backdrop */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setSelectedHomework(null)}
                      className="fixed inset-0 bg-black/50 z-40"
                    />
  
                    {/* Modal */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ type: "spring", damping: 20 }}
                      className="fixed inset-0 flex items-center justify-center z-50 p-4"
                    >
                      <div className="bg-card rounded-lg border border-border shadow-xl overflow-hidden w-full max-w-md max-h-[90vh] flex flex-col">
             
                        <div className="flex items-center justify-between p-6 border-b border-border flex-shrink-0">
                          <h2 className="text-xl font-bold text-blue-800">{selectedHomework.title}</h2>
                          <button
                            onClick={() => setSelectedHomework(null)}
                            className="p-1 hover:bg-muted rounded-lg transition-colors"
                          >
                            <X className="w-5 h-5 text-muted-foreground" />
                          </button>
                        </div>
  
                  
                        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                          <div className="flex-1 overflow-y-auto p-6 space-y-6">
                   
                            <div>
                              <label className="text-sm font-medium text-blue-800 block mb-2">
                                Members
                              </label>
                              <textarea
                                value={formData.description}
                                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                placeholder="Type your groupe members full names"
                                className="w-full bg-muted border border-border rounded-lg p-3 text-foreground text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                                rows={1}
                              />
                            </div>
  
                            {/* File Upload */}
                            <div>
                              <label className="text-sm font-medium text-foreground flex items-center gap-2 mb-2">
                                <Upload className="w-4 h-4 text-accent" />
                                Upload File
                              </label>
                              <label className="flex items-center justify-center w-full p-4 border-2 border-dashed border-border rounded-lg cursor-pointer hover:border-accent/50 transition-colors bg-muted/50">
                                <div className="text-center">
                                  <Upload className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
                                  <p className="text-sm text-muted-foreground">
                                    {formData.file ? formData.file.name : "Click or drag to upload"}
                                  </p>
                                </div>
                                <input type="file" onChange={handleFileChange} className="hidden" />
                              </label>
                            </div>
  
                         
                            <div>
                              <label className="text-sm font-medium text-foreground block mb-2">
                                Description (Optional)
                              </label>
                              <textarea
                                value={formData.description}
                                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                                placeholder="Add any notes or comments about your submission..."
                                className="w-full bg-muted border border-border rounded-lg p-3 text-blue-800 text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                                rows={4}
                              />
                            </div>
                          </div>
  
                          {/* Actions */}
                          <div className="flex gap-3 p-6 border-t border-border bg-card flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => setSelectedHomework(null)}
                              className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground font-medium hover:bg-muted transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="flex-1 px-4 py-2 bg-blue-800 text-primary-foreground rounded-lg font-medium hover:bg-pblue-800rimary/90 transition-colors"
                            >
                              Submit
                            </button>
                          </div>
                        </form>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    )
  }
  
  export default StudentHomeworkPage
  
