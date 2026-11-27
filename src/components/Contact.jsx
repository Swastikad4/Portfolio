import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiPhone, FiMapPin, FiArrowUpRight, FiCheck, FiLoader, FiAlertCircle } from 'react-icons/fi';

// Web3Forms access key connected to swastikadey445@gmail.com
const WEB3FORMS_ACCESS_KEY = "fb3d5fbd-c48f-4e58-afd6-c8fb455a9623";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Fallback if key is not yet set
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE') {
      const subject = encodeURIComponent(`Portfolio Message from ${formData.name}`);
      const body = encodeURIComponent(
        `Hi Swastika,\n\n${formData.message}\n\n---\nFrom: ${formData.name}\nEmail: ${formData.email}`
      );
      window.location.href = `mailto:swastikadey445@gmail.com?subject=${subject}&body=${body}`;
      setStatus('success');
      setFeedback('Opening email app. Add your Web3Forms access key to send silently in the background.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          from_name: formData.name,
          subject: `New Portfolio Message from ${formData.name}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setFeedback('Thank you! Your message has been sent successfully to Swastika.');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus('idle');
          setFeedback('');
        }, 6000);
      } else {
        setStatus('error');
        setFeedback(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to send message right now. Please try again or email directly.');
    }
  };
  return (
    <section id="contact" className="py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">Get In Touch</h2>
            <div className="h-[2px] bg-theme-text flex-grow max-w-[100px]" />
          </div>

          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-xl text-theme-text/80 mb-10 font-serif italic">
                I'm always open to exciting opportunities and meaningful collaborations. Feel free to reach out if you'd like to connect, discuss an idea, or simply say hello. I'd love to hear from you!
              </p>
              
              <div className="space-y-5">
                <a href="tel:+917028446908" className="group flex items-center gap-4 text-lg hover:text-theme-accentBlue transition-colors w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20 group-hover:border-theme-accentBlue transition-colors">
                    <FiPhone className="w-6 h-6" />
                  </span>
                  +91 70284 46908
                </a>
                <a href="mailto:swastikadey445@gmail.com" className="group flex items-center gap-4 text-lg hover:text-theme-accentRed transition-colors w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20 group-hover:border-theme-accentRed transition-colors">
                    <FiMail className="w-6 h-6" />
                  </span>
                  swastikadey445@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/swastika-dey-a9315628a/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-lg hover:text-theme-accentGreen transition-colors w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20 group-hover:border-theme-accentGreen transition-colors">
                    <FiLinkedin className="w-6 h-6" />
                  </span>
                  swastika-dey
                </a>
                <a href="https://github.com/Swastikad4" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-lg hover:text-theme-text transition-colors w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20 group-hover:border-theme-text transition-colors">
                    <FiGithub className="w-6 h-6" />
                  </span>
                  github.com/Swastikad4
                </a>
                <div className="flex items-center gap-4 text-lg text-theme-text/90 w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20">
                    <FiMapPin className="w-6 h-6" />
                  </span>
                  India
                </div>
                <div className="flex items-center gap-4 text-lg w-fit">
                  <span className="p-4 bg-theme-bg border border-theme-text/20 flex items-center justify-center">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                    </span>
                  </span>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-theme-text/60 font-semibold">Availability</div>
                    <div className="text-theme-text font-medium">Open for opportunities</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="space-y-6 bg-white/30 p-8 border border-theme-text/10" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium tracking-widest uppercase mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full bg-theme-bg border-b-2 border-theme-text/20 py-3 px-4 focus:outline-none focus:border-theme-text transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium tracking-widest uppercase mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full bg-theme-bg border-b-2 border-theme-text/20 py-3 px-4 focus:outline-none focus:border-theme-text transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium tracking-widest uppercase mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full bg-theme-bg border-2 border-theme-text/20 p-4 focus:outline-none focus:border-theme-text transition-colors resize-none"
                  required
                />
              </div>
              <button 
                type="submit"
                disabled={status === 'loading'}
                className="group flex items-center gap-2 bg-theme-text text-theme-bg px-8 py-4 font-medium uppercase tracking-widest text-sm hover:bg-theme-accentRed transition-colors duration-300 w-full justify-center disabled:opacity-60 cursor-pointer"
              >
                {status === 'loading' ? (
                  <>
                    <FiLoader className="w-5 h-5 animate-spin" />
                    Sending Message...
                  </>
                ) : status === 'success' ? (
                  <>
                    <FiCheck className="w-5 h-5 text-emerald-400" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    Send Message
                    <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>

              {feedback && (
                <div className={`p-4 text-sm font-medium border flex items-center gap-2.5 transition-all ${
                  status === 'success'
                    ? 'bg-emerald-500/10 text-emerald-800 border-emerald-500/30'
                    : 'bg-red-500/10 text-red-800 border-red-500/30'
                }`}>
                  {status === 'success' ? (
                    <FiCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <FiAlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
