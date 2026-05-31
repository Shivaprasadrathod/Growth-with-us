import React from 'react';
import styles from './About.module.css';
import { Code2, Database, LayoutGrid, Terminal, Calendar, GraduationCap, Briefcase } from 'lucide-react';

const About = () => {
  const skillCategories = [
    {
      title: 'Frontend Mastery',
      icon: Code2,
      skills: [
        { name: 'React.js & Router', level: 95 },
        { name: 'JavaScript (ES6+)', level: 90 },
        { name: 'CSS Modules & SASS', level: 88 },
        { name: 'State Management (Redux/Context)', level: 85 },
      ]
    },
    {
      title: 'Backend & Security',
      icon: Database,
      skills: [
        { name: 'Node.js & Express', level: 82 },
        { name: 'Axios & REST Integration', level: 90 },
        { name: 'JWT Security & Auth', level: 88 },
        { name: 'MongoDB / PostgreSQL', level: 78 },
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: Terminal,
      skills: [
        { name: 'Git & Version Control', level: 92 },
        { name: 'Vite & Webpack Builders', level: 88 },
        { name: 'Docker Containers', level: 70 },
        { name: 'GCP / AWS Cloud Systems', level: 75 },
      ]
    }
  ];

  const experiences = [
    {
      date: '2024 - Present',
      role: 'Senior React Architect',
      org: 'TechCorp Innovation Labs',
      desc: 'Orchestrating the development of complex enterprise web products. Improved frontend response times by 30% by implementing code-splitting, custom rendering hooks, and memoization schemas.'
    },
    {
      date: '2022 - 2024',
      role: 'Lead Frontend Developer',
      org: 'VaporWeb Solutions',
      desc: 'Collaborated with international teams to deliver secure SaaS dashboards. Configured robust JWT user sessions, local request caching mechanisms, and structured Axios middleware configurations.'
    },
    {
      date: '2020 - 2022',
      role: 'Software Developer',
      org: 'Stardust Freelancing',
      desc: 'Successfully delivered custom client portfolios, e-commerce storefronts, and internal tools. Standardized mobile responsiveness and polished CSS micro-interactions.'
    }
  ];

  const education = [
    {
      date: '2018 - 2020',
      role: 'M.S. in Computer Science',
      org: 'Global Tech Institute',
      desc: 'Specialized in Software Engineering paradigms, secure communication architectures, and advanced data structuring algorithms.'
    },
    {
      date: '2014 - 2018',
      role: 'B.S. in Software Engineering',
      org: 'State University of Technology',
      desc: 'Foundational coursework in object-oriented programming, systems networking, web technology stacks, and security protocols.'
    }
  ];

  return (
    <div className={`${styles.about} container fade-in`}>
      {/* Title Section */}
      <section className={styles.titleSection}>
        <h1 className={`${styles.mainTitle} text-gradient`}>About Me</h1>
        <p className={styles.introText}>
          I design scalable codebases, optimize layouts, and write reliable APIs. I believe in software structures that are simple to read, robust to execute, and elegant to look at.
        </p>
      </section>

      {/* Skills Section */}
      <section className={styles.skillsSection}>
        <h2 className={styles.sectionTitle}>My Technical Arsenal</h2>
        <div className={styles.skillsGrid}>
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.title} className={styles.skillsCategory}>
                <div className={styles.categoryHeader}>
                  <Icon size={20} className="accent-gradient" style={{ color: 'var(--primary-accent)' }} />
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>
                <div className={styles.skillList}>
                  {category.skills.map((skill) => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillInfo}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillPercent}>{skill.level}%</span>
                      </div>
                      <div className={styles.skillBarContainer}>
                        <div 
                          className={styles.skillBarFill} 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline Section */}
      <section>
        <div className={styles.timelineGrid}>
          {/* Experience Timeline */}
          <div>
            <h2 className={styles.sectionTitle} style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Briefcase size={20} style={{ color: 'var(--primary-accent)' }} />
              Professional Experience
            </h2>
            <div className={styles.timeline}>
              {experiences.map((exp, idx) => (
                <div key={idx} className={styles.timelineItem}>
                  <span className={styles.timelineNode}></span>
                  <div className={styles.timelineCard}>
                    <div className={styles.dateRange}>{exp.date}</div>
                    <h3 className={styles.itemTitle}>{exp.role}</h3>
                    <div className={styles.itemOrg}>{exp.org}</div>
                    <p className={styles.itemDesc}>{exp.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <h2 className={styles.sectionTitle} style={{ textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GraduationCap size={22} style={{ color: 'var(--primary-accent)' }} />
              Education Milestones
            </h2>
            <div className={styles.timeline}>
              {education.map((edu, idx) => (
                <div key={idx} className={styles.timelineItem}>
                  <span className={styles.timelineNode}></span>
                  <div className={styles.timelineCard}>
                    <div className={styles.dateRange}>{edu.date}</div>
                    <h3 className={styles.itemTitle}>{edu.role}</h3>
                    <div className={styles.itemOrg}>{edu.org}</div>
                    <p className={styles.itemDesc}>{edu.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
