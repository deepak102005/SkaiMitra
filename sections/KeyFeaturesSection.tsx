"use client";

import { motion } from "framer-motion";
import { FolderKanban, CheckSquare, Target, Library, Bot, Presentation } from "lucide-react";

const features = [
  { icon: FolderKanban, title: "Course Management", desc: "Easily organize and distribute digital learning materials." },
  { icon: CheckSquare, title: "Quizzes & Assessments", desc: "Create interactive tests to evaluate student understanding." },
  { icon: Target, title: "Progress Tracking", desc: "Monitor individual and class-wide academic milestones." },
  { icon: Library, title: "Content Library", desc: "Centralized repository for all educational resources." },
  { icon: Bot, title: "AI Assistant", desc: "Smart 24/7 tutor to help students with difficult concepts." },
  { icon: Presentation, title: "Classroom Management", desc: "Digital tools to manage attendance, behavior, and engagement." },
];

export function KeyFeaturesSection() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { stiffness: 300, damping: 24 } }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-primary-blue/5 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-4"
          >
            Key Features
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-accent-orange mx-auto rounded-full"
          />
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx}
              variants={item}
              className="group p-6 rounded-2xl border border-gray-100 bg-white hover:border-primary-blue/30 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-light-gray flex items-center justify-center mb-6 group-hover:bg-primary-blue transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-primary-blue group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">{feature.title}</h3>
              <p className="text-text-dark/70 leading-relaxed text-left">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
