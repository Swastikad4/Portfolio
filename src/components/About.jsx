import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
            <div className="h-[2px] bg-theme-text flex-grow max-w-[100px]" />
          </div>

          <div className="bg-theme-bg border border-theme-text/20 p-8 md:p-12 shadow-sm">
            <div className="space-y-6 text-lg text-theme-text/80 leading-relaxed">
              <p>
                Some people enjoy using technology, I enjoy understanding how it's built.
              </p>
              <p>
                My journey in Computer Science has been driven by curiosity: learning how systems communicate, how databases handle millions of records, how APIs connect applications, and how intelligent models can enhance user experiences. That curiosity has led me to build full-stack applications, strengthen my problem-solving skills through Data Structures &amp; Algorithms, and explore backend engineering and AI.
              </p>
              <p>
                Every new project teaches me something different, and that's what keeps me excited about software development.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
