import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section highlighting logic
      const sections = navLinks.map(link => link.name.toLowerCase());
      const scrollPosition = window.scrollY + 200; // offset

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-theme-bg/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#home" className="text-2xl font-serif font-bold tracking-wider hover:opacity-75 transition-opacity">
          SWASTIKA
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-widest relative group overflow-hidden transition-colors ${activeSection === link.name.toLowerCase() ? 'text-theme-accentRed' : 'text-theme-text/80 hover:text-theme-text'}`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 w-full h-[1px] transform transition-transform duration-300 ease-out ${activeSection === link.name.toLowerCase() ? 'translate-x-0 bg-theme-accentRed' : '-translate-x-full group-hover:translate-x-0 bg-theme-text'}`} />
              </a>
            ))}
          </div>

          <a
            href="/Swastika_Dey_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-theme-accentRed text-white text-xs uppercase tracking-widest px-4 py-2 font-medium hover:bg-theme-text transition-all duration-300 shadow-sm"
          >
            <FiDownload className="w-3.5 h-3.5" /> Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-theme-text">
            {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-theme-bg border-t border-theme-text/10 py-4 px-6 flex flex-col space-y-4 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-base font-medium uppercase tracking-widest ${activeSection === link.name.toLowerCase() ? 'text-theme-accentRed' : 'text-theme-text/80'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Swastika_Dey_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 bg-theme-accentRed text-white text-sm uppercase tracking-widest px-4 py-2.5 font-medium hover:bg-theme-text transition-colors justify-center mt-2 shadow-sm"
          >
            <FiDownload className="w-4 h-4" /> Download Resume
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
