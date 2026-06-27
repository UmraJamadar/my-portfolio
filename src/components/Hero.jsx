function Hero() {
  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexDirection: 'column', textAlign: 'center',
      padding: '100px 20px 40px 20px'
    }}>
      <p style={{color: '#c084fc', fontSize: '1rem', letterSpacing: '3px', marginBottom: '16px'}}>
        WELCOME TO MY PORTFOLIO
      </p>

      <h1 style={{
        color: 'white', fontSize: '3.5rem', fontWeight: '800',
        lineHeight: '1.2', marginBottom: '16px'
      }}>
        Hi, I'm <span style={{color: '#c084fc'}}>Umra Jamadar</span>
      </h1>

      <h2 style={{
        color: '#94a3b8', fontSize: '1.4rem',
        fontWeight: '400', marginBottom: '32px'
      }}>
        Data Science  &nbsp;|&nbsp; Data analyst &nbsp;|&nbsp; ML enthusiast
      </h2>

      <p style={{
        color: '#cbd5e1', maxWidth: '600px',
        lineHeight: '1.8', marginBottom: '40px', fontSize: '1rem'
      }}>
        CSE student at JCET Hubballi, building real-world projects in
        AI, computer vision, blockchain, and web development.
      </p>

      <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center'}}>
        <a href="#projects" style={{
          background: '#c084fc', color: 'white',
          padding: '12px 32px', borderRadius: '8px',
          textDecoration: 'none', fontWeight: '600', fontSize: '1rem'
        }}>View Projects</a>

        <a href="/resume.pdf" target="_blank" rel="noreferrer" style={{
          border: '2px solid #c084fc', color: '#c084fc',
          padding: '12px 32px', borderRadius: '8px',
          textDecoration: 'none', fontWeight: '600', fontSize: '1rem'
        }}>View Resume</a>

        <a href="/resume.pdf" download style={{
          border: '2px solid #94a3b8', color: '#94a3b8',
          padding: '12px 32px', borderRadius: '8px',
          textDecoration: 'none', fontWeight: '600', fontSize: '1rem'
        }}>⬇ Download Resume</a>

        <a href="#contact" style={{
          border: '2px solid #c084fc', color: '#c084fc',
          padding: '12px 32px', borderRadius: '8px',
          textDecoration: 'none', fontWeight: '600', fontSize: '1rem'
        }}>Contact Me</a>
      </div>
    </section>
  )
}

export default Hero