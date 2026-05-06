"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative py-28 bg-[#041E3A] overflow-hidden">
      {/* Animated background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-blue via-accent-orange/20 to-primary-blue rounded-full blur-[120px] opacity-40 animate-pulse" />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-4xl relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Start Your Digital Learning Journey
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Transform your school with a smarter learning platform that improves teaching efficiency, student engagement, and academic performance.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Button size="lg" className="rounded-full bg-accent-orange hover:bg-accent-orange/90 text-white font-semibold shadow-[0_0_20px_rgba(247,147,30,0.3)]">
            Learn More
          </Button>
          <Button size="lg" variant="outline" className="rounded-full border-white/20 text-white hover:bg-white/10 font-semibold backdrop-blur-sm">
            Explore Platform
          </Button>
        </motion.div>
      </div>

      {/* Floating decorative elements */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute top-20 left-[10%] w-24 h-24 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hidden lg:block"
      />
      <motion.div 
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-[10%] w-32 h-32 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm hidden lg:block"
      />
    </section>
  );
}
