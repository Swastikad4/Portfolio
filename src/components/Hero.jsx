import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-6 relative overflow-hidden">
      {/* Decorative abstract shapes based on the theme */}
      <div className="absolute top-0 right-0 w-[50vw] h-full bg-theme-accentBlue/10 -skew-x-12 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-[40vw] h-[60vh] bg-theme-accentGreen/10 skew-y-6 -translate-x-1/4 -z-10" />

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center z-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-2 md:order-1"
        >
          <p className="text-theme-accentRed font-semibold tracking-[0.3em] uppercase mb-4 text-sm">
            Hi, I'm
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
            Swastika Dey
          </h1>
          <h2 className="text-2xl md:text-3xl font-serif italic text-theme-text/80 mb-6">
            Full Stack Developer & AI/ML Enthusiast
          </h2>
          <p className="text-lg leading-relaxed text-theme-text/70 mb-10 max-w-lg">
            Building scalable web applications with clean, efficient code. Always learning, always creating, always improving.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <a
              href="/Swastika_Dey_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-theme-accentRed text-white px-7 py-3.5 rounded-none font-semibold hover:bg-theme-text transition-all duration-300 uppercase tracking-widest text-sm shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <FiDownload className="w-4 h-4" /> View Resume
            </a>
            <a
              href="#projects"
              className="border-2 border-theme-text px-6 py-3 rounded-none font-medium hover:bg-theme-text hover:text-theme-bg transition-colors uppercase tracking-widest text-sm"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-none font-medium text-theme-text/80 hover:text-theme-text transition-colors uppercase tracking-widest text-sm"
            >
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/Swastikad4" target="_blank" rel="noopener noreferrer" className="text-theme-text/80 hover:text-theme-accentRed transition-colors" aria-label="GitHub">
              <FiGithub className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/swastika-dey-a9315628a/" target="_blank" rel="noopener noreferrer" className="text-theme-text/80 hover:text-theme-accentBlue transition-colors" aria-label="LinkedIn">
              <FiLinkedin className="w-6 h-6" />
            </a>
            <a href="mailto:swastikadey445@gmail.com" className="text-theme-text/80 hover:text-theme-accentGreen transition-colors" aria-label="Email">
              <FiMail className="w-6 h-6" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="order-1 md:order-2 flex justify-center"
        >
          {/* Professional portrait */}
          <div className="w-full max-w-md aspect-square border-2 border-theme-text relative p-4 flex items-center justify-center bg-theme-bg">
            <div className="w-full h-full overflow-hidden bg-theme-accentRed/10 relative">
              <img 
                src="/profile.jpg" 
                alt="Swastika Dey" 
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[radial-gradient(#1c1c1c_2px,transparent_2px)] [background-size:12px_12px] opacity-20 -z-10" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
