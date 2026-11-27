import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['C++', 'Python', 'Java', 'JavaScript', 'SQL', 'HTML', 'CSS']
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'Tailwind CSS']
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets', 'JWT']
  },
  {
    title: 'Databases & Tools',
    skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Git', 'GitHub', 'Postman']
  },
  {
    title: 'AI Integration',
    skills: ['RAG', 'LangChain', 'LangGraph', 'ChromaDB', 'Qdrant', 'OpenAI API', 'Gemini API', 'Groq API']
  },
  {
    title: 'Fundamental Coursework',
    skills: ['Data Structures', 'Analysis of Algorithms', 'OOP', 'AI', 'DBMS', 'Operating Systems']
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16 justify-end">
            <div className="h-[2px] bg-theme-text flex-grow max-w-[100px]" />
            <h2 className="text-4xl md:text-5xl font-bold">Skills</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <motion.div 
                key={category.title}
                whileHover={{ y: -4 }}
                className="bg-theme-bg p-6 rounded-none shadow-sm border border-theme-text/20 hover:border-theme-text transition-colors duration-300"
              >
                <h3 className="text-xl font-serif font-bold text-theme-text mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map(skill => (
                    <span 
                      key={skill} 
                      className="px-3 py-1.5 bg-theme-text/5 text-theme-text/80 text-sm border border-theme-text/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
