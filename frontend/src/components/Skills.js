import React from 'react';

const Skills = () => {
  const skillIcons = [
    { name: 'Python', icon: '🐍', color: 'text-yellow-600' },
    { name: 'JavaScript', icon: '⚡', color: 'text-yellow-500' },
    { name: 'React', icon: '⚛️', color: 'text-blue-500' },
    { name: 'Node.js', icon: '🟢', color: 'text-green-600' },
    { name: 'C++', icon: '🔷', color: 'text-blue-700' },
    { name: 'HTML', icon: '🌐', color: 'text-orange-600' },
    { name: 'CSS', icon: '🎨', color: 'text-blue-400' },
    { name: 'MongoDB', icon: '🍃', color: 'text-green-500' },
    { name: 'SQL', icon: '🗄️', color: 'text-gray-600' },
    { name: 'Git', icon: '📚', color: 'text-orange-500' },
    { name: 'GitHub', icon: '🐙', color: 'text-gray-800' },
    { name: 'VS Code', icon: '💻', color: 'text-blue-600' },
    { name: 'Flutter', icon: '📱', color: 'text-blue-400' },
    { name: 'Figma', icon: '🎭', color: 'text-purple-500' },
    { name: 'Firebase', icon: '🔥', color: 'text-orange-500' },
    { name: 'Express', icon: '🚀', color: 'text-gray-700' },
    { name: 'Machine Learning', icon: '🤖', color: 'text-purple-600' },
    { name: 'AI', icon: '🧠', color: 'text-pink-500' },
    { name: 'Data Analysis', icon: '📊', color: 'text-green-600' },
    { name: 'Problem Solving', icon: '🧩', color: 'text-red-500' },
    { name: 'Communication', icon: '💬', color: 'text-blue-500' },
    { name: 'Leadership', icon: '👑', color: 'text-yellow-500' },
    { name: 'Docker', icon: '🐳', color: 'text-blue-600' },
    { name: 'APIs', icon: '🔗', color: 'text-gray-600' }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Technical Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hover over each skill to discover my technical toolkit and capabilities
          </p>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-lg">
          <div className="flex flex-wrap justify-center gap-6">
            {skillIcons.map((skill, index) => (
              <div
                key={index}
                className="group relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 hover:from-blue-50 hover:to-indigo-50 dark:hover:from-blue-900 dark:hover:to-indigo-900 transition-all duration-300 transform hover:scale-110 hover:shadow-lg cursor-pointer"
                title={skill.name}
              >
                <span className="text-2xl group-hover:scale-125 transition-transform duration-200">
                  {skill.icon}
                </span>
                
                {/* Tooltip */}
                <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10 pointer-events-none">
                  {skill.name}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900 dark:border-t-gray-700"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium shadow-lg">
            <span className="mr-2">🚀</span>
            Always Learning & Expanding My Skills
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;