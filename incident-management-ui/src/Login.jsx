import './Login.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

function Login() {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const endpoint = isRegister ? '/auth/register' : '/auth/login'

    const body = isRegister
      ? { name, email, password }
      : { email, password }

    try {
      const response = await fetch(`http://localhost:8080${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Request failed')
      }

      if (isRegister) {
        alert('Registration successful! Please log in.')
        setIsRegister(false)
        setName('')
        setPassword('')
      } else {
        const jwt = await response.text()

        // Decode the JWT payload to read the email.
        const payload = JSON.parse(atob(jwt.split('.')[1]))
        const userEmail = payload.sub

        // Fetch the user's role from the backend.
        const userResponse = await fetch(
          'http://localhost:8080/users/me',
          {
            headers: { Authorization: `Bearer ${jwt}` }
          }
        )

        if (!userResponse.ok) {
          throw new Error('Unable to retrieve your account details')
        }

        const user = await userResponse.json()
        login(jwt, user.role)

        navigate(user.role === 'ADMIN' ? '/admin' : '/')
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>NetCare</h1>
        <h2>{isRegister ? 'Create Account' : 'Welcome Back'}</h2>
        <p>
          {isRegister
            ? 'Register to report and track incidents.'
            : 'Log in to access your support portal.'}
        </p>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        {error && <p className="login-error">{error}</p>}

        <p>
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}
          {' '}
          <button
            type="button"
            className="switch-button"
            onClick={() => {
              setIsRegister(!isRegister)
              setError('')
            }}
          >
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
