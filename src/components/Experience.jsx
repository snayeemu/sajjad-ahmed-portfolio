import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';

const experiences = [
  {
    role: 'Enterprise Architect',
    company: 'Inovi Solutions',
    location: 'Dhaka, Bangladesh · Hybrid',
    period: 'Jun 2025 – Present',
    description: 'Designing and architecting enterprise-grade Salesforce solutions. Leading technical strategy for complex integrations, overseeing solution design specifications, and driving adoption of Agentforce and AI-powered automation across client organizations.',
    tech: ['Salesforce', 'Apex', 'Agentforce', 'MuleSoft', 'Integration Architecture'],
    current: true,
  },
  {
    role: 'Lead Engineer',
    company: 'MetaDesign Solutions',
    location: 'Dhaka, Bangladesh · Remote',
    period: 'May 2023 – May 2025',
    description: 'Led engineering teams in delivering Salesforce solutions for USA-based clients. Created design specifications and technical documentation, managed requirements analysis, debugging, and oversaw end-to-end software development lifecycle.',
    tech: ['Salesforce', 'LWC', 'Apex', 'MuleSoft', 'Technical Documentation'],
    current: false,
  },
  {
    role: 'Salesforce & MuleSoft Certified Developer',
    company: 'Inovi Solutions',
    location: 'Dhaka, Bangladesh',
    period: 'Sep 2016 – May 2023',
    description: 'Custom application developer in Salesforce across 20+ orgs. Delivered Apex, LWC, Aura, Visualforce, and MuleSoft integrations. Built complex solutions including custom components, integrations, email services, and community portals to meet diverse client requirements.',
    tech: ['Apex', 'LWC', 'Aura', 'Visualforce', 'MuleSoft', 'SOQL'],
    current: false,
  },
  {
    role: 'Software Programmer',
    company: 'Codeboxr',
    location: 'Dhaka, Bangladesh',
    period: 'Aug 2015 – Aug 2016',
    description: 'Custom application developer specializing in Laravel, WordPress, and PHP. Built web applications and content management solutions, establishing a strong foundation in full-stack development before transitioning to the Salesforce ecosystem.',
    tech: ['PHP', 'Laravel', 'WordPress', 'jQuery', 'MySQL'],
    current: false,
  },
];

const Experience = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            color: 'var(--accent-1)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '12px',
            display: 'block',
          }}>
            Where I've worked
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div style={{
          position: 'relative',
          maxWidth: '900px',
          margin: '0 auto',
        }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '24px',
            top: '0',
            bottom: '0',
            width: '2px',
            background: 'linear-gradient(180deg, var(--accent-1), var(--accent-2), transparent)',
          }} className="timeline-line" />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              style={{
                position: 'relative',
                paddingLeft: '72px',
                marginBottom: '48px',
              }}
              className="timeline-item"
            >
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '16px',
                top: '8px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: exp.current ? 'var(--accent-gradient)' : 'var(--bg-secondary)',
                border: `2px solid ${exp.current ? 'var(--accent-1)' : 'rgba(255,255,255,0.15)'}`,
                boxShadow: exp.current ? '0 0 20px rgba(102,126,234,0.4)' : 'none',
                zIndex: 1,
              }} className="timeline-dot" />

              <div className="glass" style={{
                padding: '32px',
                transition: 'var(--transition)',
                position: 'relative',
              }}>
                {exp.current && (
                  <span style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    padding: '4px 12px',
                    background: 'rgba(102,126,234,0.15)',
                    borderRadius: '20px',
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--accent-3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}>
                    Current
                  </span>
                )}

                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  marginBottom: '8px',
                  color: 'var(--text-primary)',
                }}>
                  {exp.role}
                </h3>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px',
                  marginBottom: '16px',
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiBriefcase /> {exp.company}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiMapPin /> {exp.location}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiCalendar /> {exp.period}
                  </span>
                </div>

                <p style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  marginBottom: '20px',
                }}>
                  {exp.description}
                </p>

                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}>
                  {exp.tech.map((t, ti) => (
                    <span key={ti} style={{
                      padding: '4px 12px',
                      background: 'rgba(102,126,234,0.08)',
                      border: '1px solid rgba(102,126,234,0.15)',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--accent-1)',
                      fontWeight: 500,
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-line {
            left: 12px !important;
          }
          .timeline-dot {
            left: 4px !important;
            width: 16px !important;
            height: 16px !important;
          }
          .timeline-item {
            padding-left: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
