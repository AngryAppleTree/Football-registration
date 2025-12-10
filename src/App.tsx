import { useState } from 'react'
import './App.css'
import { RegistrationWizard } from './components/RegistrationWizard'
import { LearnMore } from './components/LearnMore'

function App() {
  const [showRegistration, setShowRegistration] = useState(false)
  const [showLearnMore, setShowLearnMore] = useState(false)

  if (showRegistration) {
    return <RegistrationWizard />
  }

  if (showLearnMore) {
    return <LearnMore onBack={() => setShowLearnMore(false)} />
  }

  return (
    <div className="container">
      <header>
        <div className="logo-text">Bruntsfield Primary school football registration</div>
        <nav>
          <ul>


          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Click on get started to register your child to play football</h1>
          <p>
            Join the Bruntsfield Primary football team for your child's year! The current season is 2025 / 2026.
          </p>
          <div className="cta-group">
            <button className="btn-primary" onClick={() => setShowRegistration(true)}>Get Started</button>
            <button className="btn-secondary" onClick={() => setShowLearnMore(true)}>Learn More</button>
          </div>
        </section>


      </main>

      <footer>
        <p>&copy; 2025 Angry Apple Tree Ltd.</p>
      </footer>
    </div>
  )
}

export default App
