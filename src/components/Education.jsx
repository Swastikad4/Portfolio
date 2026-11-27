import React from 'react';
import { motion } from 'framer-motion';

const education = [
  {
    institution: 'Vellore Institute of Technology, Bhopal',
    degree: 'B.Tech Computer Science',
    score: 'CGPA: 8.68',
    year: 'Expected 2027'
  },
  {
    institution: 'Sinhgad Public School, Lonavala',
    degree: 'Class XII',
    score: '61.6%',
    year: 'Completed'
  },
  {
    institution: 'Sinhgad Public School, Lonavala',
    degree: 'Class X',
    score: '91.8%',
    year: 'Completed'
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 md:px-12 bg-white/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="h-[2px] bg-theme-text w-16" />
            <h2 className="text-4xl md:text-5xl font-bold">Education</h2>
            <div className="h-[2px] bg-theme-text w-16" />
          </div>

          <div className="relative border-l border-theme-text/20 ml-4 md:ml-0 md:mx-auto md:w-[60%] py-4 space-y-12">
            {education.map((edu, index) => (
              <div key={index} className="relative pl-8 md:pl-12">
                <div className="absolute w-3 h-3 bg-theme-text rounded-full -left-[6.5px] top-6" />

                <div>
                  <span className="text-sm font-medium tracking-widest uppercase text-theme-accentGreen mb-2 block">
                    {edu.year}
                  </span>
                  <h3 className="text-2xl font-serif font-bold mb-1">
                    {edu.degree}
                  </h3>
                  <h4 className="text-lg text-theme-text/80 mb-4 font-serif italic">
                    {edu.institution}
                  </h4>
                  <div className="inline-block px-4 py-2 bg-theme-text text-theme-bg text-sm font-medium uppercase tracking-widest">
                    {edu.score}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
