import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  FiMonitor, FiDatabase, FiTool, FiCloud
} from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Frontend',
    icon: <FiMonitor />,
    color: '#667eea',
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 88 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Redux / Zustand', level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: <FiDatabase />,
    color: '#764ba2',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'REST APIs', level: 92 },
      { name: 'GraphQL', level: 80 },
      { name: 'MongoDB', level: 88 },
      { name: 'PostgreSQL', level: 82 },
    ],
  },
  {
    title: 'Tools & DevOps',
    icon: <FiTool />,
    color: '#00d2ff',
    skills: [
      { name: 'Git & GitHub', level: 95 },
      { name: 'Docker', level: 80 },
      { name: 'CI/CD', level: 78 },
      { name: 'VS Code', level: 95 },
      { name: 'Postman', level: 88 },
      { name: 'Jest / Testing', level: 82 },
    ],
  },
  {
    title: 'Cloud & Other',
    icon: <FiCloud />,
    color: '#f093fb',
    skills: [
      { name: 'AWS', level: 78 },
      { name: 'Firebase', level: 85 },
      { name: 'Vercel / Netlify', level: 90 },
      { name: 'Agile / Scrum', level: 88 },
      { name: 'Figma', level: 80 },
      { name: 'Linux', level: 82 },
    ],
  },
];

const techStack = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'MongoDB',
  'PostgreSQL', 'Docker', 'AWS', 'Tailwind', 'GraphQL', 'Redis',
  'Firebase', 'Git', 'Figma', 'Linux',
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
