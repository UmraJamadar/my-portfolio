function Contact() {
  return (
    <section id="contact" style={{
      background: '#0f0c29',
      padding: '100px 20px',
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{maxWidth: '700px', width: '100%', textAlign: 'center'}}>

        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          GET IN TOUCH
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '16px'}}>
          Contact Me
        </h2>
        <p style={{color: '#94a3b8', fontSize: '1rem', lineHeight: '1.8', marginBottom: '48px'}}>
          I'm open to internships, collaborations, and project opportunities.
          Feel free to reach out!
        </p>

        {/* Contact Links */}
        <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px'}}>
          <a href="mailto:umrajamadar65@gmail.com" style={{
            background: 'rgba(192,132,252,0.1)',
            border: '1px solid rgba(192,132,252,0.3)',
            color: '#e2e8f0', borderRadius: '12px',
            padding: '16px 24px', textDecoration: 'none',
            fontSize: '0.95rem', fontWeight: '500'
          }}>📧 umrajamadar65@gmail.com</a>

          <a href="https://www.linkedin.com/in/umra-jamadar-276880389?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" style={{
            background: 'rgba(192,132,252,0.1)',
            border: '1px solid rgba(192,132,252,0.3)',
            color: '#e2e8f0', borderRadius: '12px',
            padding: '16px 24px', textDecoration: 'none',
            fontSize: '0.95rem', fontWeight: '500'
          }}>💼 LinkedIn</a>

          <a href="https://github.com/UmraJamadar" target="_blank" rel="noreferrer" style={{
            background: 'rgba(192,132,252,0.1)',
            border: '1px solid rgba(192,132,252,0.3)',
            color: '#e2e8f0', borderRadius: '12px',
            padding: '16px 24px', textDecoration: 'none',
            fontSize: '0.95rem', fontWeight: '500'
          }}>🐙 GitHub</a>
        </div>

        {/* Footer */}
        <p style={{color: '#475569', fontSize: '0.85rem'}}>
          © 2026 Umra Jamadar · Built with React + Vite
        </p>

      </div>
    </section>
  )
}

export default Contact