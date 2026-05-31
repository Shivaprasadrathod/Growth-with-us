import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { Mail, ArrowRight, Sparkles } from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Home = () => {
  return (
    <div className={`${styles.home} container fade-in`}>
      {/* Dynamic Background Effects */}
      <div className={styles.orb1}></div>
      <div className={styles.orb2}></div>

      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.textContent}>
          <div className={styles.badge}>
            <span className={styles.badgePulse}></span>
            Available for freelance & contract roles
          </div>
          
          <h1 className={styles.title}>
            Crafting Premium <br />
            <span className="text-gradient">Digital Experiences</span> <br />
            As A Senior Developer
          </h1>
          
          <p className={styles.subtitle}>
            Hi, I'm a passionate Software Engineer specialized in building highly-optimized web applications with modern architectures. I transform complex engineering challenges into fluid, premium, responsive user interfaces.
          </p>

          <div className={styles.actions}>
            <Link to="/contact" className="btn btn-primary">
              Let's Connect
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn btn-secondary">
              Explore Portfolio
            </Link>
          </div>

          <div className={styles.socialContainer}>
            <span className={styles.socialText}>Connect with me</span>
            <div className={styles.socialRow}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
                <GithubIcon />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Twitter">
                <TwitterIcon />
              </a>
              <a href="mailto:admin@portfolio.com" className={styles.socialIcon} aria-label="Email">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Visual Showcase (Photo) */}
        <div className={styles.photoContainer}>
          <div className={styles.photoWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80" 
              alt="Professional Portrait" 
              className={styles.profileImage}
            />
          </div>
        </div>
      </section>

      {/* Senior Stats Ribbon */}
      <section className={styles.statsContainer}>
        <div className={styles.statCard}>
          <div className={styles.statVal}>5+</div>
          <div className={styles.statLabel}>Years Experience</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statVal}>40+</div>
          <div className={styles.statLabel}>Completed Projects</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statVal}>100%</div>
          <div className={styles.statLabel}>Client Satisfaction</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statVal}>15+</div>
          <div className={styles.statLabel}>Open Source Tools</div>
        </div>
      </section>
    </div>
  );
};

export default Home;
