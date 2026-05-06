import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiMonitor, FiDatabase, FiTool, FiCloud
} from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Salesforce',
    icon: <FiMonitor />,
    color: '#667eea',
    skills: [
      { name: 'Apex', level: 95 },
      { name: 'Lightning Web Components', level: 92 },
      { name: 'Aura Components', level: 88 },
      { name: 'Visualforce', level: 90 },
      { name: 'SOQL / SOSL', level: 95 },
      { name: 'Declarative Tools', level: 90 },
      { name: 'Agentforce / AI', level: 82 },
    ],
  },
  {
    title: 'Integration & MuleSoft',
    icon: <FiDatabase />,
    color: '#764ba2',
    skills: [
      { name: 'MuleSoft Anypoint', level: 90 },
      { name: 'REST APIs', level: 95 },
      { name: 'SOAP APIs', level: 85 },
      { name: 'Integration Architecture', level: 92 },
      { name: 'Data Loader / CLI', level: 88 },
      { name: 'Email Services', level: 80 },
      { name: 'Community / Pardot', level: 78 },
    ],
  },
  {
    title: 'Languages & Backend',
    icon: <FiTool />,
    color: '#00d2ff',
    skills: [
      { name: 'JavaScript', level: 90 },
      { name: 'PHP / Laravel', level: 85 },
      { name: 'C / C++', level: 75 },
      { name: 'SQL (Oracle, MySQL)', level: 88 },
      { name: 'PL/SQL', level: 82 },
      { name: 'HTML / CSS / XML', level: 92 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: <FiCloud />,
    color: '#f093fb',
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'SharePoint', level: 75 },
      { name: 'WordPress', level: 80 },
      { name: 'Git & Version Control', level: 88 },
      { name: 'Agile / Scrum', level: 90 },
      { name: 'Technical Documentation', level: 92 },
    ],
  },
];

const techStack = [
  'Salesforce', 'Apex', 'LWC', 'MuleSoft', 'Visualforce', 'SOQL',
  'JavaScript', 'PHP', 'Laravel', 'AWS', 'REST APIs', 'SOAP',
  'Oracle', 'MySQL', 'WordPress', 'Agentforce',
];

const SkillBar = ({ name, level, color, delay, inView }) => (
  <div style={{ marginBottom: '18px' }}>
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
    }}>
      <span style={{
        fontSize: '0.9rem',
        fontWeight: 500,
        color: 'var(--text-primary)',
      }}>
        {name}
      </span>
      <span style={{
        fontSize: '0.8rem',
        fontFamily: 'var(--font-mono)',
        color: color,
        fontWeight: 600,
      }}>
        {level}%
      </span>
    </div>
    <div style={{
      height: '6px',
      background: 'rgba(255,255,255,0.06)',
      borderRadius: '3px',
      overflow: 'hidden',
    }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : { width: 0 }}
        transition={{ duration: 1, delay, ease: 'easeOut' }}
        style={{
          height: '100%',
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          borderRadius: '3px',
          boxShadow: `0 0 10px ${color}40`,
        }}
      />
    </div>
  </div>
);

const Skills = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" className="section-padding" style={{
      position: 'relative',
      background: 'linear-gradient(180deg, transparent 0%, rgba(102,126,234,0.03) 50%, transparent 100%)',
    }}>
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
            What I work with
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            My <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        {/* Skill Category Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '80px',
        }}>
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.15 }}
              className="glass"
              style={{
                padding: '32px 28px',
                transition: 'var(--transition)',
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '28px',
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: `${cat.color}18`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  color: cat.color,
                }}>
                  {cat.icon}
                </div>
                <h3 style={{
                  fontSize: '1.2rem',
                  fontWeight: 700,
                }}>
                  {cat.title}
                </h3>
              </div>

              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={si}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={0.3 + ci * 0.15 + si * 0.05}
                  inView={inView}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3 style={{
            textAlign: 'center',
            fontSize: '1.1rem',
            fontWeight: 600,
            color: 'var(--text-muted)',
            marginBottom: '32px',
          }}>
            Technologies I Love
          </h3>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            {techStack.map((tech, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                style={{
                  padding: '10px 20px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '50px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                  cursor: 'default',
                  transition: 'var(--transition)',
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
