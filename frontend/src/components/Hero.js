import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const handleResumeClick = () => {
    // Mock Google Drive link - will be replaced with actual link
    window.open('https://drive.google.com/file/d/your-resume-id/view', '_blank');
  };

  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-[70vh]">
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Hi, I'm <span className="text-blue-600 dark:text-blue-400">Prerak Raja</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 font-medium">
                Software Developer & AI Enthusiast
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
                4th Year Information Science Student passionate about building innovative solutions 
                with cutting-edge technologies and artificial intelligence.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleResumeClick}
                className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <Download className="mr-2" size={20} />
                Resume
              </button>
              <a 
                href="#contact" 
                className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 font-medium rounded-lg transition-colors duration-200"
              >
                Get In Touch
              </a>
            </div>

            <div className="flex space-x-6">
              <a 
                href="mailto:rajaprerak@gmail.com" 
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
              >
                <Mail size={24} />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 mt-12 lg:mt-0 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-400 via-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-6xl font-bold shadow-2xl transform hover:scale-105 transition-transform duration-300">
                <div className="text-center">
                  <div className="text-7xl font-black">PR</div>
                  <div className="text-sm font-medium mt-2 opacity-80">Software Developer</div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl shadow-lg transform hover:rotate-12 transition-transform duration-300">
                👨‍💻
              </div>
              <div className="absolute -bottom-2 -left-4 w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-xl shadow-lg transform hover:-rotate-12 transition-transform duration-300">
                🍳
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;