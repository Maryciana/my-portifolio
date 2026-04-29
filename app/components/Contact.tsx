'use client';


import { Mail, Linkedin, Github } from "lucide-react";
import { motion } from "framer-motion";
import { ContactForm } from "@/app/components/ContactForm";

const EMAIL_LINK =
  "mailto:marycianamaxmillian@gmail.com?subject=Portfolio%20Inquiry";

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
        
        {/* Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}
