function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 50,
      background: 'linear-gradient(135deg, #0f0c29, #302b63)',
      padding: '16px 20px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      boxShadow: '0 4px 20px rgba(192, 132, 252, 0.2)',
      borderBottom: '1px solid rgba(192,132,252,0.15)'
    }}>
      <h1 style={{
        color: '#c084fc', fontWeight: '800',
        fontSize: '1.4rem', letterSpacing: '1px'
      }}>✦ Umra Jamadar</h1>

      <div style={{display: 'flex', gap: '32px'}}>
        {['About', 'Projects', 'Skills', 'Contact'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`} style={{
            color: '#e2e8f0', textDecoration: 'none',
            fontSize: '0.95rem', fontWeight: '500',
            letterSpacing: '0.5px',
            padding: '6px 12px', borderRadius: '8px',
            transition: 'all 0.3s',
          }}
          onMouseEnter={e => {
            e.target.style.color = '#c084fc'
            e.target.style.background = 'rgba(192,132,252,0.1)'
          }}
          onMouseLeave={e => {
            e.target.style.color = '#e2e8f0'
            e.target.style.background = 'transparent'
          }}>
            {item}
          </a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar