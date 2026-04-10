import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import './index.css';

// --- Icons ---
const Twitter = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const Linkedin = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Instagram = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

function App() {
  const [activeSection, setActiveSection] = useState(null); // 'about', 'projects', 'contact'

  const frameVariants = {
    hidden: { opacity: 0.5, scale: 0.99 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  const sectionVariants = {
    initial: { y: "100%" },
    animate: { y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
    exit: { y: "100%", transition: { duration: 0.6, ease: "easeInOut" } }
  };

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.6 } }
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.8 } }
  };

  const SocialLinks = () => (
    <motion.div className="bottom-left" initial="hidden" animate="visible" variants={contentVariants}>
      <motion.a href="#" aria-label="Twitter"><Twitter className="social-icon" /></motion.a>
      <motion.a href="#" aria-label="LinkedIn"><Linkedin className="social-icon" /></motion.a>
      <motion.a href="#" aria-label="Instagram"><Instagram className="social-icon" /></motion.a>
    </motion.div>
  );

  const RoleTags = () => (
    <motion.div className="bottom-right" initial="hidden" animate="visible" variants={contentVariants}>
      <div className="role-text">Web Designer</div>
      <div className="role-text">& Developer</div>
    </motion.div>
  );

  return (
    <motion.div className="portfolio-frame" initial="hidden" animate="visible" variants={frameVariants}>
      
      {/* --- Main Navigation --- */}
      <motion.nav className="nav-bar" variants={navVariants}>
        <div className="nav-brand" onClick={() => setActiveSection(null)} style={{ cursor: 'pointer' }}>
          © Joy Design & Development
        </div>
        <div className="nav-links">
          <span className="nav-link" onClick={() => setActiveSection('about')}>About</span>
          <span className="nav-link" onClick={() => setActiveSection('projects')}>Projects</span>
          <span className="nav-link" onClick={() => setActiveSection('contact')}>Contact</span>
        </div>
      </motion.nav>

      {/* --- Landing / Hero Section --- */}
      <main className="main-content">
        <motion.h1 className="name-bg">JOY</motion.h1>
        <motion.h1 className="name-fg">JOY</motion.h1>
      </main>

      <SocialLinks />
      <RoleTags />

      {/* --- Modal Sections --- */}
      <AnimatePresence>
        {activeSection === 'about' && (
          <motion.section 
            className="section-view"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="close-section" onClick={() => setActiveSection(null)}>
              <X size={20} /> Close
            </div>
            <div className="about-content">
              <h2 className="about-header">Creative<br/>Soul.</h2>
              <div className="about-text">
                <p>I am <span>Joy</span>, a designer and developer who believes that every pixel should tell a story. With a background in art direction and high-end web development, I bridge the gap between <span>aesthetics and performance</span>.</p>
                <br/>
                <p>Based in the digital landscape, I create immersive experiences for brands that dare to lead. My approach is minimalist, editorial, and always <span>human-centric</span>.</p>
              </div>
            </div>
          </motion.section>
        )}

        {activeSection === 'projects' && (
          <motion.section 
            className="section-view"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="close-section" onClick={() => setActiveSection(null)}>
              <X size={20} /> Close
            </div>
            <div className="projects-scroll">
              {[
                { id: '01', title: 'Ephemeral', meta: 'E-commerce' },
                { id: '02', title: 'Mono Chrono', meta: 'Portfolio' },
                { id: '03', title: 'Aether', meta: 'Web App' },
                { id: '04', title: 'Luminal', meta: 'Branding' }
              ].map((p) => (
                <div key={p.id} className="project-item">
                  <div className="project-title">{p.title}</div>
                  <div className="project-meta">{p.id} — {p.meta}</div>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {activeSection === 'contact' && (
          <motion.section 
            className="section-view"
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <div className="close-section" onClick={() => setActiveSection(null)}>
              <X size={20} /> Close
            </div>
            <div className="contact-container">
              <a href="mailto:[EMAIL_ADDRESS]" className="contact-big-link">Say Hello</a>
              <p style={{ marginTop: '2rem', opacity: 0.5, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                Open for collaborations 2026/27
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

    </motion.div>
  );
}

export default App;
