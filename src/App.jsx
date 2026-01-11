import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './componentes/AuthContext'
import Login from './componentes/Login'
import Register from './componentes/Register'
import Home from './componentes/Home'
import Assistant from './componentes/Assistant'
import UsersTable from './componentes/UsersTable'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>}>
            <Route index element={<Assistant />} />
            <Route path="assistant" element={<Assistant />} />
            <Route path="users" element={<UsersTable />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  if (loading) return <div>Loading...</div>
  return user ? children : <Navigate to="/" />
}

export default App
