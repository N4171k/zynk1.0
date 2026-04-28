export default function Hero() {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.content}>
          <h1 style={styles.title}>
            ZYNK
          </h1>
          <p style={styles.subtitle}>
            Industry Hackathon 2026
          </p>
          <p style={styles.description}>
            Collaborate. Innovate. Build solutions to real-world problems.
          </p>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <div style={styles.label}>Date</div>
              <div style={styles.value}>April 28-29, 2026</div>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.label}>Venue</div>
              <div style={styles.value}>NIT Warangal</div>
            </div>
            <div style={styles.infoItem}>
              <div style={styles.label}>Teams</div>
              <div style={styles.value}>3-5 Members</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: {
    padding: '8rem 5rem',
    background: 'linear-gradient(135deg, #f4f6fa 0%, #ebf0ff 100%)',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1440px',
    margin: '0 auto',
    width: '100%',
  },
  content: {
    maxWidth: '600px',
  },
  title: {
    fontSize: 'clamp(3rem, 10vw, 8rem)',
    fontWeight: 'bold',
    color: '#0a0e1a',
    fontFamily: "'Bebas Neue', sans-serif",
    lineHeight: '1.1',
    marginBottom: '1rem',
  },
  subtitle: {
    fontSize: '1.5rem',
    color: '#1858e8',
    fontFamily: "'DM Sans', sans-serif",
    marginBottom: '1rem',
    fontWeight: '600',
  },
  description: {
    fontSize: '1.1rem',
    color: '#3d4a61',
    lineHeight: '1.8',
    marginBottom: '2rem',
    maxWidth: '500px',
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    marginTop: '3rem',
  },
  infoItem: {
    padding: '1.5rem',
    background: 'white',
    borderRadius: '0.5rem',
    border: '1px solid rgba(24, 88, 232, 0.12)',
  },
  label: {
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#1858e8',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '0.5rem',
    fontFamily: "'DM Mono', monospace",
  },
  value: {
    fontSize: '1rem',
    color: '#0a0e1a',
    fontWeight: '600',
  },
};
