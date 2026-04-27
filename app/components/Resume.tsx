"use client";


import { Download, FileText } from "lucide-react";
import { motion } from "framer-motion";

export function Resume() {
  const handleDownload = () => {
    // Create a link element to trigger download
    const a = document.createElement("a");
    // You can replace this with an actual CV file URL
    // For now, this will prompt the user to save as a placeholder
    a.href = "#"; // Replace with actual CV file path when available
    a.download = "Maryciana_Maxmillian_CV.pdf";
    
    // If you want to show an alert when no file is available
    if (a.href === "#") {
      alert("CV file will be available soon. Please contact me directly for my latest resume.");
      return;
    }
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section id="resume" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-gray-900 mb-6 text-center"
        >
          Resume / CV
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-center text-gray-700 mb-12"
        >
          Download my professional resume to learn more about my experience and qualifications
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-50 p-8 rounded-lg shadow-md border border-gray-200"
        >
          <div className="text-center">
            <div className="mb-6">
              <FileText className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <p className="text-gray-900 font-semibold text-lg mb-2">
                Maryciana Maxmillian - CV
              </p>
              <p className="text-gray-600">
                Junior Software Engineer & Data Analyst
              </p>
            </div>

            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              <Download className="w-5 h-5" />
              <span>Download CV (PDF)</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center text-sm text-gray-500"
        >
          <p>💡 CV includes detailed information about my skills, experience, and certifications</p>
        </motion.div>
      </div>
    </section>
  );
}