import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaAward, FaStar, FaSchool } from 'react-icons/fa';
import { ThemeContext } from '../App';

const Experience = () => {
  const { darkMode } = useContext(ThemeContext);

  const timeline = [
    {
      year: "Aug 2022 - Aug 2026 (Expected)",
      title: "Bachelor of Technology in Computer Science & Engineering",
      organization: "Galgotias University",
      location: "Greater Noida, India",
      description: "Currently pursuing B.Tech in CSE, focusing on software development, data structures, algorithms, and modern web technologies.",
      type: "education",
      skills: ["Programming", "Data Structures", "Web Development", "Software Engineering"]
    },
    {
      year: "Aug 2020 - Aug 2022",
      title: "PCM (Physics, Chemistry, Mathematics)",
      organization: "Dr. D. RAM DAV Public School",
      location: "Patna, India",
      description: "Completed higher secondary education with focus on science and mathematics, building strong analytical and problem-solving foundation.",
      type: "education",
      skills: ["Mathematics", "Physics", "Chemistry", "Analytical Thinking"]
    },
    {
      year: "2023 - Present",
      title: "Full Stack Developer",
      organization: "Freelance",
      description: "Building modern web applications using MERN stack. Focusing on responsive design, performance optimization, and user experience.",
      type: "work",
      skills: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"]
    },
    {
      year: "2021 - Present",
      title: "Frontend Developer",
      organization: "Various Projects",
      description: "Developed multiple frontend projects with emphasis on modern UI/UX design and interactive animations.",
      type: "work",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js"]
    },
    {
      year: "2021 - Present",
      title: "Web Development Journey",
      organization: "Self-Learning",
      description: "Started my web development journey, learning HTML, CSS, JavaScript, and modern frameworks.",
      type: "education",
      skills: ["HTML", "CSS", "JavaScript", "Git"]
    }
  ];

  const achievements = [
    {
      icon: FaCode,
      title: "5+ Projects Completed",
      description: "Successfully delivered various web applications",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: FaAward,
      title: "Clean Code Advocate",
      description: "Following best practices and modern development standards",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: FaStar,
      title: "Continuous Learner",
      description: "Always exploring new technologies and frameworks",
      color: "from-purple-500 to-pink-500"
    }
  ];

  const certifications = [
    {
      title: "Cyber Security Certification ",
      issuer: "- Udemy",
      year: "2023",
      description: "Understanding cybersecurity principles",
    },
    {
      title: "Full Stack Web Development",
      issuer: "Self-Certified",
      year: "2023 - 2024",
      description: "From HTML/CSS to React and Node.js",
    },
    {
      title: "Responsive Web Design",
      issuer: "Self-Certified",
      year: "2022 - Present ",
      description: "Mastering responsive design principles and techniques"
    }
  ];

  return (
    <section id="experience" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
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
            Experience & Journey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"></div>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            My learning journey and professional growth in web development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Professional Timeline
          </h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className={`absolute left-1/2 transform -translate-x-1/2 w-1 h-full ${
              darkMode ? 'bg-gray-700' : 'bg-gray-200'
            }`}></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex ${
                  index % 2 === 0 ? 'justify-end' : 'justify-start'
                } mb-12`}
              >
                <div className={`w-full md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className={`p-6 rounded-xl ${
                      darkMode ? 'bg-gray-800' : 'bg-gray-50'
                    } shadow-lg hover:shadow-xl transition-all duration-300`}
                  >
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 rounded-full ${
                        item.type === 'work' 
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                          : 'bg-gradient-to-r from-green-500 to-emerald-500'
                      } flex items-center justify-center mr-4`}>
                        {item.type === 'work' ? (
                          <FaCode className="text-white text-xl" />
                        ) : (
                          <FaGraduationCap className="text-white text-xl" />
                        )}
                      </div>
                      <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                        darkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {item.year}
                      </span>
                    </div>
                    
                    <h4 className={`text-xl font-bold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {item.title}
                    </h4>
                    
                    <p className={`text-lg font-semibold mb-1 ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {item.organization}
                    </p>

                    {item.location && (
                      <p className={`text-sm mb-3 ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        📍 {item.location}
                      </p>
                    )}
                    
                    <p className={`mb-4 ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline Dot */}
                <div className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full ${
                  item.type === 'work' 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                    : 'bg-gradient-to-r from-green-500 to-emerald-500'
                } border-4 ${darkMode ? 'border-gray-900' : 'border-white'} z-10`}></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Key Achievements
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                } shadow-lg hover:shadow-xl transition-all duration-300 text-center`}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center`}>
                  <achievement.icon className="text-2xl text-white" />
                </div>
                <h4 className={`text-xl font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {achievement.title}
                </h4>
                <p className={`${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h3 className={`text-2xl md:text-3xl font-bold text-center mb-12 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Learning & Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-gray-800' : 'bg-gray-50'
                } shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mr-4`}>
                    <FaAward className="text-white text-xl" />
                  </div>
                  <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                    darkMode ? 'bg-orange-600/20 text-orange-400' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {cert.year}
                  </span>
                </div>
                
                <h4 className={`text-lg font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {cert.title}
                </h4>
                
                <p className={`text-sm font-medium mb-3 ${
                  darkMode ? 'text-orange-400' : 'text-orange-600'
                }`}>
                  {cert.issuer}
                </p>
                
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {cert.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;