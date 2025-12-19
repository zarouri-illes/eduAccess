"use client"

import { Card } from "@/components/ui/card"
import { Star, Folder, TrendingUp, MessageCircle, Smartphone, Lock } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function FeaturesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const features = [
    {
      title: "Smart Grading",
      description:
        "Teachers can quickly input grades and students receive instant feedback on their performance across all courses.",
      icon: Star,
    },
    {
      title: "Course Management",
      description:
        "Organize courses, materials, and assignments all in one place. Students find everything they need effortlessly.",
      icon: Folder,
    },
    {
      title: "Progress Tracking",
      description:
        "Real-time analytics show student progress and identify areas where they need support and encouragement.",
      icon: TrendingUp,
    },
    {
      title: "Collaboration Tools",
      description:
        "Built-in messaging and notifications keep teachers and students connected for seamless communication.",
      icon: MessageCircle,
    },
    {
      title: "Mobile Friendly",
      description: "Access your courses and grades anytime, anywhere. Stay connected on desktop, tablet, or mobile.",
      icon: Smartphone,
    },
    {
      title: "Secure & Private",
      description: "Student data is protected with industry-leading security standards and privacy controls.",
      icon: Lock,
    },
  ]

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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Everything teachers and students need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete solution for managing education with powerful features designed for modern classrooms.
          </p>
        </motion.div>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {features.map((feature, i) => {
            const IconComponent = feature.icon
            return (
              <motion.div key={i} variants={cardVariants}>
                <Card className="border border-border bg-card hover:shadow-lg transition-shadow p-6 space-y-3 h-full">
                  <div className="w-12 h-12 bg-blue-800/10 rounded-lg flex items-center justify-center text-blue-800">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-slate-700">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
