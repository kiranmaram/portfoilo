import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Database as DatabaseIcon, Cloud } from 'lucide-react';
import { 
  FaPython, FaDatabase, FaJs, FaReact, FaBootstrap, FaHtml5, FaCss3Alt, 
  FaDocker, FaGitAlt, FaServer, FaKey, FaLock, FaBrain, FaCube, FaInfinity 
} from 'react-icons/fa';
import { 
  SiTailwindcss, SiFastapi, SiDjango, SiPostgresql, SiKubernetes 
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 size={24} />,
      skills: [
        { name: "Python", icon: <FaPython color="#3776AB" /> },
        { name: "SQL", icon: <FaDatabase color="#336791" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        { name: "DSA", icon: <FaBrain color="#6366F1" /> },
        { name: "OOP", icon: <FaCube color="#8B5CF6" /> }
      ]
    },
    {
      title: "Frontend",
      icon: <Layout size={24} />,
      skills: [
        { name: "React.js", icon: <FaReact color="#61DAFB" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss color="#06B6D4" /> },
        { name: "Bootstrap", icon: <FaBootstrap color="#7952B3" /> },
        { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
        { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> }
      ]
    },
    {
      title: "Backend",
      icon: <DatabaseIcon size={24} />,
      skills: [
        { name: "FastAPI", icon: <SiFastapi color="#009688" /> },
        { name: "Django", icon: <SiDjango color="#092E20" /> },
        { name: "RESTful APIs", icon: <FaServer color="#0EA5E9" /> },
        { name: "JWT", icon: <FaKey color="#000000" /> },
        { name: "Bcrypt", icon: <FaLock color="#F59E0B" /> },
        { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> }
      ]
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud size={24} />,
      skills: [
        { name: "Docker", icon: <FaDocker color="#2496ED" /> },
        { name: "Kubernetes", icon: <SiKubernetes color="#326CE5" /> },
        { name: "CI/CD Pipelines", icon: <FaInfinity color="#10B981" /> },
        { name: "Git", icon: <FaGitAlt color="#F05032" /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-20 bg-[#fcfbf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-900 mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span 
                    key={i} 
                    className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 text-gray-700 text-sm px-3 py-1.5 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-lg">{skill.icon}</span>
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
