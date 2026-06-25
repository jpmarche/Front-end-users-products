import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext)

  // Esperamos a que el contexto termine de verificar el token en localStorage
  if (loading) {
    return <div className="loading-box"><p>Cargando...</p></div>
  }

  // SI YA ESTÁ AUTENTICADO: Lo redirigimos al panel de inventario (Home)
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  // SI NO ESTÁ AUTENTICADO: Lo dejamos ver el Login o Registro libremente
  return children
}

export { PublicRoute }
