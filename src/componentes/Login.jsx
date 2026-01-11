import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './login.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showDialog, setShowDialog] = useState(false)
  const [useExample, setUseExample] = useState(false)
  const [role, setRole] = useState('user')
  const { login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (useExample) {
      if (role === 'admin') {
        setEmail('admin@example.com')
        setPassword('admin')
      } else {
        setEmail('user@example.com')
        setPassword('user')
      }
    } else {
      setEmail('')
      setPassword('')
    }
  }, [useExample, role])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const success = await login(email, password)
    if (success) {
      navigate('/home')
    } else {
      setError('Credenciales inválidas.')
      setShowDialog(true)
    }
  }

  return (
    <div className="login">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Iniciar Sesión</button>
      </form>
      <label>
        <input
          type="checkbox"
          checked={useExample}
          onChange={(e) => setUseExample(e.target.checked)}
        />
        Usar credenciales de ejemplo
      </label>
      {useExample && (
        <div>
          <label>
            <input
              type="radio"
              name="role"
              value="user"
              checked={role === 'user'}
              onChange={(e) => setRole(e.target.value)}
            />
            Usuario
          </label>
          <label>
            <input
              type="radio"
              name="role"
              value="admin"
              checked={role === 'admin'}
              onChange={(e) => setRole(e.target.value)}
            />
            Admin
          </label>
        </div>
      )}
      <p>
        ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
      </p>
      {showDialog && (
        <div className="dialog">
          <p>{error}</p>
          <button onClick={() => setShowDialog(false)}>Cerrar</button>
        </div>
      )}
    </div>
  )
}

export default Login