import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: "MongoDB Python Developer Certification",
      date: "2026",
      issuer: "MongoDB"
    },
    {
      title: "Automation Anywhere Certification",
      date: "2026",
      issuer: "Automation Anywhere"
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-[#fcfbf7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-white rounded-full mx-auto flex items-center justify-center mb-6 shadow-sm border border-gray-100">
            <Award size={32} className="text-gray-900" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-gray-900 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4"
            >
              <div className="text-green-500 mt-1">
                <CheckCircle size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-900 leading-tight mb-1">{cert.title}</h3>
                <div className="flex items-center gap-3 text-sm text-gray-500 font-medium">
                  {/* <span>{cert.issuer}</span>
                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span> */}
                  <span>Issued in {cert.date}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
