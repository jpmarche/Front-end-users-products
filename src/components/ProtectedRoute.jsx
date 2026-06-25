import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext)

  // Mientras el contexto lee el localStorage para saber si hay token, mostramos una carga
  if (loading) {
    return <div className="loading-box"><p>Verificando credenciales...</p></div>
  }

  // Si no está autenticado, lo redirigimos forzosamente al Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // Si está autenticado, le permitimos ver la página protegida
  return children
}

export { ProtectedRoute }
