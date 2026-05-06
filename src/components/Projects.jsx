import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';

const projects = [
  {
    title: 'Agentforce AI Agent Platform',
    description: 'Implemented Salesforce Agentforce AI agents for business process automation. Configured topics, actions, prompt templates, and integrated with Data Cloud for intelligent customer interactions.',
    image: null,
    tags: ['Agentforce', 'Apex', 'LWC', 'Data Cloud', 'AI'],
    github: '#',
    live: '#',
    category: 'salesforce',
    featured: true,
  },
  {
    title: 'Enterprise Integration Hub',
    description: 'Architected a MuleSoft-based integration platform connecting Salesforce with 10+ external systems including ERP, payment gateways, and legacy databases with real-time data synchronization.',
    image: null,
    tags: ['MuleSoft', 'Salesforce', 'REST API', 'SOAP', 'Oracle'],
    github: '#',
    live: '#',
    category: 'integration',
    featured: true,
  },
  {
    title: 'Custom Salesforce Community Portal',
    description: 'Built a self-service community portal with custom Lightning components, case management, knowledge base, and partner collaboration features serving 5000+ users.',
    image: null,
    tags: ['LWC', 'Aura', 'Community', 'Apex', 'SOQL'],
    github: '#',
    live: '#',
    category: 'salesforce',
    featured: true,
  },
  {
    title: 'Multi-Org Data Migration Suite',
    description: 'Developed a comprehensive data migration toolkit using Apex and DataLoader CLI for migrating complex object hierarchies across 20+ Salesforce orgs with zero data loss.',
    image: null,
    tags: ['Apex', 'DataLoader CLI', 'SOQL', 'Batch', 'REST API'],
    github: '#',
    live: '#',
    category: 'salesforce',
    featured: false,
  },
  {
    title: 'Pardot Marketing Automation',
    description: 'Implemented Pardot marketing automation with custom Salesforce engagement scoring, drip campaigns, and ROI tracking integrated with CRM opportunity data.',
    image: null,
    tags: ['Pardot', 'Salesforce', 'Apex', 'Email Service', 'Integration'],
    github: '#',
    live: '#',
    category: 'integration',
    featured: false,
  },
  {
    title: 'Laravel E-Commerce Platform',
    description: 'Built a full-featured e-commerce platform with Laravel featuring product management, payment processing, order tracking, and admin dashboard before transitioning to Salesforce.',
    image: null,
    tags: ['Laravel', 'PHP', 'MySQL', 'jQuery', 'WordPress'],
    github: '#',
    live: '#',
    category: 'fullstack',
    featured: false,
  },
];

const filters = [
  { key: 'all', label: 'All' },
  { key: 'salesforce', label: 'Salesforce' },
  { key: 'integration', label: 'Integration' },
  { key: 'fullstack', label: 'Full Stack' },
];

const ProjectCard = ({ project, index, inView }) => {
  const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="glass"
      style={{
        overflow: 'hidden',
        transition: 'var(--transition)',
        cursor: 'default',
      }}
    >
      {/* Project Visual */}
      <div style={{
        height: '200px',
        background: gradients[index % gradients.length],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.1)',
        }} />
        <FiCode style={{
          fontSize: '4rem',
          color: 'rgba(255,255,255,0.3)',
          zIndex: 1,
        }} />
        {project.featured && (
          <span style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            padding: '4px 10px',
            background: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(10px)',
            borderRadius: '6px',
            fontSize: '0.7rem',
            fontWeight: 600,
            color: '#fff',
            zIndex: 1,
          }}>
            ⭐ Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: '28px' }}>
        <h3 style={{
          fontSize: '1.2rem',
          fontWeight: 700,
          marginBottom: '12px',
        }}>
          {project.title}
        </h3>

        <p style={{
          fontSize: '0.9rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          marginBottom: '20px',
          minHeight: '60px',
        }}>
          {project.description}
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '6px',
          marginBottom: '20px',
        }}>
          {project.tags.map((tag, ti) => (
            <span key={ti} style={{
              padding: '3px 10px',
              background: 'rgba(102,126,234,0.08)',
              border: '1px solid rgba(102,126,234,0.12)',
              borderRadius: '4px',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-1)',
            }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{
          display: 'flex',
          gap: '12px',
        }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 500,
              color: 'var(--text-secondary)',
              transition: 'var(--transition)',
            }}
          >
            <FiGithub /> Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 16px',
              background: 'var(--accent-gradient)',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 600,
              color: '#fff',
              transition: 'var(--transition)',
            }}
          >
            <FiExternalLink /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="section-padding" style={{
      position: 'relative',
      background: 'linear-gradient(180deg, transparent 0%, rgba(118,75,162,0.03) 50%, transparent 100%)',
    }}>
      <div className="container" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '48px' }}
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
            What I've built
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            display: 'flex',
            gap: '8px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '48px',
          }}
        >
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{
                padding: '10px 24px',
                borderRadius: '10px',
                fontSize: '0.85rem',
                fontWeight: 600,
                background: filter === f.key ? 'var(--accent-gradient)' : 'rgba(255,255,255,0.04)',
                border: `1px solid ${filter === f.key ? 'transparent' : 'rgba(255,255,255,0.08)'}`,
                color: filter === f.key ? '#fff' : 'var(--text-secondary)',
                transition: 'var(--transition)',
                cursor: 'pointer',
              }}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '24px',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={i}
                inView={inView}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          style={{
            textAlign: 'center',
            marginTop: '60px',
          }}
        >
          <a
            href="https://github.com/sajjadahmed"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 32px',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '14px',
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              transition: 'var(--transition)',
            }}
          >
            <FiGithub /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
