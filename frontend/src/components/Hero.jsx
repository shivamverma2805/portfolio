import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload, FaArrowDown } from 'react-icons/fa';
import { ThemeContext } from '../App';

const Hero = () => {
  const { darkMode } = useContext(ThemeContext);

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/shivam012v', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/arpit-verma-18a865297/', label: 'LinkedIn' },
    { icon: FaTwitter, href: 'https://twitter.com/shivam012v', label: 'Twitter' }
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-80 h-80 ${
          darkMode ? 'bg-blue-500/10' : 'bg-blue-500/5'
        } rounded-full mix-blend-multiply filter blur-xl animate-pulse`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 ${
          darkMode ? 'bg-purple-500/10' : 'bg-purple-500/5'
        } rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000`}></div>
        <div className={`absolute -top-20 left-1/2 w-60 h-60 ${
          darkMode ? 'bg-pink-500/10' : 'bg-pink-500/5'
        } rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000`}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center">
          {/* Profile Image */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden  border-4 border-gradient-to-r from-blue-500 to-purple-500 shadow-2xl">
              <img 
                src="arpit.jpg" 
                alt="Arpit Verma"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "arpit.jpeg"; // Fallback image in case of error
                }}
              />
            </div>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className={`text-5xl md:text-7xl font-bold mb-6 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
          >
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Arpit Verma
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mb-8"
          >
            <h2 className={`text-xl md:text-2xl font-medium ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Full Stack Web Developer | React Enthusiast | Lifelong Learner
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className={`text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}
          >
            Passionate about transforming ideas into real-world web solutions using clean code and modern design. 
            I specialize in building responsive, scalable, and interactive web applications.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
              whileTap={{ scale: 0.95 }}
              href="https://drive.google.com/file/d/17BRLOJRSg1axMcSTYFtPsaFBh4zcV1kn/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <FaDownload />
              Download Resume
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('#contact')}
              className={`px-8 py-4 rounded-full font-semibold text-lg border-2 transition-all duration-300 ${
                darkMode 
                  ? 'border-gray-300 text-gray-300 hover:bg-gray-300 hover:text-gray-900' 
                  : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
              }`}
            >
              Get In Touch
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="flex items-center justify-center gap-6 mb-16"
          >
            {socialLinks.map((social, index) => (
              <motion.a
                key={social.label}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full ${
                  darkMode ? 'bg-gray-800 text-gray-300 hover:text-white' : 'bg-gray-100 text-gray-600 hover:text-gray-900'
                } transition-all duration-300 hover:shadow-lg`}
                aria-label={social.label}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.button
              onClick={() => scrollToSection('#about')}
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} hover:text-blue-600 transition-colors duration-300`}
            >
              <FaArrowDown size={24} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;