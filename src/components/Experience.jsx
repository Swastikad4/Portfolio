import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: 'Pratinik Infotech',
    role: 'Full Stack Developer',
    duration: 'August 2026 – October 2026',
    description:
      'Worked on developing responsive web applications, building user interfaces, integrating REST APIs, and managing databases. Gained hands-on experience in frontend and backend development, debugging, and version control.',
    highlights: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MySQL',
      'REST APIs',
      'Git & GitHub'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="h-[2px] bg-theme-text w-16" />
            <h2 className="text-4xl md:text-5xl font-bold">Experience</h2>
            <div className="h-[2px] bg-theme-text w-16" />
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative border-l border-theme-text/20 ml-4 md:ml-0 md:mx-auto md:w-[80%] py-4"
              >
                <div className="absolute w-3 h-3 bg-theme-text rounded-full -left-[6.5px] top-6" />
                <div className="pl-8 md:pl-12">
                  <span className="text-sm font-medium tracking-widest uppercase text-theme-accentBlue mb-2 block">
                    {exp.duration}
                  </span>
                  <h3 className="text-2xl font-serif font-bold mb-1">
                    {exp.company}
                  </h3>
                  <h4 className="text-lg text-theme-text/80 mb-4 font-serif italic">
                    {exp.role}
                  </h4>

                  {exp.description && (
                    <p className="text-theme-text/80 mb-6 text-base leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map(highlight => (
                      <span
                        key={highlight}
                        className="px-3 py-1 bg-theme-text/5 text-theme-text/80 text-sm border border-theme-text/10 rounded-none"
                      >
                        {highlight}
                      </span>
                    ))}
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

export default Experience;
