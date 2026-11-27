import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink, FiCalendar } from 'react-icons/fi';

const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'Certified',
    credentialUrl:
      'https://github.com/Swastikad4/Certificate/blob/main/AWS%20Certified%20Cloud%20Practitioner%20certificate.pdf',
    skills: ['AWS', 'Cloud Computing', 'Security & Compliance', 'Cloud Architecture']
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Certifications</h2>
            <div className="h-[2px] bg-theme-text flex-grow max-w-[100px]" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-theme-bg border border-theme-text/20 p-6 flex flex-col justify-between hover:border-theme-text transition-colors shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="p-3 bg-theme-text/5 border border-theme-text/10 text-theme-accentRed">
                      <FiAward className="w-5 h-5" />
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-theme-text/60">
                      <FiCalendar className="w-3.5 h-3.5" />
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-medium text-theme-text/70 mb-4 font-serif italic">
                    {cert.issuer}
                  </p>

                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-2.5 py-1 bg-theme-text/5 border border-theme-text/10 text-theme-text/80 uppercase tracking-wider"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {cert.credentialUrl && cert.credentialUrl !== '#' && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-theme-accentBlue hover:underline mt-auto pt-4 border-t border-theme-text/10"
                  >
                    View Credential
                    <FiExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;