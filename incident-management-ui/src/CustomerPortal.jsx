
import { useAuth } from './AuthContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

function CustomerPortal() {
  const { token, logout } = useAuth()

  const [customerName, setCustomerName] = useState('')
  const [issueType, setIssueType] = useState('')
  const [description, setDescription] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const incident = {
      customerName,
      issueType,
      description,
      status: 'OPEN'
    }

    try {
      const response = await fetch('http://localhost:8080/incidents', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(incident)
      })

      if (!response.ok) {
        const errorMessage = await response.text()
        alert(errorMessage)
        return
      }

      const savedIncident = await response.json()

      alert(`Incident submitted successfully! Your ID is ${savedIncident.id}`)

      setCustomerName('')
      setIssueType('')
      setDescription('')

    } catch (error) {
      alert('Unable to connect to the server. Please try again.')
      console.error(error)
    }
  }

  return (
    <div className="app-shell">

      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>Net<span className="brand-blue">Care</span></span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#report">Report an Issue</a>
          <a href="#support">Support</a>

          <Link to="/track" className="track-link">
            Track Your Incident
          </Link>
        </nav>

        <div className="online-status">
          <span className="status-dot"></span>
          Support Online

          <button onClick={logout} style={{ marginLeft: '15px' }}>
            Logout
          </button>
        </div>
      </header>

      <main id="home" className="main-layout">

        <section className="hero-section">
          <div className="hero-content">
            <span className="eyebrow">
              YOUR INTERNET, OUR PRIORITY
            </span>

            <h1>
              Connection issues?
              <span> We're here to help.</span>
            </h1>

            <p className="hero-description">
              Experience faster support with our incident
              management portal. Report your internet issue
              and let our technical team take care of it.
            </p>

            <div className="feature-list">
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <div>
                  <strong>Quick Reporting</strong>
                  <small>Submit issues in seconds</small>
                </div>
              </div>

              <div className="feature">
                <span className="feature-icon">🛡️</span>
                <div>
                  <strong>Reliable Support</strong>
                  <small>Dedicated technical assistance</small>
                </div>
              </div>

              <div className="feature">
                <span className="feature-icon">📡</span>
                <div>
                  <strong>Incident Tracking</strong>
                  <small>Stay informed about your issue</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-footer">
            <span>●</span> Reliable connectivity. Better support.
          </div>
        </section>

        <section id="report" className="form-section">
          <div className="form-card">

            <div className="form-heading">
              <span className="form-icon">✦</span>
              <div>
                <h2>Report an issue</h2>
                <p>Tell us what's happening. We'll help you fix it.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Customer Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Issue Category</label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  required
                >
                  <option value="">Choose your issue</option>
                  <option value="Slow Internet">Slow Internet</option>
                  <option value="No Internet">No Internet</option>
                  <option value="Website Not Working">Website Not Working</option>
                  <option value="Email Issue">Email Issue</option>
                </select>
              </div>

              <div className="form-group">
                <label>Issue Description</label>
                <textarea
                  placeholder="Describe your internet problem..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <button type="submit">
                Submit Incident <span>→</span>
              </button>

              <div className="form-note">
                🔒 Your information is handled securely.
              </div>

            </form>
          </div>

          <div id="support" className="support-note">
            Need assistance? Our technical support team is here to help.
          </div>
        </section>

      </main>

      <footer className="page-footer">
        <span>© 2026 NetCare Incident Management</span>
        <span>Built for better connectivity.</span>
      </footer>

    </div>
  )
}

export default CustomerPortal
