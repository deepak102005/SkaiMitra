"use client";

import { motion } from "framer-motion";
import { Lock, Smile, Smartphone, School } from "lucide-react";

export function TrustSection() {
  const cards = [
    {
      title: "Secure Platform",
      desc: "Enterprise-grade security ensuring student data is always protected.",
      icon: Lock,
    },
    {
      title: "Easy to Use",
      desc: "Intuitive interfaces designed for minimal training and high adoption.",
      icon: Smile,
    },
    {
      title: "Works on All Devices",
      desc: "Fully responsive platform accessible from desktops, tablets, and phones.",
      icon: Smartphone,
    },
    {
      title: "Built for Schools",
      desc: "Tailored specifically for educational workflows and district requirements.",
      icon: School,
    }
  ];

  return (
    <section className="py-24 bg-light-gray relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-text-dark mb-4"
          >
            Why Schools Trust SkaiMitra
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glassmorphism rounded-2xl p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-blue/5 flex items-center justify-center mb-6">
                <card.icon className="w-7 h-7 text-primary-blue" />
              </div>
              <h3 className="text-xl font-bold text-text-dark mb-3">{card.title}</h3>
              <p className="text-text-dark/70 text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
