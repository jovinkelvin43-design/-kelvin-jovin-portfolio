import { useState } from 'react'
import './App.css'

function App() {
  const [sender, setSender] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleContact = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
      
      {/* Navigation */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 8%', backgroundColor: '#020617', borderBottom: '1px solid #1e293b', position: 'sticky', top: 0 }}>
        <h2 style={{ margin: 0, color: '#38bdf8' }}>Kelvin Jovin.</h2>
        <div style={{ display: 'flex', gap: '20px' }}>
          <a href="#about" style={{ color: '#cbd5e1', textDecoration: 'none' }}>About</a>
          <a href="#projects" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Projects</a>
          <a href="#contact" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="about" style={{ textAlign: 'center', padding: '80px 20px', maxWidth: '800px', margin: '0 auto' }}>
        <span style={{ backgroundColor: '#1e293b', color: '#38bdf8', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
          👋 HELLO, I AM KELVIN JOVIN
        </span>
        <h1 style={{ fontSize: '42px', margin: '20px 0', lineHeight: '1.2' }}>
          Full-Stack Web & Application Developer
        </h1>
        <p style={{ fontSize: '18px', color: '#94a3b8', lineHeight: '1.6', marginBottom: '30px' }}>
          I am a Form Five Computer Science student (PMC) at <strong>Chidya Secondary School</strong> in Tanzania. I build fast, responsive websites, REST APIs, and modern web applications using React, Node.js, and JavaScript.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
          <a href="#projects" style={{ backgroundColor: '#2563eb', color: 'white', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
            🚀 View My Work
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" style={{ backgroundColor: '#1e293b', color: 'white', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', border: '1px solid #334155', fontWeight: 'bold' }}>
            💻 GitHub Profile
          </a>
        </div>
      </header>

      {/* Skills Section */}
      <section style={{ padding: '30px 8%', maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '25px' }}>Technical Skills</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Node.js', 'Express.js', 'REST APIs', 'Git & GitHub'].map(skill => (
            <span key={skill} style={{ backgroundColor: '#1e293b', border: '1px solid #38bdf8', color: '#38bdf8', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', fontSize: '14px' }}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{ padding: '50px 8%', maxWidth: '1050px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '35px', fontSize: '28px' }}>Featured Projects</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          
          <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', borderTop: '4px solid #38bdf8' }}>
            <h3>🇹🇿 Tanzania Student Hub</h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.5' }}>A full-stack student management system built with React, Node.js, and Express allowing live registration, search, and cloud database storage.</p>
            <a href="https://vercel.app" target="_blank" rel="noreferrer" style={{ color: '#38bdf8', fontWeight: 'bold', textDecoration: 'none' }}>
              Visit Live App →
            </a>
          </div>

          <div style={{ backgroundColor: '#1e293b', padding: '25px', borderRadius: '12px', borderTop: '4px solid #38bdf8' }}>
            <h3>📝 Smart Task Manager</h3>
            <p style={{ color: '#cbd5e1', lineHeight: '1.5' }}>An interactive daily task organizer built with vanilla JavaScript, DOM manipulation, and browser LocalStorage persistence.</p>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: '#38bdf8', fontWeight: 'bold', textDecoration: 'none' }}>
              View Source Code →
            </a>
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '50px 20px', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ backgroundColor: '#1e293b', padding: '30px', borderRadius: '14px', border: '1px solid #334155' }}>
          <h2 style={{ marginTop: 0, textAlign: 'center' }}>Get In Touch</h2>
          {sent ? (
            <div style={{ backgroundColor: '#064e3b', color: '#6ee7b7', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
              ✅ Asante <strong>{sender}</strong>! Ujumbe wako umepokelewa na Kelvin Jovin.
            </div>
          ) : (
            <form onSubmit={handleContact} style={{ display: 'grid', gap: '12px' }}>
              <input placeholder="Your Name" value={sender} onChange={e => setSender(e.target.value)} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #475569', backgroundColor: '#0f172a', color: 'white' }} />
              <textarea rows="4" placeholder="Write your message to Kelvin..." value={message} onChange={e => setMessage(e.target.value)} required style={{ padding: '12px', borderRadius: '6px', border: '1px solid #475569', backgroundColor: '#0f172a', color: 'white' }} />
              <button type="submit" style={{ padding: '14px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}>
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '25px', borderTop: '1px solid #1e293b', color: '#64748b', marginTop: '40px' }}>
        <p>© 2026 Kelvin Jovin • Built in Tanzania</p>
      </footer>
    </div>
  )
}

export default App
