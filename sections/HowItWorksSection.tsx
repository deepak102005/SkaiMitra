"use client";

import { motion } from "framer-motion";

export function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Setup Your School",
      desc: "Quickly onboard your institution, add administrators, and configure your school's unique digital environment."
    },
    {
      num: "02",
      title: "Create Courses",
      desc: "Teachers can easily build interactive lessons, upload materials, and structure their curriculum online."
    },
    {
      num: "03",
      title: "Track Learning Progress",
      desc: "Monitor student engagement and performance through real-time analytics and automated reporting."
    }
  ];

  return (
    <section className="py-24 bg-light-gray">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-4"
          >
            How SkaiMitra Works
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-1 bg-accent-orange mx-auto rounded-full"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200" />

          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-full bg-white border-4 border-light-gray shadow-md flex items-center justify-center mb-6 relative z-10 group-hover:border-accent-orange transition-colors duration-300">
                <span className="text-3xl font-bold text-primary-blue">{step.num}</span>
              </div>
              <h3 className="text-2xl font-bold text-text-dark mb-4">{step.title}</h3>
              <p className="text-text-dark/70 leading-relaxed max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
