import React from 'react';
import { Code, Database, Palette, GitBranch, Brain, MessageSquare } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['Python', 'C', 'C++', 'HTML', 'CSS', 'JavaScript'],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Frameworks',
      icon: GitBranch,
      skills: ['React.js', 'Flutter'],
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Databases/Cloud',
      icon: Database,
      skills: ['MongoDB', 'SQL'],
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Design Tools',
      icon: Palette,
      skills: ['Figma'],
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Developer Tools',
      icon: GitBranch,
      skills: ['Git', 'GitHub', 'Visual Studio Code'],
      color: 'from-gray-600 to-gray-800'
    },
    {
      title: 'Emerging Tech',
      icon: Brain,
      skills: ['Prompt Engineering'],
      color: 'from-indigo-500 to-purple-600'
    },
    {
      title: 'Soft Skills',
      icon: MessageSquare,
      skills: ['Communication', 'Strategic Thinking', 'Team Management'],
      color: 'from-teal-500 to-blue-600'
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Key Skills
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive set of technical and soft skills developed through academic projects and practical experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} mr-4`}>
                  <category.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {skill}
                    </span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full mx-0.5 ${
                            i < (skillIndex % 3 + 3) 
                              ? `bg-gradient-to-r ${category.color}` 
                              : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-full font-medium">
            <Brain className="mr-2" size={20} />
            Always Learning & Growing
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;