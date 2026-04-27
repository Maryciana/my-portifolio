"use client";


import { motion } from "framer-motion";
import { Code2, Award, FolderOpen, Users } from "lucide-react";

export function Stats() {
  const stats = [
    {
      icon: FolderOpen,
      number: "3+",
      label: "Data Analytics Projects",
      description: "Dashboard & visualization projects completed",
    },
    {
      icon: Award,
      number: "6+",
      label: "Certifications",
      description: "Professional certifications earned",
    },
    {
      icon: Code2,
      number: "5+",
      label: "Technical Skills",
      description: "Programming & analysis tools mastered",
    },
    {
      icon: Users,
      number: "100%",
      label: "Commitment",
      description: "Dedicated to continuous learning",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center text-white"
              >
                <div className="flex justify-center mb-3">
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 + 0.2 }}
                  className="text-4xl font-bold mb-2"
                >
                  {stat.number}
                </motion.div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-blue-100">{stat.description}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}