"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { TopBar } from "@/components/dashboard/topbar"
import { motion } from "framer-motion"
import { BarChart3, Users, BookOpen, FileText } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export default function TeacherDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stats = [
    { label: "Courses", value: "8", icon: BookOpen },
    { label: "Students", value: "156", icon: Users },
    { label: "Grades", value: "324", icon: BarChart3 },
    { label: "Homework", value: "42", icon: FileText },
  ]

  const performanceData = [
    { week: "Week 1", average: 78, target: 85 },
    { week: "Week 2", average: 82, target: 85 },
    { week: "Week 3", average: 80, target: 85 },
    { week: "Week 4", average: 85, target: 85 },
    { week: "Week 5", average: 88, target: 85 },
    { week: "Week 6", average: 90, target: 85 },
  ]

  const courseProgressData = [
    { name: "IHM", progress: 75 },
    { name: "Envs", progress: 82 },
    { name: "Réseaux", progress: 68 },
    { name: "Compilation", progress: 85 },
    { name: "SE", progress: 90 },
  ]

  const gradeDistributionData = [
    { name: "IHM (90-100)", value: 45, fill: "hsl(var(--chart-1))" },
    { name: "ENSV (80-89)", value: 38, fill: "hsl(var(--chart-2))" },
    { name: "COMP (70-79)", value: 12, fill: "hsl(var(--chart-3))" },
    { name: "SE (60-69)", value: 4, fill: "hsl(var(--chart-4))" },

  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-auto p-6">
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-1">Miss Imane Loucif</p>
            </div>

            <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    variants={itemVariants}
                    className="bg-card border border-border rounded-lg p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                        <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                      </div>
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Student Performance Line Chart */}
              <motion.div variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Student Performance Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="average"
                      stroke="hsl(var(--chart-1))"
                      strokeWidth={2}
                      dot={{ fill: "hsl(var(--chart-1))" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="hsl(var(--chart-2))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: "hsl(var(--chart-2))" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Course Progress Bar Chart */}
              <motion.div variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Course Progress</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={courseProgressData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#065CF9" />
                    <XAxis
                      dataKey="name"
                      stroke="hsl(var(--muted-foreground))"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                    />
                    <Bar dataKey="progress" fill="#1B6B96" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Grade Distribution Pie Chart */}
              <motion.div variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Grade Distribution</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={gradeDistributionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name}: ${value}`}
                      outerRadius={80}
                      dataKey="value"
                    >
                      {gradeDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Quick Stats */}
              <motion.div variants={itemVariants} className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Quick Stats</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Class Average</span>
                    <span className="text-2xl font-bold text-primary">12.05</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Highest Score</span>
                    <span className="text-2xl font-bold text-destructive">15.22</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Lowest Score</span>
                    <span className="text-2xl font-bold text-destructive">2.3</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Homework Completion</span>
                    <span className="text-2xl font-bold text-primary">62%</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
