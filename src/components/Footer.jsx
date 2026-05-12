import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h2 className="text-xl font-bold">Kiran Maram</h2>
            <p className="text-gray-500 text-sm mt-1">Software Developer</p>
          </div>

          <div className="flex space-x-6">
            <a href="https://github.com/kiranmaram" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors">
              <span className="sr-only">GitHub</span>
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/kiran-maram-613511330/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-600 transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin size={24} />
            </a>

          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-100 text-center md:text-left flex flex-col md:flex-row justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Kiran Maram. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
