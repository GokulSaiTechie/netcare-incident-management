
import { useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import './AdminDashboard.css'

function AdminDashboard() {
  const { token, logout } = useAuth()

  const [incidents, setIncidents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchIncidents = async () => {
    try {
      const response = await fetch('http://localhost:8080/incidents', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (!response.ok) {
        throw new Error('Unable to load incidents')
      }

      const data = await response.json()
      setIncidents(data)
      setError('')
    } catch (err) {
      setError('Could not connect to the backend. Make sure Spring Boot is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchIncidents()
  }, [token])

  const updateStatus = async (incident, newStatus) => {
    try {
      const response = await fetch(
        `http://localhost:8080/incidents/${incident.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            ...incident,
            status: newStatus
          })
        }
      )

      if (!response.ok) {
        throw new Error('Status update failed')
      }

      await fetchIncidents()
    } catch (err) {
      alert('Could not update incident status.')
    }
  }

  const deleteIncident = async (id) => {
    if (!window.confirm('Are you sure you want to delete this incident?')) {
      return
    }

    try {
      const response = await fetch(
        `http://localhost:8080/incidents/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`
          }
        }
      )

      if (!response.ok) {
        throw new Error('Delete failed')
      }

      await fetchIncidents()
    } catch (err) {
      alert('Could not delete incident.')
    }
  }

  const totalIncidents = incidents.length
  const openIncidents = incidents.filter(i => i.status === 'OPEN').length
  const inProgressIncidents = incidents.filter(i => i.status === 'IN_PROGRESS').length
  const resolvedIncidents = incidents.filter(i => i.status === 'RESOLVED').length

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="admin-brand">
          <div className="brand-logo">N</div>
          <h2>NetCare</h2>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="sidebar-menu">
          <a href="#overview" className="active">▦ Dashboard</a>
          <a href="#incidents">▤ All Incidents</a>
          <a href="#incidents">◷ Open Incidents</a>
          <a href="#incidents">✓ Resolved</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>
          </div>

          <button onClick={logout} className="delete-button">
            Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Monitor and manage customer incidents.</p>
          </div>

          <div className="admin-badge">
            <span className="online-dot"></span>
            Admin Portal
          </div>
        </header>

        <section className="welcome-section" id="overview">
          <h2>Welcome back, Admin! 👋</h2>
          <p>Here's what's happening with your support operations today.</p>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-top">
              <span>Total Incidents</span>
              <span className="stat-icon blue">▤</span>
            </div>
            <h2>{totalIncidents}</h2>
            <p>All reported incidents</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Open Incidents</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{openIncidents}</h2>
            <p>Awaiting support</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>In Progress</span>
              <span className="stat-icon purple">↻</span>
            </div>
            <h2>{inProgressIncidents}</h2>
            <p>Currently being handled</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Resolved</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{resolvedIncidents}</h2>
            <p>Successfully resolved</p>
          </div>
        </section>

        <section className="incidents-section" id="incidents">
          <div className="incidents-heading">
            <div>
              <h2>Recent Incidents</h2>
              <p>View and manage customer support requests.</p>
            </div>

            <button className="refresh-button" onClick={fetchIncidents}>
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <p className="message">Loading incidents...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : incidents.length === 0 ? (
            <p className="message">No incidents have been reported yet.</p>
          ) : (
            <div className="table-container">
              <table className="incidents-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Issue Type</th>
                    <th>Description</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {incidents.map(incident => (
                    <tr key={incident.id}>
                      <td>#{incident.id}</td>
                      <td>{incident.customerName}</td>
                      <td>{incident.issueType}</td>
                      <td className="description-cell">
                        {incident.description}
                      </td>
                      <td>
                        <select
                          className={`status-select ${incident.status?.toLowerCase()}`}
                          value={incident.status}
                          onChange={e =>
                            updateStatus(incident, e.target.value)
                          }
                        >
                          <option value="OPEN">Open</option>
                          <option value="IN_PROGRESS">In Progress</option>
                          <option value="RESOLVED">Resolved</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="delete-button"
                          onClick={() => deleteIncident(incident.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default AdminDashboard
