"use client";


import { Code2, Database, Shield, Wrench, Users, Target } from "lucide-react";
import { motion } from "framer-motion";

export function Skills() {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Code2,
      skills: [
        "HTML, CSS, JavaScript",
        "Data Analysis & Data Cleaning",
        "Data Visualization & Dashboards",
        "Information Security Fundamentals",
        "IT Support & Troubleshooting",
      ],
    },
    {
      title: "Tools & Technologies",
      icon: Wrench,
      skills: [
        "Microsoft Excel",
        "Microsoft Office 365",
        "Git & GitHub",
        "Jira",
        "Figma",
      ],
    },
    {
      title: "Professional Skills",
      icon: Users,
      skills: [
        "Problem Solving",
        "Communication & Presentation",
        "Scrum & Agile Fundamentals",
        "Time Management",
        "Ethical & Professional Conduct",
      ],
    },
  ];
  
  return (
    <section id="skills" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Skills
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600 p-2 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                </div>
                <ul className="space-y-2">
                  {category.skills.map((skill, skillIdx) => (
                    <li key={skillIdx} className="text-gray-600 flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}