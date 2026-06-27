function Skills() {
  const skills = [
    {
      category: '📊 Data Science',
items: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'PCA', 'Feature Engineering', 'Data Preprocessing', 'Train-Test Split', 'Model Evaluation', 'Scikit-learn']   
    },
    {
      category: '🤖 Machine Learning & AI',
      items: ['Random Forest', 'Decision Trees','YOLOv11', 'OpenCV', 'DeepFace','Computer Visioon', 'Word2Vec', 'GloVe', 'BART Summarization', 'Model Training', 'Confusion Matrix']
    },
    {
      category: '🌐 Web Development',
      items: ['React', 'Vite', 'FastAPI', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Supabase','Streamlit']
    },
    {
      category: '🛠️ Tools & Platforms',
      items: ['Git', 'GitHub', 'VS Code', 'Kaggle', 'Vercel', 'Render', 'Arduino', 'Roboflow','capcut pro','GitHub Copilot', 'AI-Assisted Development', 'Prompt Engineering']
    },
    {
      category: '🗣️ Soft Skills',
      items: ['Communication', 'Leadership', 'Team Management', 'Critical Thinking', 'Time Management', 'Presentation', 'Teamwork']
    },
  ]

  return (
    <section id="skills" style={{
      background: '#13111c',
      padding: '100px 20px',
      display: 'flex', justifyContent: 'center'
    }}>
      <div style={{maxWidth: '800px', width: '100%'}}>

        <p style={{color: '#c084fc', letterSpacing: '3px', fontSize: '0.9rem', marginBottom: '8px'}}>
          WHAT I WORK WITH
        </p>
        <h2 style={{color: 'white', fontSize: '2.5rem', fontWeight: '800', marginBottom: '48px'}}>
          Skills
        </h2>

        <div style={{display: 'flex', flexDirection: 'column', gap: '36px'}}>
          {skills.map(group => (
            <div key={group.category}>
              <p style={{color: '#c084fc', fontWeight: '600', fontSize: '1rem', marginBottom: '16px'}}>
                {group.category}
              </p>
              <div style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
                {group.items.map(skill => (
                  <span key={skill} style={{
                    background: 'rgba(192,132,252,0.1)',
                    border: '1px solid rgba(192,132,252,0.3)',
                    color: '#e2e8f0', borderRadius: '8px',
                    padding: '8px 16px', fontSize: '0.9rem'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Skills