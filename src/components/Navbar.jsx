import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const top = el.offsetTop - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 48px',
          background: scrolled ? 'rgba(10, 10, 26, 0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'all 0.3s ease',
        }}
      >
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            background: 'var(--accent-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em',
          }}
        >
          SA.
        </a>

        {/* Desktop Nav */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              style={{
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: activeSection === link.href.slice(1) ? '#fff' : 'var(--text-secondary)',
                background: activeSection === link.href.slice(1) ? 'rgba(102, 126, 234, 0.15)' : 'transparent',
                transition: 'var(--transition)',
                position: 'relative',
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Sajjad_Ahmed_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginLeft: '12px',
              padding: '10px 24px',
              background: 'var(--accent-gradient)',
              borderRadius: '10px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: '#fff',
              transition: 'var(--transition)',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)',
            }}
          >
            Resume
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            display: 'none',
            background: 'none',
            color: 'white',
            fontSize: '1.5rem',
            padding: '4px',
          }}
        >
          {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="mobile-menu"
            style={{
              position: 'fixed',
              top: 'var(--nav-height)',
              right: 0,
              bottom: 0,
              width: '280px',
              background: 'rgba(10, 10, 26, 0.98)',
              backdropFilter: 'blur(20px)',
              zIndex: 999,
              padding: '32px 24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              borderLeft: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                style={{
                  padding: '14px 20px',
                  borderRadius: '12px',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: activeSection === link.href.slice(1) ? '#fff' : 'var(--text-secondary)',
                  background: activeSection === link.href.slice(1) ? 'rgba(102, 126, 234, 0.15)' : 'transparent',
                }}
              >
                {link.name}
              </motion.a>
            ))}
            <a
              href="/Sajjad_Ahmed_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                marginTop: '16px',
                padding: '14px 24px',
                background: 'var(--accent-gradient)',
                borderRadius: '12px',
                fontSize: '0.95rem',
                fontWeight: 600,
                color: '#fff',
                textAlign: 'center',
              }}
            >
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 998,
            }}
            className="mobile-overlay"
          />
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu { display: none !important; }
          .mobile-overlay { display: none !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
