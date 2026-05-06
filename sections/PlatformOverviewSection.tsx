"use client";

import { motion } from "framer-motion";
import { Shield, BookOpen, User, CheckCircle2 } from "lucide-react";

export function PlatformOverviewSection() {
  const dashboards = [
    {
      title: "Administrator Dashboard",
      icon: Shield,
      color: "bg-blue-50 text-blue-600",
      borderColor: "border-blue-100",
      features: [
        "Manage students and teachers",
        "Control courses and classes",
        "Monitor platform usage",
        "Generate performance reports"
      ]
    },
    {
      title: "Teacher Dashboard",
      icon: BookOpen,
      color: "bg-orange-50 text-orange-600",
      borderColor: "border-orange-100",
      features: [
        "Create lessons and assignments",
        "Manage classroom activities",
        "Track student performance",
        "Provide feedback to students"
      ]
    },
    {
      title: "Student Dashboard",
      icon: User,
      color: "bg-emerald-50 text-emerald-600",
      borderColor: "border-emerald-100",
      features: [
        "Access lessons and courses",
        "Complete quizzes and assignments",
        "Track learning progress",
        "Engage with interactive content"
      ]
    }
  ];

  return (
    <section id="platform" className="py-24 bg-light-gray">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-6"
          >
            Platform Overview
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-dark/70"
          >
            A unified ecosystem designed for everyone in your school. Tailored experiences ensure users have exactly what they need to succeed.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {dashboards.map((dashboard, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className={`bg-white rounded-2xl p-8 border ${dashboard.borderColor} shadow-sm hover:premium-shadow transition-all duration-300 relative overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-black/5 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
              
              <div className={`w-16 h-16 rounded-2xl ${dashboard.color} flex items-center justify-center mb-8`}>
                <dashboard.icon className="w-8 h-8" />
              </div>
              
              <h3 className="text-2xl font-bold text-text-dark mb-6">{dashboard.title}</h3>
              
              <ul className="space-y-4">
                {dashboard.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-orange shrink-0 mt-0.5" />
                    <span className="text-text-dark/80 font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
