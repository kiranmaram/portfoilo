import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Activity, Sprout, Database } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "AgriSupport",
      description: "A full-stack smart farming assistant with multi-language support. Built ML models for crop, fertilizer, and drought prediction using environmental data. Includes rule-based nutrient and pest detection.",
      tech: ["React + Vite", "Tailwind CSS", "FastAPI", "PostgreSQL", "Python", "ML", "JWT"],
      github: "https://github.com/kiranmaram",
      icon: <Sprout size={24} />,
      color: "bg-green-50 text-green-700 border-green-200"
    },
    {
      title: "Athlete Performance Analysis",
      description: "Big data analytics platform with secure REST APIs and role-based access control. Processed 10K+ CSV records efficiently. Integrated SMTP notifications and secure data handling.",
      tech: ["React + Vite", "FastAPI", "PostgreSQL", "REST API", "JWT", "Bcrypt", "SMTP"],
      github: "https://github.com/kiranmaram",
      icon: <Activity size={24} />,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      title: "Data Quality Checker Dashboard",
      description: "Automated data profiling platform to analyze CSV/Excel datasets. Implemented real-time checks for null values, duplicates, and anomalies with interactive data visualization capabilities.",
      tech: ["Python", "Pandas", "NumPy", "Streamlit", "Matplotlib"],
      github: "https://github.com/kiranmaram",
      icon: <Database size={24} />,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#fcfbf7] rounded-3xl p-8 border border-gray-100 hover:shadow-lg transition-all flex flex-col group relative overflow-hidden"
            >
              {/* Decorative gradient blob */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-gradient-to-br from-gray-100 to-transparent opacity-50 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border ${project.color}`}>
                {project.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{project.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow relative z-10 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                {project.tech.map((tech, i) => (
                  <span key={i} className="bg-white border border-gray-200 text-gray-600 text-xs px-2.5 py-1 rounded-md font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-3 mt-auto relative z-10">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 flex-1 bg-white border border-gray-200 text-gray-900 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                >
                  <Github size={18} />
                  Code
                </a>
                <button
                  className="flex items-center justify-center gap-2 flex-1 bg-gray-900 text-white py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
