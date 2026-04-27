'use client';


import { Mail, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";
import { ContactForm } from "@/app/components/ContactForm";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-6 text-center"
        >
          Get In Touch
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-gray-600 mb-12 text-center"
        >
          Interested in working together or discussing opportunities?
        </motion.p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            href="mailto:maryciana.maxmillian@example.com"
            className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all w-full sm:w-auto"
          >
            <Mail className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">maryciana.maxmillian@example.com</p>
            </div>
          </motion.a>
          
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            href="https://linkedin.com/in/maryciana-maxmillian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all w-full sm:w-auto"
          >
            <Linkedin className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="text-sm text-gray-500">LinkedIn</p>
              <p className="font-medium text-gray-900">maryciana-maxmillian</p>
            </div>
          </motion.a>
          
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            href="https://github.com/marycianamaxmillian"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white px-6 py-4 rounded-lg shadow-md border border-gray-200 hover:shadow-lg hover:border-blue-300 transition-all w-full sm:w-auto"
          >
            <Github className="w-6 h-6 text-blue-600" />
            <div className="text-left">
              <p className="text-sm text-gray-500">GitHub</p>
              <p className="font-medium text-gray-900">marycianamaxmillian</p>
            </div>
          </motion.a>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}