"use client";

import { motion } from "framer-motion";
import { XCircle, CheckCircle2 } from "lucide-react";

export function BeforeAfterSection() {
  const beforePoints = [
    "Manual records and paperwork",
    "Limited insights into student progress",
    "Time consuming grading processes",
    "Scattered educational resources",
    "Difficult parent-teacher communication"
  ];

  const afterPoints = [
    "Automated course management",
    "Real-time analytics and reporting",
    "AI learning assistance",
    "Centralized digital content library",
    "Complete parent visibility"
  ];

  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-4"
          >
            Before vs After SkaiMitra
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-text-dark/70"
          >
            See the transformation your school can achieve with our platform.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {/* Before Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 rounded-2xl p-8 md:p-10 border border-gray-200"
          >
            <div className="inline-block px-4 py-1.5 bg-gray-200 text-gray-700 font-bold rounded-full text-sm mb-8">
              Before SkaiMitra
            </div>
            <ul className="space-y-6">
              {beforePoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-4 opacity-70">
                  <XCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-text-dark text-lg">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* After Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary-blue to-[#0B3B6E]/90 rounded-2xl p-8 md:p-10 premium-shadow relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20" />
            
            <div className="inline-block px-4 py-1.5 bg-accent-orange text-white font-bold rounded-full text-sm mb-8 relative z-10 shadow-md">
              After SkaiMitra
            </div>
            <ul className="space-y-6 relative z-10">
              {afterPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                  <span className="text-white text-lg font-medium">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
