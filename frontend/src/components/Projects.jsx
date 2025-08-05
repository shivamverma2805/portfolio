import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaReact, FaNode, FaDatabase, FaCss3, FaHtml5 } from 'react-icons/fa';
import { SiTailwindcss, SiFramer, SiMongodb } from 'react-icons/si';
import { ThemeContext } from '../App';

const Projects = () => {
  const { darkMode } = useContext(ThemeContext);

  const projects = [
    {
      id: 1,
      title: "CodersZonee",
      description: "A full-featured coding platform with role-based dashboards for students, tutors, and admins. Built with React, Tailwind, Framer Motion, and Lucide Icons.",
      image: "",
      technologies: [
        { icon: FaReact, name: "React", color: "text-cyan-500" },
        { icon: SiTailwindcss, name: "Tailwind", color: "text-teal-500" },
        { icon: SiFramer, name: "Framer Motion", color: "text-purple-500" }
      ],
      github: "https://github.com/shivam012v/coderszonee",
      live: "https://coderszonee.vercel.app/",
      featured: true,
      category: "Full Stack"
    },
    {
      id: 2,
      title: "GitQuest",
      description: "A gamified learning platform for Git/GitHub with missions and visual progress tracking. Powered by the MERN stack for an engaging learning experience.",
      image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=600&h=400&fit=crop&crop=entropy",
      technologies: [
        { icon: FaHtml5, name: "HTML5", color: "text-green-600" },
        { icon: FaReact, name: "React", color: "text-cyan-500" },
        { icon: FaNode, name: "Node.js", color: "text-green-500" },
        { icon: FaCss3, name: "CSS3 / TailwindCSS", color: "text-blue-600" }
      ],
      github: "https://github.com/shivam012v/GiTQuest",
      live: "https://git-quest-topaz.vercel.app/",
      featured: true,
      category: "Frontend Development"
    },
    {
      id: 3,
      title: "ZippGO – India's New Ride Solution",
      description: "ZippGo is a responsive ride-booking platform built for the Indian market, launched in 2025. It allows users to choose from multiple vehicle types (Mini, Sedan, SUV, Bike) and book rides instantly. The UI focuses on speed, safety, and affordability with a bold, modern design.",
      image: "zippgo.jpeg", 
      technologies: [
        { icon: FaReact, name: "React", color: "text-cyan-500" },
        { icon: FaHtml5, name: "HTML5", color: "text-green-500" },
        { icon: FaCss3, name: "CSS3 / TailwindCSS", color: "text-blue-600" }
        
      ],
      github: "https://github.com/shivam012v/zippGO",
      live: "https://uber-clone-olive-psi.vercel.app/",
      featured: true,
      category: "Frontend Development"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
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
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Here are some of my recent projects that showcase my skills and passion for web development
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-1 gap-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`${
                darkMode ? 'bg-gray-900' : 'bg-white'
              } rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}
            >
              <div className={`grid ${index % 2 === 0 ? 'lg:grid-cols-2' : 'lg:grid-cols-2'} gap-0`}>
                {/* Image Section */}
                <motion.div 
                  className={`relative overflow-hidden ${index % 2 === 0 ? 'order-1' : 'order-2'}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-80 lg:h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Featured
                    </div>
                  )}
                </motion.div>

                {/* Content Section */}
                <div className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                  <div className="mb-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      darkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {project.category}
                    </span>
                  </div>

                  <h3 className={`text-2xl lg:text-3xl font-bold mb-4 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {project.title}
                  </h3>

                  <p className={`text-lg mb-6 leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-4 mb-8">
                    {project.technologies.map((tech, techIndex) => (
                      <motion.div
                        key={techIndex}
                        whileHover={{ scale: 1.1 }}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-full ${
                          darkMode ? 'bg-gray-800' : 'bg-gray-100'
                        }`}
                      >
                        <tech.icon className={`text-lg ${tech.color}`} />
                        <span className={`text-sm font-medium ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          {tech.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-4">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      <FaExternalLinkAlt />
                      <span>Live Demo</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold border-2 transition-all duration-300 ${
                        darkMode 
                          ? 'border-gray-300 text-gray-300 hover:bg-gray-300 hover:text-gray-900'
                          : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
                      }`}
                    >
                      <FaGithub />
                      <span>Source Code</span>
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/shivam012v"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center space-x-3 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
              darkMode 
                ? 'bg-gray-800 text-white hover:bg-gray-700 shadow-lg hover:shadow-xl'
                : 'bg-gray-100 text-gray-900 hover:bg-gray-200 shadow-lg hover:shadow-xl'
            }`}
          >
            <FaGithub className="text-xl" />
            <span>View More Projects</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;