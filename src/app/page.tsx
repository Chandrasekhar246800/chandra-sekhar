"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Mail, Phone, Sword, Shield, Zap } from "lucide-react"

export default function Portfolio() {
  const [isLoaded, setIsLoaded] = useState(false)
  
  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: data.message
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Something went wrong'
        })
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please try again.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const skills = [
    { name: "Web Development", level: 85, icon: "⚡" },
    { name: "Machine Learning", level: 80, icon: "🧠" },
    { name: "React/Next.js", level: 90, icon: "⚛️" },
    { name: "Python", level: 85, icon: "🐍" },
    { name: "JavaScript", level: 88, icon: "🔥" },
    { name: "Data Science", level: 75, icon: "📊" },
  ]

  const projects = [
    {
      title: "Donation Website",
      status: "In Progress",
      description: "A comprehensive platform for managing charitable donations with real-time tracking and analytics.",
      tech: ["Next.js", "MongoDB", "Stripe"],
      rarity: "Epic",
    },
    {
      title: "Satellite Image Classifier",
      status: "Completed",
      description: "ML model for classifying satellite imagery using deep learning techniques.",
      tech: ["Python", "TensorFlow", "OpenCV"],
      rarity: "Legendary",
    },
    {
      title: "Disaster Monitoring System",
      status: "Completed",
      description: "Real-time disaster detection and alert system using IoT sensors and ML.",
      tech: ["Python", "IoT", "Machine Learning"],
      rarity: "Legendary",
    },
    {
      title: "ML Portfolio Projects",
      status: "Ongoing",
      description: "Collection of various machine learning projects including NLP and computer vision.",
      tech: ["Python", "Scikit-learn", "Pandas"],
      rarity: "Rare",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-950 text-white overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-30"
            animate={{
              x: [0, Math.random() * 100 - 50],
              y: [0, Math.random() * 100 - 50],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Hero Section - Dungeon Gate Opening */}
      <section className="min-h-screen flex items-center justify-center relative">
        <AnimatePresence>
          {isLoaded && (
            <motion.div
              initial={{ scale: 0, rotateY: 90 }}
              animate={{ scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-center z-10"
            >
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mb-8"
              >
                <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
                  Chandra Sekhar Reddy.M
                </h1>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1, duration: 1.5 }}
                  className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto mb-6"
                />
                <p className="text-2xl md:text-3xl text-purple-300 font-semibold">Undergraduate Student • 5th Semester</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-center space-x-4 text-lg">
                  <span className="flex items-center space-x-2">
                    <Sword className="w-5 h-5 text-purple-400" />
                    <span>Web Development</span>
                  </span>
                  <span className="text-purple-500">•</span>
                  <span className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-blue-400" />
                    <span>Machine Learning</span>
                  </span>
                </div>
                <p className="text-purple-200 max-w-2xl mx-auto">
                  CSE Student at Sathyabama Institute • CGPA: 8.0 • Mastering the arts of code and algorithms
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 0.8 }}
                className="mt-12"
              >
                <Button
                  onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
                >
                  Explore My Skills
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Glowing Orbs */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"
        />
      </section>

      {/* Skills Section - Hunter Status Board */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Technical Skills
            </h2>
            <p className="text-purple-300 text-xl">Profile • Skills Unlocked</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/40 border-purple-500/30 p-6 hover:border-purple-400/60 transition-all duration-300 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{skill.icon}</span>
                    <span className="text-purple-400 font-bold">Lv.{skill.level}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{skill.name}</h3>
                  <div className="w-full bg-slate-700 rounded-full h-3 mb-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ delay: index * 0.1 + 0.3, duration: 1 }}
                      viewport={{ once: true }}
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse" />
                    </motion.div>
                  </div>
                  <p className="text-purple-300 text-sm">{skill.level}% Mastery</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section - Dungeon Raids */}
      <section id="projects" className="py-20 px-4 bg-gradient-to-b from-transparent to-slate-950/50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Missions Completed
            </h2>
            <p className="text-purple-300 text-xl">Completed Projects • Key Achievements</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -10 }}
                className="group cursor-pointer"
              >
                <Card className="bg-gradient-to-br from-slate-900/90 to-purple-900/30 border-purple-500/40 p-8 hover:border-purple-400/80 transition-all duration-500 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        project.rarity === "Legendary"
                          ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                          : project.rarity === "Epic"
                            ? "bg-purple-500/20 text-purple-400 border border-purple-500/30"
                            : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                      }`}
                    >
                      {project.rarity}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded text-sm font-semibold ${
                        project.status === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-orange-500/20 text-orange-400"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-purple-200 mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-700/50 text-purple-300 rounded-full text-sm border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  

                  {/* Glowing effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section - Guild Communication */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Let&apos;s Collaborate
            </h2>
            <p className="text-purple-300 text-xl">Ready for the next project? Let&apos;s connect!</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/40 border-purple-500/30 p-6 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <motion.a
                    href="tel:7416559286"
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800/50 hover:bg-purple-800/30 transition-all duration-300 group"
                  >
                    <Phone className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
                    <span className="text-white group-hover:text-purple-200">7416559286</span>
                  </motion.a>

                  <motion.a
                    href="mailto:mcsr8020@gmail.com"
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800/50 hover:bg-purple-800/30 transition-all duration-300 group"
                  >
                    <Mail className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
                    <span className="text-white group-hover:text-purple-200">mcsr8020@gmail.com</span>
                  </motion.a>

                  <motion.a
                    href="https://github.com/Chandrasekhar246800"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, x: 10 }}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800/50 hover:bg-purple-800/30 transition-all duration-300 group"
                  >
                    <Github className="w-6 h-6 text-purple-400 group-hover:text-purple-300" />
                    <span className="text-white group-hover:text-purple-200">Chandrasekhar246800</span>
                  </motion.a>
                </div>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/40 border-purple-500/30 p-6 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6">Send Message</h3>
                
                {/* Status Message */}
                {submitStatus.type && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mb-4 p-3 rounded-lg ${
                      submitStatus.type === 'success'
                        ? 'bg-green-500/20 border border-green-500/30 text-green-400'
                        : 'bg-red-500/20 border border-red-500/30 text-red-400'
                    }`}
                  >
                    {submitStatus.message}
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                      disabled={isSubmitting}
                      className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-300/60 focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      required
                      disabled={isSubmitting}
                      className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-300/60 focus:border-purple-400"
                    />
                  </div>
                  <div>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Your Message"
                      rows={4}
                      required
                      disabled={isSubmitting}
                      className="bg-slate-800/50 border-purple-500/30 text-white placeholder:text-purple-300/60 focus:border-purple-400 resize-none"
                    />
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-purple-500/25 transition-all duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </motion.div>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-purple-300 mb-4">
              © 2024 Chandra Sekhar Reddy M • Personal Portfolio • All Rights Reserved
            </p>
            <p className="text-purple-400/60 text-sm">&quot;Growing Stronger Every Step&quot;</p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}
