import React from 'react';
import { Calendar, MapPin, Mail, Phone } from 'lucide-react';

const About = () => {
  const personalInfo = [
    { icon: Calendar, label: 'Birthday', value: '12 October 1996' },
    { icon: Phone, label: 'Phone', value: '+1 480-401-8112' },
    { icon: MapPin, label: 'City', value: 'Tempe, AZ' },
    { icon: Mail, label: 'Email', value: 'rajaprerak@gmail.com' },
  ];

  const passions = [
    { 
      name: 'Problem Solving', 
      icon: '🎯', 
      link: 'https://leetcode.com/prerakraja',
      description: 'LeetCode & Algorithm Challenges'
    },
    { 
      name: 'Cooking & Recipe Creation', 
      icon: '🍳', 
      link: 'https://prerakraja.github.io/recipe-haven',
      description: 'Culinary Adventures & Recipe Website'
    },
    { 
      name: 'Content Creation', 
      icon: '✍️', 
      link: 'https://medium.com/@prerakraja',
      description: 'Tech Articles & Blog Posts'
    },
    { 
      name: 'YouTube Vlogging', 
      icon: '📹', 
      link: 'https://youtube.com/@prerakraja',
      description: 'Coding Tutorials & Tech Reviews'
    },
    { 
      name: 'Algorithm Challenges', 
      icon: '🧩', 
      link: 'https://github.com/prerakraja/competitive-programming',
      description: 'Competitive Programming Solutions'
    },
    { 
      name: 'Web Development', 
      icon: '💻', 
      link: 'https://github.com/prerakraja',
      description: 'Full-Stack Web Applications'
    },
    { 
      name: 'AI & Machine Learning', 
      icon: '🤖', 
      link: 'https://github.com/prerakraja/ai-projects',
      description: 'ML Models & AI Applications'
    },
    { 
      name: 'Community Building', 
      icon: '🤝', 
      link: 'https://linkedin.com/in/prerakraja',
      description: 'Tech Community & Networking'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Focused and enthusiastic developer with a keen interest in software development 
                and artificial intelligence. By comprehensive exposure to the underlying concepts 
                and applying them vividly to various projects, my love for these domains came into being.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                I am a passionate individual who thrives to build and apply algorithms to solve 
                real-world industry problems. Currently pursuing my degree in Information Science, 
                I'm constantly exploring new technologies and frameworks to expand my skillset.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {personalInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <info.icon className="text-blue-600 dark:text-blue-400" size={20} />
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{info.label}</p>
                    <p className="font-medium text-gray-900 dark:text-white">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Beyond Code
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {passions.map((passion, index) => (
                  <div
                    key={index}
                    className="bg-white dark:bg-gray-600 px-4 py-2 rounded-lg text-center text-sm font-medium text-gray-700 dark:text-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    {passion}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-blue-100 dark:bg-blue-900 rounded-full mb-4">
                <span className="text-3xl">🎓</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">
                Information Science
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                4th Year Student
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;