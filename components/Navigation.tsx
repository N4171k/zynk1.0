'use client';

import { useState } from 'react';

export default function Navigation() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logo}>ZYNK</div>
        <div style={styles.menuItems}>
          <a href="#about" style={styles.link}>About</a>
          <a href="#problems" style={styles.link}>Problems</a>
          <a href="#details" style={styles.link}>Details</a>
        </div>
        <button style={styles.ctaButton}>Register</button>
        <button 
          style={styles.hamburger}
          onClick={() => setDrawerOpen(!drawerOpen)}
        >
          <span style={styles.line}></span>
          <span style={styles.line}></span>
          <span style={styles.line}></span>
        </button>
      </div>
    </nav>
  );
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    background: 'rgba(244, 246, 250, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(24, 88, 232, 0.12)',
    zIndex: 1000,
    padding: '1rem 0',
  },
  container: {
    maxWidth: '1440px',
    margin: '0 auto',
    padding: '0 5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#1858e8',
    fontFamily: "'Bebas Neue', sans-serif",
  },
  menuItems: {
    display: 'flex',
    gap: '2rem',
  },
  link: {
    color: '#0a0e1a',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    cursor: 'pointer',
  },
  ctaButton: {
    background: '#1858e8',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  hamburger: {
    display: 'none',
    flexDirection: 'column',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    gap: '0.4rem',
  },
  line: {
    width: '24px',
    height: '2px',
    background: '#0a0e1a',
    borderRadius: '2px',
  },
};
