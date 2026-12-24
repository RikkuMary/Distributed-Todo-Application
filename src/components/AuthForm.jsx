import { useState } from 'react'
import { login, register } from '../storage.js'

export default function AuthForm({ onLogin }) {
  const [mode, setMode] = useState('login') // 'login' or 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const result = mode === 'login' ? login(username, password) : register(username, password)
    if (result.ok) onLogin(result.username)
    else setError(result.error)
  }

  function switchMode() {
    setMode(mode === 'login' ? 'register' : 'login')
    setError('')
  }

  return (
    <form className="auth" onSubmit={handleSubmit}>
      <h2>{mode === 'login' ? 'Log in' : 'Create an account'}</h2>

      <label>
        Username
        <input value={username} onChange={(e) => setUsername(e.target.value)} autoFocus />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit">{mode === 'login' ? 'Log in' : 'Register'}</button>

      <p className="switch">
        {mode === 'login' ? 'No account yet?' : 'Already have an account?'}{' '}
        <button type="button" className="link" onClick={switchMode}>
          {mode === 'login' ? 'Register' : 'Log in'}
        </button>
      </p>

      {mode === 'login' && (
        <p className="hint">Demo accounts: alice / alice123, bob / bob123, mike / mike123</p>
      )}
    </form>
  )
}
