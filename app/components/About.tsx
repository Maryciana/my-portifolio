'use client';


import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-8 text-center"
        >
          About Me
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 text-gray-600 leading-relaxed bg-white p-8 rounded-lg shadow-sm border border-gray-200"
        >
          <p>
            I am a Junior Software Engineer and Data Analyst with a Bachelor's background in 
            Information Security. My experience spans IT support, data analysis, and software 
            development, with a strong interest in cybersecurity and data-driven problem solving.
          </p>
          
          <p>
            I have worked on multiple hands-on projects involving data cleaning, analysis, 
            visualization, and dashboard creation, using tools such as Microsoft Excel and modern 
            analytics techniques. I am also experienced in supporting users, troubleshooting systems, 
            and improving digital workflows.
          </p>
          
          <p>
            I am continuously learning and actively building skills that allow me to contribute 
            effectively to real-world technology challenges, particularly in data analytics, 
            cybersecurity, and software development.
          </p>
        </motion.div>
      </div>
    </section>
  );
}