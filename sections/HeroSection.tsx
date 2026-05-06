"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Sparkles, BarChart3, ShieldCheck, PlayCircle } from "lucide-react";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 inset-x-0 h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-blue/5 blur-3xl" />
        <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-accent-orange/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Side: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-8"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-blue/5 border border-primary-blue/10 w-fit">
              <Sparkles className="w-4 h-4 text-accent-orange" />
              <span className="text-sm font-medium text-primary-blue">Digital Learning Platform</span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-text-dark leading-[1.1]">
              YOUR SCHOOL&apos;S <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-blue to-accent-orange">DIGITAL LEARNING</span> PLATFORM
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-text-dark/70 max-w-2xl leading-relaxed text-justify">
              SkaiMitra empowers schools with AI-powered digital learning, smart course management, personalized learning support, quizzes, analytics, and real-time academic insights.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="rounded-full text-base font-semibold shadow-lg shadow-primary-blue/20">
                Learn More
              </Button>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8 border-t border-gray-200/60 mt-8">
              <p className="text-sm font-medium text-text-dark/50 mb-4">TRUSTED CAPABILITIES</p>
              <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:gap-6">
                {[
                  { icon: Sparkles, text: "AI Powered Learning" },
                  { icon: BarChart3, text: "Real-Time Analytics" },
                  { icon: ShieldCheck, text: "Trusted by Schools" },
                  { icon: PlayCircle, text: "Interactive Learning" },
                ].map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm font-medium text-text-dark/80">
                    <badge.icon className="w-4 h-4 text-accent-orange" />
                    <span>{badge.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side: Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative w-full z-10"
          >
            <div className="relative mx-auto w-full max-w-[980px] h-[420px] md:h-[520px] lg:h-[600px] rounded-[2rem] md:rounded-[3rem] border-[16px] md:border-[24px] border-[#2A527A] bg-[#2A527A] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] overflow-hidden group transform perspective-[2000px] rotate-y-[-5deg] rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 transition-all duration-700">
              {/* Inner 3D glare effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/20 pointer-events-none z-10 mix-blend-overlay"></div>

              <div className="relative w-full h-full bg-white rounded-xl md:rounded-2xl overflow-hidden shadow-inner">
                <img
                  src="/dashboard.png"
                  alt="SkaiMitra Dashboard Mockup"
                  className="w-full h-full object-contain object-center"
                />
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -right-4 top-1/4 glassmorphism rounded-xl p-3 md:p-4 shadow-lg border border-white/40 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <BarChart3 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-dark/60 font-medium">Average Score</p>
                    <p className="text-lg font-bold text-text-dark">85%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -left-6 bottom-1/4 glassmorphism rounded-xl p-3 md:p-4 shadow-lg border border-white/40 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-dark/60 font-medium">Assignments</p>
                    <p className="text-lg font-bold text-text-dark">18/25 Done</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
