import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ADMIN_PASSWORD = 'procter123'

function Home() {
  const navigate = useNavigate()
  const [showLogin, setShowLogin] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      navigate('/admin')
    } else {
      setError('Incorrect password. Try again.')
      setPassword('')
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0f1a',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Segoe UI', sans-serif",
      color: '#fff',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', fontWeight: '700', marginBottom: '0.5rem', textAlign: 'center' }}>
        ProcterServer
      </h1>
      <p style={{ color: '#888', fontSize: '1.1rem', marginBottom: '3rem', textAlign: 'center' }}>
        AI-powered exam generation · No more paper leaks
      </p>

      {!showLogin ? (
        <button
          onClick={() => setShowLogin(true)}
          style={{
            background: '#6366f1',
            color: '#fff',
            border: 'none',
            padding: '12px 36px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}>
          Admin Login
        </button>
      ) : (
        <div style={{
          background: '#1a1a2e',
          border: '1px solid #2a2a40',
          borderRadius: '12px',
          padding: '2rem',
          width: '100%',
          maxWidth: '360px'
        }}>
          <h3 style={{ marginBottom: '1.2rem', fontSize: '1rem', color: '#aaa' }}>
            Enter admin password
          </h3>
          <input
            type="password"
            value={password}
            onChange={e => { setPassword(e.target.value); setError('') }}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            placeholder="Password"
            autoFocus
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: '8px',
              border: error ? '1px solid #f87171' : '1px solid #2a2a40',
              background: '#0f0f1a',
              color: '#fff',
              fontSize: '0.95rem',
              outline: 'none',
              boxSizing: 'border-box',
              marginBottom: '0.75rem'
            }}
          />
          {error && (
            <p style={{ color: '#f87171', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
              {error}
            </p>
          )}
          <button
            onClick={handleLogin}
            style={{
              width: '100%',
              padding: '10px',
              background: '#6366f1',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
            Enter
          </button>
          <button
            onClick={() => { setShowLogin(false); setError(''); setPassword('') }}
            style={{
              width: '100%',
              marginTop: '0.5rem',
              padding: '10px',
              background: 'transparent',
              color: '#555',
              border: 'none',
              borderRadius: '8px',
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}>
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default Home 