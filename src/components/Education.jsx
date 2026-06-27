function Education() {
  const education = [
    {
      degree: 'B.E. Computer Science Engineering',
      specialization: 'Data Science & Machine Learning',
      institution: 'Jain College of Engineering & Technology (JCET)',
      location: 'Hubballi, Karnataka',
      year: '2023 – 2027',
      detail: 'CGPA: 8.6 – 9.2  |  USN: 2JH23CS172',
      emoji: '🎓'
    },
    {
      degree: 'Pre-University – Science Stream (12th)',
      specialization: '',
      institution: 'Karnataka State Board',
      location: '',
      year: '2021 – 2023',
      detail: 'Percentage: 87.4%',
      emoji: '📘'
    },
    {
      degree: 'Secondary School Certificate (10th)',
      specialization: '',
      institution: 'Karnataka State Board',
      location: '',
      year: '2020 – 2021',
      detail: 'Percentage: 94.4%  |  🏆 1st Rank in School',
      emoji: '🏅'
    },
  ]

  const certifications = [
    { name: 'NoviTech AI Bootcamp', detail: 'ML Pipeline & Model Deployment',  emoji: '🤖' },
    { name: 'DevTown Machine Learning Bootcamp', detail: 'Supervised & Unsupervised ML', emoji: '📊' },
    { name: 'Generative AI Mastermind Workshop', detail: 'Vaibhav Sisinty',  emoji: '✨' },
    { name: 'Campus-to-Corporate Skills Workshop', detail: 'KLE Tech University', emoji: '💼' },
    { name: 'Data Analyst MasterClass',detail: 'NoviTech 30days training',emoji: '📊'  },
    { name: 'Student Development Program', detail: 'Wisdom Educational Services – 6 Months', emoji: '🌱' },
    { name: 'Arduino Workshop', detail: 'JCET Robotics Club – Electronics & Embedded Systems', emoji: '⚡' },
  ]

  return (
    <section id="education" style={{
      background: '#13111c',
      padding: '100px 20px',
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{maxWidth: '800px', width: '100%'}}>

        {/* Education */}
        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          ACADEMIC BACKGROUND
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '40px'}}>
          Education
        </h2>

        <div style={{display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '64px'}}>
          {education.map(item => (
            <div key={item.degree} style={{
              background: 'rgba(192,132,252,0.05)',
              border: '1px solid rgba(192,132,252,0.2)',
              borderRadius: '16px', padding: '24px',
              display: 'flex', gap: '20px', alignItems: 'flex-start'
            }}>
              <span style={{fontSize: '2rem'}}>{item.emoji}</span>
              <div>
                <h3 style={{color: 'white', fontWeight: '700', fontSize: '1.05rem', marginBottom: '4px'}}>
                  {item.degree}
                </h3>
                {item.specialization && (
                  <p style={{color: '#c084fc', fontSize: '0.9rem', marginBottom: '4px'}}>
                    {item.specialization}
                  </p>
                )}
                <p style={{color: '#94a3b8', fontSize: '0.88rem', marginBottom: '4px'}}>
                  {item.institution} {item.location && `• ${item.location}`}
                </p>
                <p style={{color: '#64748b', fontSize: '0.85rem', marginBottom: '6px'}}>{item.year}</p>
                <p style={{color: '#e2e8f0', fontSize: '0.9rem', fontWeight: '600'}}>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          CERTIFICATIONS & TRAINING
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '40px'}}>
          Certificates
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px'
        }}>
          {certifications.map(cert => (
            <div key={cert.name} style={{
              background: 'rgba(192,132,252,0.05)',
              border: '1px solid rgba(192,132,252,0.2)',
              borderRadius: '12px', padding: '20px'
            }}>
              <span style={{fontSize: '1.8rem'}}>{cert.emoji}</span>
              <h3 style={{color: 'white', fontWeight: '700', fontSize: '0.95rem', margin: '8px 0 4px'}}>
                {cert.name}
              </h3>
              <p style={{color: '#94a3b8', fontSize: '0.82rem', marginBottom: '6px'}}>{cert.detail}</p>
              <p style={{color: '#c084fc', fontSize: '0.8rem', fontWeight: '600'}}>{cert.year}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Education