import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLightbulb, FaRocket, FaHeart } from 'react-icons/fa';
import { ThemeContext } from '../App';

const About = () => {
  const { darkMode } = useContext(ThemeContext);

  const highlights = [
    {
      icon: FaCode,
      title: "Clean Code",
      description: "Writing maintainable and scalable code with best practices"
    },
    {
      icon: FaLightbulb,
      title: "Problem Solver",
      description: "Love tackling complex challenges and finding innovative solutions"
    },
    {
      icon: FaRocket,
      title: "Fast Learner",
      description: "Always eager to learn new technologies and frameworks"
    },
    {
      icon: FaHeart,
      title: "Passionate",
      description: "Genuinely passionate about web development and user experience"
    }
  ];

  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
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
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className={`text-2xl md:text-3xl font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Full Stack Developer with a Passion for Excellence
            </h3>
            
            <p className={`text-lg leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              I am a passionate and dedicated Frontend Web Developer with a strong foundation in building responsive, scalable, and interactive user interfaces.

I specialize in transforming ideas into real-world web experiences using clean code, modern design principles, and the latest frontend technologies. My journey in web development is fueled by creativity, curiosity, and a constant drive to learn and grow.
            </p>

            <p className={`text-lg leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              I thrive on challenges and love transforming ideas into real-world web solutions using clean code and 
              modern design principles. My journey in web development has been driven by curiosity, creativity, and 
              a constant desire to learn and grow.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`px-6 py-3 rounded-full ${
                  darkMode ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-800'
                } font-semibold`}
              >
                📍 Greater Noida
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`px-6 py-3 rounded-full ${
                  darkMode ? 'bg-green-600/20 text-green-400' : 'bg-green-100 text-green-800'
                } font-semibold`}
              >
                🌐 Remote Available
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`p-6 rounded-xl ${
                  darkMode ? 'bg-gray-900' : 'bg-white'
                } shadow-lg hover:shadow-xl transition-all duration-300 text-center`}
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full ${
                  darkMode ? 'bg-blue-600/20' : 'bg-blue-100'
                } flex items-center justify-center`}>
                  <item.icon className={`text-2xl ${
                    darkMode ? 'text-blue-400' : 'text-blue-600'
                  }`} />
                </div>
                <h4 className={`text-xl font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {item.title}
                </h4>
                <p className={`${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          viewport={{ once: true }}
          className={`mt-20 p-8 rounded-2xl ${
            darkMode ? 'bg-gradient-to-r from-gray-900 to-gray-800' : 'bg-gradient-to-r from-blue-50 to-purple-50'
          } border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
            {[
              { number: "10+", label: "Months Experience" },
              { number: "5+", label: "Projects Completed" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1 }}
                className="space-y-2"
              >
                <h4 className={`text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`}>
                  {stat.number}
                </h4>
                <p className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;