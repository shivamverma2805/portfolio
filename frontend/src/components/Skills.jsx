import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, 
  FaGitAlt, FaGithub, FaBootstrap, FaCode 
} from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';
import { ThemeContext } from '../App';

const Skills = () => {
  const { darkMode } = useContext(ThemeContext);

  const skillCategories = [
    {
      title: "Frontend",
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "HTML", level: 95, icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS", level: 90, icon: FaCss3Alt, color: "text-blue-500" },
        { name: "JavaScript", level: 88, icon: FaJs, color: "text-yellow-500" },
        { name: "React.js", level: 85, icon: FaReact, color: "text-cyan-500" },
        { name: "Tailwind CSS", level: 90, icon: SiTailwindcss, color: "text-teal-500" },
        { name: "Bootstrap", level: 85, icon: FaBootstrap, color: "text-purple-500" }
      ]
    },
    {
      title: "Tools & Others",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Git", level: 88, icon: FaGitAlt, color: "text-orange-600" },
        { name: "GitHub", level: 90, icon: FaGithub, color: "text-gray-800" },
        { name: "VS Code", level: 95, icon: FaCode, color: "text-blue-600" }
      ]
    }
  ];

  return (
    <section id="skills" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Skills & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className={`p-8 rounded-2xl ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              } hover:shadow-xl transition-shadow duration-300`}
            >
              <div className="flex items-center mb-8">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mr-4`}>
                  <FaCode className="text-white text-xl" />
                </div>
                <h3 className={`text-2xl font-bold ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {category.title}
                </h3>
              </div>

              <div className="space-y-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: (categoryIndex * 0.1) + (index * 0.05) }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <skill.icon className={`text-2xl ${skill.color} ${darkMode && skill.name === 'GitHub' ? 'text-white' : ''}`} />
                        <span className={`font-semibold ${
                          darkMode ? 'text-gray-200' : 'text-gray-700'
                        }`}>
                          {skill.name}
                        </span>
                      </div>
                      <span className={`text-sm font-medium ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className={`w-full h-3 rounded-full ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    } overflow-hidden`}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: (categoryIndex * 0.1) + (index * 0.1) }}
                        viewport={{ once: true }}
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Visual */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            My Tech Stack
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8">
            {[
              { icon: FaReact, name: "React", color: "text-cyan-500" },
              { icon: SiTailwindcss, name: "Tailwind", color: "text-teal-500" },
              { icon: FaGithub, name: "GitHub", color: "text-gray-600" },
              { icon: FaJs, name: "JavaScript", color: "text-yellow-500" },
              { icon: FaHtml5, name: "HTML", color: "text-orange-500" },
              { icon: FaCss3Alt, name: "CSS", color: "text-blue-500" }
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                whileHover={{ scale: 1.2, y: -10 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col items-center p-4 rounded-xl ${
                  darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-50'
                } shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group`}
              >
                <tech.icon className={`text-4xl ${tech.color} ${
                  darkMode && tech.name === 'GitHub' ? 'text-white' : ''
                } mb-2 group-hover:animate-pulse`} />
                <span className={`text-sm font-medium ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;