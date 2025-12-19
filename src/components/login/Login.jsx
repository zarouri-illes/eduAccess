"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { BookOpen, Mail, User, Lock, GraduationCap, Briefcase } from "lucide-react"


export default function LoginPage() {
  const navigate = useNavigate()
  const [loginType, setLoginType] = useState("student")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Student form state
  const [studentMatricule, setStudentMatricule] = useState("")
  const [studentPassword, setStudentPassword] = useState("")

  // Teacher form state
  const [teacherEmail, setTeacherEmail] = useState("")
  const [teacherPassword, setTeacherPassword] = useState("")

  const handleStudentLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    setTimeout(() => {
      if (studentMatricule && studentPassword) {
        navigate("/student")
        setLoading(false)
      } else {
        setError("Please fill in all fields")
        setLoading(false)
      }
    }, 1000)
  }

  const handleTeacherLogin = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    setTimeout(() => {
      if (teacherEmail && teacherPassword) {
        navigate("/teacher")
        setLoading(false)
      } else {
        setError("Please fill in all fields")
        setLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800/5 rounded-full blur-3xl -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-4xl"
      >
   
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.1 }}
            className="inline-block mb-4"
          >
            <BookOpen className="w-12 h-12 text-blue-800" />
          </motion.div>
          <h1 className="text-4xl font-bold text-foreground mb-2">EduAccess</h1>
          <p className="text-muted-foreground">Learning Platform</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Student Card */}
          <motion.div
            onClick={() => setLoginType("student")}
            whileHover={{ scale: 1.02 }}
            className={`cursor-pointer rounded-2xl border-2 p-8 transition-all duration-300 ${
              loginType === "student"
                ? "border-primary bg-blue-800/5 shadow-lg"
                : "border-border bg-card hover:border-blue-800/50"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-blue-800/10">
                <GraduationCap className="w-6 h-6 text-blue-800" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-blue-800">Student</h2>
                <p className="text-sm text-muted-foreground">Access your courses</p>
              </div>
            </div>

            {loginType === "student" && (
              <motion.form
                onSubmit={handleStudentLogin}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-2">Matricule</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Enter your matricule"
                      value={studentMatricule}
                      onChange={(e) => setStudentMatricule(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={studentPassword}
                      onChange={(e) => setStudentPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                <Link
                     
                     to={"/student"}
                     onClick={() => setIsOpen(false)}
                     className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative overflow-hidden`}
                   >
               <button
                 type="submit"
                 disabled={loading}
                 className="w-full bg-blue-800 hover:bg-blue-800/90 text-primary-foreground font-medium py-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
               >
                 {loading ? "Signing in..." : "Sign In"}
               </button>
               </Link>
              </motion.form>
            )}
          </motion.div>

          {/* Teacher Card */}
          <motion.div
            onClick={() => setLoginType("teacher")}
            whileHover={{ scale: 1.02 }}
            className={`cursor-pointer rounded-2xl border-2 p-8 transition-all duration-300 ${
              loginType === "teacher"
                ? "border-blue-800 bg-blue-800/5 shadow-lg"
                : "border-border bg-card hover:border-blue-800/50"
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-lg bg-blue-800/10">
                <Briefcase className="w-6 h-6 text-blue-800" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-blue-800">Teacher</h2>
                <p className="text-sm text-muted-foreground">Manage your classes</p>
              </div>
            </div>

            {loginType === "teacher" && (
              <motion.form
                onSubmit={handleTeacherLogin}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-2">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-blue-800 mb-2">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={teacherPassword}
                      onChange={(e) => setTeacherPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-3 bg-destructive/10 text-destructive rounded-lg text-sm"
                  >
                    {error}
                  </motion.div>
                )}
<Link
                     
                      to={"/teacher"}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group relative overflow-hidden`}
                    >
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-800 hover:bg-blue-800/90 text-primary-foreground font-medium py-2 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Signing in..." : "Sign In"}
                </button>
                </Link>
              </motion.form>
            )}
          </motion.div>
        </div>

        
      </motion.div>
    </div>
  )
}
