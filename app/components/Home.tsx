"use client";


import { motion } from "framer-motion";
import { ArrowDown, Code2, Database, Shield } from "lucide-react";

export function Home() {
  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl w-full relative z-10">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              Welcome to My Portfolio
            </h1>
            <p className="text-2xl md:text-3xl text-blue-100 font-light">
              Maryciana Maxmillian
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-blue-50 max-w-3xl mx-auto leading-relaxed"
          >
            Transforming data into insights • Building secure solutions • Empowering through technology
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 pt-8"
          >
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                <Code2 className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Software Development</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                <Database className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">Data Analytics</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-white">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full">
                <Shield className="w-8 h-8" />
              </div>
              <span className="text-sm font-medium">IT Security</span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={scrollToAbout}
            className="mt-12 inline-flex items-center gap-2 bg-white text-blue-800 px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl font-semibold"
          >
            <span>Explore My Work</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </motion.button>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-blue-100">
          <span className="text-sm">Scroll to discover</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}