import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiServer, FiLayout, FiZap } from 'react-icons/fi';

const highlights = [
  { icon: <FiCode />, label: 'Salesforce', desc: 'Apex, LWC, Aura, Visualforce' },
  { icon: <FiServer />, label: 'Integration', desc: 'MuleSoft, REST APIs, SOAP' },
  { icon: <FiLayout />, label: 'Architecture', desc: 'Enterprise solution design' },
  { icon: <FiZap />, label: 'AI & Agents', desc: 'Agentforce & AI automation' },
];

const About = () => {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container" ref={ref}>
        {/* Section Header */}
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
            Get to know me
          </span>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}>
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '60px',
          alignItems: 'center',
        }}>
          {/* Left: Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div style={{
              position: 'relative',
              width: '320px',
              height: '320px',
            }}>
              {/* Decorative ring */}
              <div style={{
                position: 'absolute',
                inset: '-4px',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                background: 'var(--accent-gradient)',
                opacity: 0.6,
                animation: 'morph 8s ease-in-out infinite',
              }} />
              {/* Avatar container */}
              <div style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                background: 'var(--bg-secondary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                animation: 'morph 8s ease-in-out infinite',
              }}>
                <img
                  src={import.meta.env.BASE_URL + 'profile_pic.png'}
                  alt="Sajjad Ahmed"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: 'inherit',
                  }}
                />
              </div>
              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  top: '10%',
                  right: '-20px',
                  padding: '8px 16px',
                  background: 'rgba(102,126,234,0.15)',
                  border: '1px solid rgba(102,126,234,0.3)',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--accent-3)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                🚀 10+ Years
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                style={{
                  position: 'absolute',
                  bottom: '10%',
                  left: '-20px',
                  padding: '8px 16px',
                  background: 'rgba(118,75,162,0.15)',
                  border: '1px solid rgba(118,75,162,0.3)',
                  borderRadius: '12px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#f093fb',
                  backdropFilter: 'blur(10px)',
                }}
              >
                💡 20+ Projects
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Bio */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              marginBottom: '20px',
              lineHeight: 1.3,
            }}>
              A self-motivated{' '}
              <span className="gradient-text-2">Integration Architect</span>
            </h3>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              lineHeight: 1.8,
              marginBottom: '16px',
            }}>
              I'm Sajjad Ahmed, a Certified Salesforce Integration Architect and Senior MuleSoft Developer
              based in Dhaka, Bangladesh. With over 10 years of experience in the software industry,
              I specialize in Salesforce development, enterprise integrations, and AI-driven automation
              with Agentforce.
            </p>
            <p style={{
              color: 'var(--text-secondary)',
              fontSize: '1rem',
              lineHeight: 1.8,
              marginBottom: '32px',
            }}>
              I have successfully developed, deployed, and worked in 20+ different Salesforce orgs
              covering Apex, LWC, Aura, Visualforce, MuleSoft integrations, and more. My journey
              began in PHP and transitioned to Salesforce in 2018. I'm passionate about solving
              complex enterprise challenges and building scalable solutions.
            </p>

            {/* Quick stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '20px',
              marginBottom: '32px',
            }}>
              {[
                { number: '10+', label: 'Years Experience' },
                { number: '20+', label: 'Orgs Delivered' },
                { number: '5', label: 'Certifications' },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: 800,
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {stat.number}
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    marginTop: '4px',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px',
          marginTop: '80px',
        }}>
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass"
              style={{
                padding: '32px 24px',
                textAlign: 'center',
                cursor: 'default',
                transition: 'var(--transition)',
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(102,126,234,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '1.5rem',
                color: 'var(--accent-1)',
              }}>
                {item.icon}
              </div>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                marginBottom: '8px',
              }}>
                {item.label}
              </h4>
              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
              }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes morph {
          0%, 100% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; }
          25% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; }
          50% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; }
          75% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; }
        }
      `}</style>
    </section>
  );
};

export default About;
