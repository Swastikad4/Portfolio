import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'SeekVerse',
    description: 'An AI-powered research platform that simplifies academic paper discovery and understanding. It uses multi-agent workflows and Retrieval-Augmented Generation (RAG) to help users explore research papers, generate explanations, discover relevant resources, and create personalized learning paths.',
    tech: ['Python', 'React.js', 'RAG', 'LangGraph', 'ChromaDB', 'SQLite', 'MCP', 'Docker'],
    category: 'AI / RAG',
    github: 'https://github.com/Swastikad4/SeekVerse',
    live: '#',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/SeekVerse', icon: FiGithub }
    ],
    accent: 'bg-theme-accentGreen/20'
  },
  {
    title: 'RepoX',
    description: 'An AI-powered code intelligence platform that analyzes GitHub repositories, understands code relationships, and automatically generates interactive software architecture diagrams using multi-agent AI workflows.',
    tech: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'LangGraph', 'Tree-sitter', 'NetworkX', 'Docker'],
    category: 'AI / RAG',
    github: 'https://github.com/Swastikad4/RepoX',
    live: '#',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/RepoX', icon: FiGithub }
    ],
    accent: 'bg-theme-accentRed/20'
  },
  {
    title: 'TaskFlow',
    description: 'A collaborative task management platform designed to streamline team workflows, organize tasks, and improve productivity. Features include secure authentication, task creation and management, team collaboration, and real-time updates using Socket.IO.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Socket.IO'],
    category: 'Full Stack',
    github: 'https://github.com/Swastikad4/TaskFlow',
    live: 'https://task-flow-delta-blue.vercel.app/login',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/TaskFlow', icon: FiGithub },
      { name: 'Live Demo', url: 'https://task-flow-delta-blue.vercel.app/login', icon: FiExternalLink }
    ],
    accent: 'bg-theme-accentBlue/20'
  },
  {
    title: 'AI-Powered Transaction Processing Pipeline',
    description: 'A scalable transaction processing platform that supports CSV uploads, asynchronous processing, AI-powered categorization, and anomaly detection.',
    tech: ['FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Gemini AI', 'Docker'],
    category: 'AI / RAG',
    github: 'https://github.com/Swastikad4/AI-Powered-Transaction-Processing-Pipeline',
    live: 'https://ai-powered-transaction-processing.onrender.com',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/AI-Powered-Transaction-Processing-Pipeline', icon: FiGithub },
      { name: 'Live Demo', url: 'https://ai-powered-transaction-processing.onrender.com', icon: FiExternalLink }
    ],
    accent: 'bg-theme-accentRed/20'
  },
  {
    title: 'Solo Travel Platform',
    description: 'A MERN Stack travel application for destination discovery, trip planning, itinerary management, and user authentication with a responsive UI.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    category: 'Full Stack',
    github: 'https://github.com/Swastikad4/Solo-Travel',
    live: 'https://solo-travel-app-kahc.vercel.app/',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/Solo-Travel', icon: FiGithub },
      { name: 'Live Demo', url: 'https://solo-travel-app-kahc.vercel.app/', icon: FiExternalLink }
    ],
    accent: 'bg-theme-accentBlue/20'
  },
  {
    title: 'Backend Ledger',
    description: 'A secure backend ledger system with JWT authentication, CRUD APIs, optimized MongoDB schema, and RESTful architecture.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
    category: 'Backend',
    github: 'https://github.com/Swastikad4/Backend-Ledger',
    live: 'https://backend-ledger-mg45.onrender.com',
    links: [
      { name: 'GitHub', url: 'https://github.com/Swastikad4/Backend-Ledger', icon: FiGithub },
      { name: 'Live Demo', url: 'https://backend-ledger-mg45.onrender.com', icon: FiExternalLink }
    ],
    accent: 'bg-theme-accentGreen/20'
  }
];

const categories = ['All', 'AI / RAG', 'Full Stack', 'Backend'];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const filteredProjects = projects.filter(project => 
    filter === 'All' ? true : project.category === filter
  );

  return (
    <section id="projects" className="py-24 px-6 md:px-12 bg-white/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-8 mb-16 justify-between">
            <div className="flex items-center gap-4">
              <h2 className="text-4xl md:text-5xl font-bold text-theme-text">Featured Work</h2>
              <div className="h-[2px] bg-theme-text flex-grow max-w-[100px]" />
            </div>
            
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-3">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-none text-sm font-medium uppercase tracking-widest transition-colors border ${
                    filter === cat 
                      ? 'bg-theme-text text-theme-bg border-theme-text' 
                      : 'bg-transparent text-theme-text/80 border-theme-text/20 hover:border-theme-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.title}
                  whileHover={{ y: -6 }}
                  className="group flex flex-col border border-theme-text/20 bg-theme-bg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className={`h-48 ${project.accent} flex flex-col items-center justify-center p-6 text-center border-b border-theme-text/10`}>
                    <span className="text-xs font-semibold uppercase tracking-widest text-theme-text/50 mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-theme-text leading-snug">
                      {project.title}
                    </h3>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <p className="text-theme-text/70 mb-6 flex-grow text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs font-medium uppercase tracking-wider text-theme-text/50">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-theme-text/10 mt-auto">
                      {project.links.map(link => (
                        <a 
                          key={link.name}
                          href={link.url}
                          target={link.url.startsWith('http') ? '_blank' : undefined}
                          rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-1.5 text-sm uppercase tracking-widest font-medium text-theme-text/80 hover:text-theme-accentRed transition-colors"
                        >
                          <link.icon className="w-4 h-4" />
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
