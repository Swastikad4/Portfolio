import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="py-8 px-6 text-center border-t border-theme-text/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-theme-text/60 font-medium tracking-widest uppercase">
          © 2026 Swastika Dey
        </p>
        <div className="flex items-center gap-6">
          <a
            href="https://github.com/Swastikad4"
            target="_blank"
            rel="noopener noreferrer"
            className="text-theme-text/70 hover:text-theme-accentRed transition-colors"
            aria-label="GitHub"
          >
            <FiGithub className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/swastika-dey-a9315628a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-theme-text/70 hover:text-theme-accentBlue transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:swastikadey445@gmail.com"
            className="text-theme-text/70 hover:text-theme-accentGreen transition-colors"
            aria-label="Email"
          >
            <FiMail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
