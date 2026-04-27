'use client';


import { Award, Target, Shield, Users } from "lucide-react";
import { motion } from "framer-motion";

export function Certifications() {
  const certifications = [
    { name: "Microsoft Office 365 Certification", provider: "GoodHabitz" },
    { name: "Data Analytics Certification", provider: "DataGirls Tanzania" },
    { name: "Ethics", provider: "GoodHabits" },
    { name: "Scrum Fundamentals", provider: "GoodHabits" },
    { name: "Time Management", provider: "GoodHabits" },
    { name: "Presentation Skills", provider: "GoodHabits" },
  ];
  
  const interests = [
    { title: "Data Analytics & Visualization", icon: Target },
    { title: "Cybersecurity & Information Security", icon: Shield },
    { title: "Women in Technology & Tech Inclusion", icon: Users },
    { title: "Continuous Learning & Skill Development", icon: Award },
  ];
  
  return (
    <section id="certifications" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Certifications & Achievements
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center gap-3 hover:shadow-md hover:border-blue-200 transition-all"
            >
              <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <p className="font-semibold text-gray-900">{cert.name}</p>
                <p className="text-sm text-gray-500">{cert.provider}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold text-gray-900 mb-8 text-center"
        >
          Interests & Focus Areas
        </motion.h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {interests.map((interest, idx) => {
            const Icon = interest.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-blue-600 p-6 rounded-lg shadow-md flex items-center gap-4 hover:shadow-lg hover:bg-blue-700 transition-all"
              >
                <Icon className="w-6 h-6 text-white" />
                <p className="text-white font-medium">{interest.title}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}