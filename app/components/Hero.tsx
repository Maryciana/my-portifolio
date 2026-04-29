"use client";

import Image from "next/image";
import { Github, Linkedin, Mail, MapPin, Download } from "lucide-react";
import { motion } from "framer-motion";

const CV_FILE_PATH = "/Maryciana_Maxmillian_CV.pdf";
const EMAIL_LINK =
  "mailto:marycianamaxmillian@gmail.com?subject=Portfolio%20Inquiry";

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 py-20 bg-white"
    >
      <div className="max-w-5xl w-full">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex-shrink-0"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-600 shadow-xl">
              <Image
                src="/Maryciana.png"
                alt="Maryciana Maxmillian"
                width={320}
                height={320}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 text-center md:text-left space-y-6"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
              Maryciana Maxmillian
            </h1>

            <div className="flex flex-wrap justify-center md:justify-start gap-2 text-lg text-blue-600 font-medium">
              <span>Software Developer</span>
              <span>&bull;</span>
              <span>Data Analyst</span>
              <span>&bull;</span>
              <span>IT Support Specialist</span>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              I am a technology professional with a background in software
              development, data analytics, and IT support. I enjoy turning data
              and technology into practical solutions that improve
              decision-making, productivity, and system reliability.
            </p>

            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-blue-600" />
              <span>Dar es Salaam, Tanzania</span>
            </div>

            <a
              href={CV_FILE_PATH}
              download
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <Download className="w-5 h-5" />
              <span>Download CV (PDF)</span>
            </a>

            <div className="flex justify-center md:justify-start gap-6 pt-4">
              <a
                href="https://github.com/maryciana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/maryciana-maxmillian"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={EMAIL_LINK}
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
