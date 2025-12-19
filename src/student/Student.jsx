"use client"
import { motion } from "framer-motion"
import { Bell, BookOpen, Users, FileText, TrendingUp, Award, Clock, MessageSquare } from "lucide-react"
import StudentSidebar from "@/components/dashboard/studentSideBar"
import { TopBar } from "@/components/dashboard/topbar"

const StudentDashboard = () => {

  const studentInfo = {
    name: "Haitham",
    id: "20233151709",
    email: "haitham@univ-bba.com",
    group: " 3",
    section: " 1",
  }


  const gradesData = [
    { subject: "IHM", presence: 5, participation: 3, exam: 9, total: 20 },
    { subject: "English", presence: 3, participation: 2, exam: 4.5, total: 9.5 },
    { subject: "Science", presence: 4, participation: 4, exam: 10, total: 18 },
    { subject: "History", presence: 5, participation: 4, exam: 8, total: 17 },
  ]

  const notifications = [
    { id: 1, title: "IHM Project", message: "IHM Project due tomorrow", time: "2 hours ago" },
    { id: 2, title: "SE Grade Update", message: "Your SE exam has been graded", time: "1 day ago" },
    { id: 3, title: "Course Update", message: "New materials uploaded for Compilation", time: "2 days ago" },
  ]

  const teachers = [
    { id: 1, name: "P.Mousaoui", course: "Networks", email: "mousaoui@univ-bba.come" },
    { id: 2, name: "mohamedamine beghoura", course: "Génie Logiciel", email: "mohamedaminebeghoura@gmail.com" },
    { id: 3, name: "foudil belhadj ", course: "Proba/Stat", email: " foudilbelhadj@gmail.com" },
    { id: 4, name: "ilyasbenmessahel", course: "Linear Programming", email: "ilyasbenmessahel@gmail.com" },
  ]

  const studyProgram = [
    {
      day: "Dimanche",
      sessions: [
        { course: "TD Linear Programming", time: "09:00 - 10:30", lab: "Salle 12" },
        { course: "Coure Génie Logiciel", time: "11:00 - 12:30", lab: "Amphi 2" },
      ],
    },
    {
      day: "Lundi",
      sessions: [
        { course: "TD Proba/Stat", time: "08:00 - 9:30", lab: "Salle 8" },
        { course: "Coure Networks", time: "11:00 - 12:30", lab: "Amphi 1" },
      ],
    },
    {
      day: "Mardi",
      sessions: [
        { course: "TD Proba/Stat", time: "08:00 - 9:30", lab: "Salle 8" },
        { course: "Coure Networks", time: "11:00 - 12:30", lab: "Amphi 1" },
      ],
    },
    {
      day: "Mercredi",
      sessions: [
        { course: "TD Proba/Stat", time: "08:00 - 9:30", lab: "Salle 8" },
        { course: "Coure Networks", time: "11:00 - 12:30", lab: "Amphi 1" },
      ],
    },
    {
      day: "Samedi",
      sessions: [
        { course: "TD Proba/Stat", time: "08:00 - 9:30", lab: "Salle 8" },
        { course: "Coure Networks", time: "11:00 - 12:30", lab: "Amphi 1" },
      ],
    },
  ]

  const gradeTrend = [
    { week: "Week 1", average: 14.5 },
    { week: "Week 2", average: 15.2 },
    { week: "Week 3", average: 15.8 },
    { week: "Week 4", average: 16.1 },
    { week: "Week 5", average: 16.5 },
  ]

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

  const averageGrade = (gradesData.reduce((sum, grade) => sum + grade.total, 0) / gradesData.length).toFixed(1)

  return (
    <div className="flex h-screen bg-background">
      <StudentSidebar userType="student" />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto">
          <div className="p-6 lg:p-8 max-w-7xl mx-auto">
            {/* Student Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
              <h1 className="text-3xl font-bold text-blue-800 mb-2">Welcome, {studentInfo.name}</h1>
              <p className="text-muted-foreground">
                ID: {studentInfo.id} | Group: {studentInfo.group} | Section: {studentInfo.section}
              </p>
            </motion.div>

            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
              {/* Quick Stats */}
              <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Average Grade</p>
                      <p className="text-2xl font-bold text-blue-800 mt-1">{averageGrade}/20</p>
                    </div>
                    <Award className="w-10 h-10 text-accent opacity-20" />
                  </div>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Courses</p>
                      <p className="text-2xl font-bold text-blue-800 mt-1">{gradesData.length}</p>
                    </div>
                    <BookOpen className="w-10 h-10 text-accent opacity-20" />
                  </div>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Teachers</p>
                      <p className="text-2xl font-bold text-blue-800 mt-1">{teachers.length}</p>
                    </div>
                    <Users className="w-10 h-10 text-accent opacity-20" />
                  </div>
                </div>
                <div className="bg-card rounded-lg p-6 border border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Notifications</p>
                      <p className="text-2xl font-bold text-blue-800 mt-1">{notifications.length}</p>
                    </div>
                    <Bell className="w-10 h-10 text-accent opacity-20" />
                  </div>
                </div>
              </motion.div>

             
              <motion.div variants={itemVariants} className="bg-card rounded-lg border border-border overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Award className="w-5 h-5 text-blue-800" />
                    My Grades
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted border-b border-border">
                        <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">Subject</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">Presence</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">
                          Participation
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">Exam</th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-muted-foreground">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gradesData.map((grade, index) => (
                        <motion.tr
                          key={index}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="border-b border-border hover:bg-muted/50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-foreground">{grade.subject}</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.presence}/5</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.participation}/5</td>
                          <td className="px-6 py-4 text-sm text-foreground">{grade.exam}/10</td>
                          <td className="px-6 py-4 text-sm font-bold text-blue-800">{grade.total}/20</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Notifications */}
                <motion.div variants={itemVariants} className="bg-card rounded-lg border border-border overflow-hidden">
                  <div className="p-6 border-b border-border">
                    <h2 className="text-xl font-bold text-blue-800 flex items-center gap-2">
                      <Bell className="w-5 h-5 text-blue-800" />
                      Recent Notifications
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {notifications.map((notif) => (
                      <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex gap-3">
                          <div className="w-2 h-2 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{notif.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {notif.time}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Teachers */}
                <motion.div variants={itemVariants} className="bg-card rounded-lg border border-border overflow-hidden">
                  <div className="p-6 border-b border-border">
                    <h2 className="text-xl font-bold text-blue-800 flex items-center gap-2">
                      <Users className="w-5 h-5 text-blue-800" />
                      My Teachers
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {teachers.map((teacher) => (
                      <motion.div
                        key={teacher.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 hover:bg-muted/50 transition-colors"
                      >
                        <h3 className="font-semibold text-foreground">{teacher.name}</h3>
                        <p className="text-sm text-blue-800 mt-1">{teacher.course}</p>
                        <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                          <MessageSquare className="w-3 h-3" />
                          {teacher.email}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Study Program */}
              <motion.div variants={itemVariants} className="bg-card rounded-lg border border-border overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <FileText className="w-5 h-5 text-accent" />
                    Study Program
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 p-6">
                  {studyProgram.map((day, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-muted rounded-lg p-4 border border-border"
                    >
                      <h3 className="font-bold text-foreground mb-3">{day.day}</h3>
                      <div className="space-y-2">
                        {day.sessions.map((session, idx) => (
                          <div key={idx} className="bg-background rounded px-3 py-2 text-sm">
                            <p className="font-medium text-foreground">{session.course}</p>
                            <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3" />
                              {session.time}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">Lab: {session.lab}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default StudentDashboard
