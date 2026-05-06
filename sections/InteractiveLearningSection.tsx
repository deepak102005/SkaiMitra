"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export function InteractiveLearningSection() {
  const points = [
    "Visual and interactive lessons",
    "Structured course progression",
    "Concept-based quizzes",
    "Self-paced learning"
  ];

  return (
    <section className="py-24 bg-light-gray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-text-dark mb-6 leading-tight">
              Interactive Learning <span className="text-primary-blue">Experience</span>
            </h2>
            <p className="text-lg text-text-dark/70 mb-8 leading-relaxed text-justify">
              SkaiMitra provides an engaging digital learning environment where students can explore concepts through interactive content and structured lessons. We transform passive studying into an active journey.
            </p>
            
            <ul className="space-y-5">
              {points.map((point, idx) => (
                <motion.li 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 + 0.3 }}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-white transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-accent-orange/10 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-5 h-5 text-accent-orange" />
                  </div>
                  <span className="text-text-dark font-medium text-lg">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right Side: Dashboard UI mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Background decorations */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-primary-blue/10 to-accent-orange/10 rounded-full blur-3xl -z-10" />
            
            <div className="relative rounded-2xl glassmorphism-dark p-3 shadow-2xl border border-white/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-white">
                <Image
                  src="/dashboard.png"
                  alt="Interactive Learning Dashboard"
                  fill
                  className="object-cover object-left-top"
                />
              </div>
            </div>
            
            {/* Decorative floating element */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 glassmorphism rounded-xl p-4 shadow-xl border border-white/40 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600 text-lg">
                  A+
                </div>
                <div>
                  <p className="text-sm font-semibold text-text-dark">Module Complete</p>
                  <p className="text-xs text-text-dark/60">Physics Ch. 4</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
