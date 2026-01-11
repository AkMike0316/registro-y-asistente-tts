import React from 'react'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './home.css'

const Home = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="home">
      <nav className="navbar">
        <h1>Bienvenido, {user?.email}</h1>
        <ul>
          <li><Link to="/home/assistant">Asistente</Link></li>
          {user?.role === 'admin' && <li><Link to="/home/users">Usuarios</Link></li>}
          <li><button onClick={handleLogout}>Logout</button></li>
        </ul>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Home