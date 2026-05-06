import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward } from 'react-icons/fi';

const certifications = [
  {
    name: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
    date: 'Dec 2025',
    credentialId: '7323182',
    color: '#667eea',
    icon: '🤖',
  },
  {
    name: 'Salesforce Certified Integration Architect',
    issuer: 'Salesforce',
    date: 'Mar 2024',
    color: '#764ba2',
    icon: '🏗️',
  },
  {
    name: 'Salesforce Certified Administrator (SCA)',
    issuer: 'Salesforce',
    date: 'Dec 2023',
    color: '#00d2ff',
    icon: '⚙️',
  },
  {
    name: 'MuleSoft Certified Developer',
    issuer: 'MuleSoft',
    date: 'Oct 2021',
    color: '#f093fb',
    icon: '🔗',
  },
  {
    name: 'Salesforce Certified Platform Developer I',
    issuer: 'Salesforce',
    date: 'Oct 2019',
    color: '#43e97b',
    icon: '💻',
  },
];

const education = [
  {
    degree: 'Bachelor of Computer Science and Engineering',
    school: 'Rajshahi University of Engineering & Technology',
    period: '2006 – 2012',
    icon: '🎓',
  },
  {
    degree: 'HSC, Science',
    school: 'Dhaka City College',
    period: '2004 – 2006',
    grade: 'GPA: 4.70',
    icon: '📚',
  },
];

const Certifications = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="certifications" className="section-padding" style={{
      position: 'relative',
      background: 'linear-gradient(180deg, transparent 0%, rgba(118,75,162,0.03) 50%, transparent 100%)',
    }}>
      <div className="container" ref={ref}>
        {/* Certifications */}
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
            Credentials
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            Certifications & <span className="gradient-text">Education</span>
          </h2>
        </motion.div>

        {/* Certifications Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '80px',
        }}>
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="glass"
              style={{
                padding: '28px 24px',
                transition: 'var(--transition)',
                cursor: 'default',
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  background: `${cert.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0,
                }}>
                  {cert.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    marginBottom: '6px',
                    lineHeight: 1.3,
                  }}>
                    {cert.name}
                  </h4>
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiAward /> {cert.issuer}
                    </span>
                    <span>{cert.date}</span>
                  </div>
                  {cert.credentialId && (
                    <span style={{
                      display: 'inline-block',
                      marginTop: '8px',
                      padding: '2px 8px',
                      background: 'rgba(102,126,234,0.1)',
                      borderRadius: '4px',
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--accent-1)',
                    }}>
                      ID: {cert.credentialId}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            textAlign: 'center',
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '32px',
          }}
        >
          Education
        </motion.h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          maxWidth: '800px',
          margin: '0 auto',
        }}>
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
              className="glass"
              style={{
                padding: '28px 24px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{edu.icon}</div>
              <h4 style={{
                fontSize: '1rem',
                fontWeight: 700,
                marginBottom: '8px',
                lineHeight: 1.4,
              }}>
                {edu.degree}
              </h4>
              <p style={{
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                marginBottom: '4px',
              }}>
                {edu.school}
              </p>
              <p style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}>
                {edu.period}
                {edu.grade && ` · ${edu.grade}`}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
