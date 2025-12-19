"use client"
import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import { ArrowRight, BookOpen, BarChart3, CheckCircle } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function HeroSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-800/5 via-background to-blue-800/5">
      <div className="max-w-6xl mx-auto">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
            >
              <span className="w-4 h-4">✦</span>
              The future of education
            </motion.div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-blue-900 leading-tight text-balance"
            >
              Empower Learning, Simplify Teaching
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg text-muted-foreground leading-relaxed">
              A comprehensive platform designed for teachers to manage courses, track student progress, and deliver
              grades effortlessly. Students get real-time feedback and organized learning.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link to={"/login"}>
              <Button size="lg" className="bg-blue-800 text-primary-foreground hover:bg-primary/90 gap-2">
                Start learning today
                <ArrowRight className="w-4 h-4" />
              </Button>
              </Link>
             
            
            </motion.div>
          </motion.div>
          <motion.div
            className="relative h-96 lg:h-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/20 via-blue-800/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-800/10 rounded-lg flex items-center justify-center text-blue-800">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Algebra 2</p>
                    <p className="text-sm text-muted-foreground">3 assignments due</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-800/10 rounded-lg flex items-center justify-center text-blue-800">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Your grade: 10.5/20</p>
                    <p className="text-sm text-muted-foreground">Last updated today</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-800/10 rounded-lg flex items-center justify-center text-blue-800">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">100% assignment completion</p>
                    <p className="text-sm text-muted-foreground">On track for success</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
