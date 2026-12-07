
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './IncidentTracking.css'

function IncidentTracking() {
  const { token, logout } = useAuth()

  const [incidentId, setIncidentId] = useState('')
  const [incident, setIncident] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const trackIncident = async (e) => {
    e.preventDefault()

    if (!incidentId.trim()) {
      setError('Please enter your incident ID.')
      return
    }

    setLoading(true)
    setError('')
    setIncident(null)

    try {
      const response = await fetch(
        `http://localhost:8080/incidents/${encodeURIComponent(incidentId.trim())}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('No incident found with this ID.')
        }

        if (response.status === 403) {
          throw new Error('You are not authorized to view this incident.')
        }

        throw new Error('Unable to track your incident.')
      }

      const data = await response.json()
      setIncident(data)

    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="tracking-page">
      <nav className="tracking-nav">
        <Link to="/" className="tracking-brand">
          <span className="tracking-logo">N</span>
          NetCare
        </Link>

        <div>
          <button onClick={logout}>Logout</button>
          <Link to="/" className="back-home">Back to Home</Link>
        </div>
      </nav>

      <main className="tracking-container">
        <div className="tracking-icon">⌕</div>

        <h1>Track Your Incident</h1>

        <p className="tracking-subtitle">
          Stay updated on your support request.
          Enter your incident ID to check its current status.
        </p>

        <form className="tracking-form" onSubmit={trackIncident}>
          <label htmlFor="incidentId">Incident ID</label>

          <input
            id="incidentId"
            type="number"
            min="1"
            value={incidentId}
            onChange={(e) => setIncidentId(e.target.value)}
            placeholder="Enter your incident ID"
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Searching...' : 'Track Incident →'}
          </button>
        </form>

        {error && (
          <div className="tracking-error">
            {error}
          </div>
        )}

        {incident && (
          <section className="tracking-result">
            <div className="result-heading">
              <div>
                <small>INCIDENT NUMBER</small>
                <h2>#{incident.id}</h2>
              </div>

              <span className={`tracking-status ${incident.status?.toLowerCase()}`}>
                {incident.status?.replace('_', ' ')}
              </span>
            </div>

            <div className="result-details">
              <div>
                <small>Customer</small>
                <strong>{incident.customerName}</strong>
              </div>

              <div>
                <small>Issue Type</small>
                <strong>{incident.issueType}</strong>
              </div>

              <div>
                <small>Description</small>
                <strong>{incident.description}</strong>
              </div>
            </div>

            <p className="tracking-note">
              {incident.status === 'OPEN' &&
                'Your incident has been received and is awaiting support.'}

              {incident.status === 'IN_PROGRESS' &&
                'Our support team is currently working on your issue.'}

              {incident.status === 'RESOLVED' &&
                'Your incident has been successfully resolved.'}
            </p>
          </section>
        )}
      </main>
    </div>
  )
}

export default IncidentTracking
