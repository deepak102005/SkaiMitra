"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Users, LineChart, FileQuestion } from "lucide-react";

const features = [
  {
    title: "AI Powered Learning",
    description: "Help students understand concepts faster with AI-powered learning modules that provide interactive explanations and personalized support.",
    icon: BrainCircuit,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    title: "Role Based Dashboards",
    description: "Give administrators, teachers, and students personalized dashboards so everyone can access the tools and information they need instantly.",
    icon: Users,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
  {
    title: "Progress Tracking",
    description: "Track student learning in real time and quickly identify areas where additional support is needed.",
    icon: LineChart,
    color: "text-emerald-600",
    bgColor: "bg-emerald-100",
  },
  {
    title: "Interactive Quizzes",
    description: "Improve knowledge retention through engaging quizzes and assessments that reinforce learning after every lesson.",
    icon: FileQuestion,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

export function WhyChooseSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-6"
          >
            Why Choose SkaiMitra
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-text-dark/70"
          >
            Empower schools with an intelligent learning platform that improves teaching efficiency, enhances student engagement, and provides real-time academic insights.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-light-gray rounded-2xl p-8 hover:premium-shadow transition-all duration-300 border border-gray-100 group"
            >
              <div className={`w-14 h-14 rounded-xl ${feature.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-7 h-7 ${feature.color}`} />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-4 group-hover:text-primary-blue transition-colors">{feature.title}</h3>
              <p className="text-text-dark/70 leading-relaxed text-left">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
