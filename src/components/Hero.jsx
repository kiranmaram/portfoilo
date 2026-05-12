import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* Left Text Content */}
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-xl md:text-2xl font-medium text-gray-600 mb-4">
                Hello, I'm Kiran 👋
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight leading-tight mb-4">
                Software <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-700 to-gray-900">
                  Developer
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                Based in Andhra Pradesh, India. Specializing in Data Engineering with AI & building scalable full-stack applications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors flex items-center gap-2 group"
              >
                Get in touch
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/resume.pdf"
                className="bg-white text-gray-900 border border-gray-200 px-6 py-3 rounded-full font-medium hover:border-gray-300 hover:bg-gray-50 transition-colors flex items-center gap-2"
                download="resume.pdf"
              >
                <Download size={18} />
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right Image/Decorative Content */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-72 h-72 md:w-96 md:h-96"
            >
              {/* Decorative circle */}
              <div className="absolute inset-0 bg-yellow-100 rounded-full animate-pulse opacity-50 blur-3xl"></div>

              {/* Profile Image Container */}
              <div className="relative w-full h-full rounded-full border-2 border-white/50 bg-white/30 backdrop-blur-sm shadow-xl p-4 overflow-hidden flex items-center justify-center group">
                {/* Profile Image */}
                <div className="w-full h-full bg-gray-100 rounded-full overflow-hidden relative flex items-center justify-center">
                  <img
                    src="/kiran.jpg"
                    alt="Kiran Maram Profile"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Decorative floating badges */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 bg-white p-3 rounded-2xl shadow-lg border border-gray-100"
                >
                  <span className="text-2xl">✨</span>
                </motion.div>
                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                  className="absolute bottom-10 -left-6 bg-white p-3 rounded-2xl shadow-lg border border-gray-100"
                >
                  <span className="text-2xl">🚀</span>
                </motion.div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
