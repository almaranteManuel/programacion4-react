import { useState } from 'react'
import type { FormEvent } from 'react'
import { UserList } from './UserList'
import './App.css'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'))

  async function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setError(null)

    const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await response.json()

    if (!response.ok) {
      setError(data.detail)
      return
    }

    localStorage.setItem('token', data.token)
    setToken(data.token)
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  function cerrarPorSesionVencida() {
    localStorage.removeItem('token')
    setToken(null)
    setError('Sesión vencida. Por favor, ingrese nuevamente.')
  }

  if (token) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Programación IV</h1>
          <button onClick={logout}>Salir</button>
        </header>
        <UserList token={token} onUnauthorized={cerrarPorSesionVencida} />
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Programación IV</h1>
      </header>

      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Ingresar</h2>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit">Ingresar</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  )
}
