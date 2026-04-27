"use client";


import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

export function Experience() {
  const experiences = [
    {
      type: "work",
      title: "Junior Software Engineer",
      organization: "IT Knowledge Hub",
      period: "2025 - Present",
      description: "Participated in sprint-based learning and technical projects, applying software engineering and data analysis skills to real-world scenarios. Collaborated using Jira and GitHub workflows.",
      achievements: [
        "Completed multiple data analytics projects using Excel",
        "Contributed to collaborative software development projects",
        "Gained experience in Agile/Scrum methodologies",
      ],
    },
    {
      type: "work",
      title: "IT Support Specialist",
      organization: "Tanzania Port Authority",
      period: "2022 - 2023",
      description: "Provided comprehensive technical support and troubleshooting services to end users.",
      achievements: [
        "Assisted users with system and software issues",
        "Improved efficiency in digital workflows",
        "Maintained system reliability and user satisfaction",
      ],
    },
    {
      type: "Education",
      title: "Bachelor's Degree in Information Security",
      organization: "Unique Academy",
      period: "2022 - 2025",
      description: "Comprehensive education in cybersecurity, information systems, and technology fundamentals.",
      achievements: [
        "Specialized in Information Security",
        "Strong foundation in data analysis and programming",
        "Developed ethical and professional technology practices",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-12 text-center"
        >
          Experience & Education
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative flex items-center ${
                  idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 z-10">
                  <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-md"></div>
                </div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? "md:pr-12" : "md:pl-12"} pl-20 md:pl-0`}>
                  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-200 transition-all">
                    <div className="flex items-start gap-3 mb-3">
                      {exp.type === "work" ? (
                        <Briefcase className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                      ) : (
                        <GraduationCap className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900">{exp.title}</h3>
                        <p className="text-blue-600 font-medium">{exp.organization}</p>
                        <p className="text-sm text-gray-500 mt-1">{exp.period}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-3">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIdx) => (
                        <li key={achIdx} className="text-gray-600 text-sm flex items-start">
                          <span className="text-blue-600 mr-2">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}