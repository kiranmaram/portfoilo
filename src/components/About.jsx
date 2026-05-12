import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 space-y-6 text-lg text-gray-600"
          >
            <p className="leading-relaxed">
              I am a passionate Computer Science and Engineering student at Koneru Lakshmaiah University, specializing in Data Engineering with AI. I love building scalable, intelligent systems and solving real-world challenges through technology.
            </p>
            <p className="leading-relaxed">
              My core interests lie in bridging the gap between elegant frontend interfaces and robust backend architectures, while integrating data-driven insights. 
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <Target className="text-gray-900" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Problem Solver</h4>
                  <p className="text-xs text-gray-500">Active Hackathon Participant</p>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center gap-3">
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <BookOpen className="text-gray-900" size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Fast Learner</h4>
                  <p className="text-xs text-gray-500">Adaptable to new tech</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <GraduationCap className="text-gray-900" /> Education
              </h3>
              
              <div className="relative pl-8 before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-gray-200">
                <div className="relative mb-8 last:mb-0">
                  <div className="absolute -left-[39px] w-6 h-6 bg-white border-4 border-gray-900 rounded-full"></div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-start mb-2 flex-col sm:flex-row sm:items-center">
                      <h4 className="text-xl font-bold text-gray-900">Koneru Lakshmaiah University</h4>
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full mt-2 sm:mt-0">2023 – 2027</span>
                    </div>
                    <p className="text-gray-600 font-medium mb-1">B.Tech in Computer Science and Engineering</p>
                    <p className="text-sm text-gray-500 mb-4">Specialization: Data Engineering with AI</p>
                    <div className="inline-block bg-yellow-100 text-yellow-800 px-3 py-1 rounded-md text-sm font-semibold">
                      CGPA: 8.61 / 10
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
