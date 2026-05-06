"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, PieChart, Globe2 } from "lucide-react";

export function KeyBenefitsSection() {
  const benefits = [
    {
      title: "Save Teacher Time",
      desc: "Automated grading and lesson planning tools give teachers more time to focus on instruction.",
      icon: Clock,
    },
    {
      title: "Improve Student Performance",
      desc: "AI-driven personalized learning paths adapt to each student's unique pace and needs.",
      icon: TrendingUp,
    },
    {
      title: "Data Driven Decisions",
      desc: "Comprehensive analytics provide actionable insights for administrators and educators.",
      icon: PieChart,
    },
    {
      title: "Learn Anywhere",
      desc: "Cloud-based platform ensures students can access materials from any device, anywhere.",
      icon: Globe2,
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="benefits" className="py-24 bg-primary-blue relative overflow-hidden">
      {/* Abstract background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border-[20px] border-white/20" />
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border-[15px] border-accent-orange/30" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Key Benefits for Schools
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-white/80 max-w-2xl mx-auto"
          >
            Transform your educational institution with tangible results and improved operational efficiency.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {benefits.map((benefit, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors duration-300 group"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-6 group-hover:bg-accent-orange group-hover:text-white transition-colors duration-300">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-white/70 leading-relaxed text-sm">{benefit.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
