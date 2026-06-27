function About() {
  return (
    <section id="about" style={{
      background: '#0f0c29',
      padding: '100px 20px',
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{maxWidth: '800px', width: '100%'}}>

        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          GET TO KNOW ME
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '32px'}}>
          About Me
        </h2>

        <p style={{color: '#cbd5e1', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '24px'}}>
          I'm <span style={{color: '#c084fc', fontWeight: '600'}}>Umra Jamadar</span>, a
          Computer Science Engineering student specializing in
          <span style={{color: '#c084fc'}}> Data Science & Machine Learning </span>
          at Jain College of Engineering & Technology, Hubballi (2023–2027).
        </p>

        <p style={{color: '#cbd5e1', lineHeight: '1.9', fontSize: '1.05rem', marginBottom: '40px'}}>
          I build real-world projects in AI, computer vision, blockchain, and full-stack
          web development. I've participated in hackathons,competitions 
          and I'm passionate about using technology to solve meaningful problems.
        </p>

        {/* Highlights */}
        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '16px'}}>
          HIGHLIGHTS
        </p>
        <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '48px'}}>
          {[
            '🏆 HackArena 2K26',
            '🤖 NoviTech AI Bootcamp',
            '🎓 DevTown ML Bootcamp',
            '🦈 Shark Tank Pitch – MilkLedger',
            '🎯 AI Prompt Battle',
            '🔬 Generative AI worshop-vaibhav Sisinty',
            '🗣️ Communication & Leadership Skills 6-month SDP',
            '📚 Campus-to-Corporate at– KLE Tech University',
            '🌱 Student Development Program at– Wisdom Educational Services',
          ].map(item => (
            <span key={item} style={{
              background: 'rgba(192,132,252,0.1)',
              border: '1px solid rgba(192,132,252,0.3)',
              color: '#e2e8f0', borderRadius: '999px',
              padding: '8px 16px', fontSize: '0.82rem'
            }}>
              {item}
            </span>
          ))}
        </div>

        {/* Info Cards */}
        <div style={{display: 'flex', gap: '16px', flexWrap: 'wrap'}}>
          {[
            {label: 'College', value: 'JCET Hubballi'},
            {label: 'Batch', value: '2023 – 2027'},
            {label: 'Specialization', value: 'Data Science & ML'},
            {label: 'USN', value: '2JH23CS172'},
          ].map(item => (
            <div key={item.label} style={{
              background: 'rgba(192,132,252,0.1)',
              border: '1px solid rgba(192,132,252,0.3)',
              borderRadius: '12px', padding: '16px 24px',
            }}>
              <p style={{color: '#94a3b8', fontSize: '0.8rem', marginBottom: '4px'}}>{item.label}</p>
              <p style={{color: 'white', fontWeight: '600'}}>{item.value}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default About