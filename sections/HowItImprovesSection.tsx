"use client";

import { motion } from "framer-motion";
import { Building2, Presentation, GraduationCap, Users } from "lucide-react";

export function HowItImprovesSection() {
  const cards = [
    {
      title: "For School Administrators",
      icon: Building2,
      desc: "Gain centralized control and visibility over entire school operations and performance metrics.",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "For Teachers",
      icon: Presentation,
      desc: "Automate grading, streamline course delivery, and identify students who need help instantly.",
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    {
      title: "For Students",
      icon: GraduationCap,
      desc: "Experience personalized learning journeys with interactive materials and 24/7 AI assistance.",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "For Parents",
      icon: Users,
      desc: "Stay informed with real-time updates on your child's progress, attendance, and achievements.",
      color: "text-purple-600",
      bg: "bg-purple-50"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-4"
          >
            How SkaiMitra Improves Digital Learning
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-dark/70"
          >
            Our platform creates a synergistic environment where every stakeholder benefits.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
            >
              <div className={`w-16 h-16 rounded-full ${card.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`w-8 h-8 ${card.color}`} />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">{card.title}</h3>
              <p className="text-text-dark/70 leading-relaxed text-sm">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
