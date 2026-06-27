
function Projects() {
  const solo = [
    {
      title: 'Heart Disease Prediction',
      description: 'End-to-end ML pipeline using Random Forest with GridSearchCV. Achieved 87.5% accuracy and 0.926 ROC-AUC score with interactive terminal prediction.',
      tech: ['Python', 'Scikit-learn', 'Random Forest', 'GridSearchCV', 'Pandas'],
      github: 'https://github.com/UmraJamadar',
      emoji: '🫀'
    },
    {
      title: 'ML Model Comparison – Customer Retail Data',
      description: 'Compared multiple ML models on UCI retail dataset with full EDA, feature engineering, and performance benchmarking.',
      tech: ['Python', 'Pandas', 'Scikit-learn', 'EDA', 'Matplotlib'],
      github: 'https://github.com/UmraJamadar',
      emoji: '📊'
    },
    {
      title: 'Face & Emotion Recognition',
      description: 'Real-time face and emotion recognition system using OpenCV LBPH algorithm and DeepFace for emotion detection.',
      tech: ['Python', 'OpenCV', 'DeepFace', 'LBPH'],
      github: 'https://github.com/UmraJamadar',
      emoji: '😊'
    },
    {
      title: 'Campus Event Hub',
      description: 'Full-stack event management platform built in a 7-hour hackathon at JCET using FastAPI and Supabase with Streamlit Cloud deployment.',
      tech: ['FastAPI', 'Supabase', 'Streamlit', 'Python'],
      github: 'https://github.com/UmraJamadar',
      emoji: '🎓'
    },
  ]

  const inProgress = [
    {
      title: 'Civic Sentinel',
      description: 'YOLOv11-based pothole and garbage detection system with GPS tagging, Gemini API complaint generation and FastAPI backend. Currently in active development as college project.',
      tech: ['YOLOv11', 'FastAPI', 'Gemini API', 'Python', 'Roboflow'],
      github: 'https://github.com/UmraJamadar',
      emoji: '🕳️'
    },
    {
      title: 'Deepfake Image Detection',
      description: 'Deep learning model to detect AI-generated and manipulated images. Currently under development as part of college project.',
      tech: ['Python', 'TensorFlow', 'OpenCV', 'Deep Learning'],
      github: 'https://github.com/UmraJamadar',
      emoji: '🔍'
    },
  ]

  const team = [
    {
      title: 'CharityChain',
      description: 'Decentralized charity donation platform on Ethereum blockchain with smart contracts, React frontend and MetaMask integration. Built as team leader.',
      tech: ['Solidity', 'Ethereum', 'React', 'ethers.js', 'MetaMask'],
      github: null,
      emoji: '⛓️',
    },
    {
      title: 'MilkLedger',
      description: 'Blockchain-based milk quality verification system with QR-based freshness scoring. Presented as a Shark Tank style pitch with full idea PPT.',
      tech: ['Blockchain', 'QR Code', 'Smart Contracts'],
      github: null,
      emoji: '🥛',
    },
  ]

  const ProjectCard = ({ project }) => (
    <div style={{
      background: 'rgba(192,132,252,0.05)',
      border: '1px solid rgba(192,132,252,0.2)',
      borderRadius: '16px', padding: '24px',
      display: 'flex', flexDirection: 'column', gap: '12px'
    }}>
      <span style={{fontSize: '2rem'}}>{project.emoji}</span>
      {project.role && (
        <span style={{
          background: 'rgba(192,132,252,0.2)',
          color: '#c084fc', borderRadius: '999px',
          padding: '3px 10px', fontSize: '0.75rem',
          width: 'fit-content'
        }}>👑 {project.role}</span>
      )}
      <h3 style={{color: 'white', fontWeight: '700', fontSize: '1.1rem'}}>
        {project.title}
      </h3>
      <p style={{color: '#94a3b8', fontSize: '0.9rem', lineHeight: '1.6', flex: 1}}>
        {project.description}
      </p>
      <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
        {project.tech.map(t => (
          <span key={t} style={{
            background: 'rgba(192,132,252,0.15)',
            color: '#c084fc', borderRadius: '999px',
            padding: '4px 10px', fontSize: '0.75rem'
          }}>{t}</span>
        ))}
      </div>
      {project.github && (
      <a href={project.github} target="_blank" rel="noreferrer" style={{
        color: '#c084fc', fontSize: '0.85rem',
        textDecoration: 'none', fontWeight: '600'
      }}>View on GitHub →</a>
    )}
    </div>
  )

  const SectionTitle = ({ label, title }) => (
    <div style={{marginBottom: '24px'}}>
      <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.8rem', marginBottom: '6px'}}>
        {label}
      </p>
      <h3 style={{color: 'white', fontSize: '1.5rem', fontWeight: '700'}}>{title}</h3>
    </div>
  )

  return (
    <section id="projects" style={{
      background: '#0f0c29',
      padding: '100px 20px',
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{maxWidth: '900px', width: '100%'}}>

        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          WHAT I'VE BUILT
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '56px'}}>
          Projects
        </h2>

        {/* Solo Projects */}
        <SectionTitle label="BUILT BY ME" title="Solo Projects" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px', marginBottom: '56px'
        }}>
          {solo.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>

        {/* In Progress */}
        <SectionTitle label="CURRENTLY WORKING ON" title="In Progress – College Projects" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px', marginBottom: '56px'
        }}>
          {inProgress.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>

        {/* Team Projects */}
        <SectionTitle label="COLLABORATED WITH TEAM" title="Team Projects" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '24px'
        }}>
          {team.map(p => <ProjectCard key={p.title} project={p} />)}
        </div>

      </div>
    </section>
  )
}

export default Projects