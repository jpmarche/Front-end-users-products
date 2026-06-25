import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const Home = () => {
  const { isAuthenticated, user } = useContext(AuthContext)

  return (
    <main className="welcome-main-card">
      <h1>Bienvenido a Romar</h1>
      <p className="welcome-description">
        La plataforma inteligente para el control y gestión de tu inventario de productos.
      </p>
      
      {isAuthenticated ? (
        <div className="welcome-logged-zone">
          <p>Hola, <strong>{user?.userName}</strong>. Tu sesión está activa.</p>
          <Link to="/products" className="welcome-btn-primary">
            Acceder al Panel de Inventario →
          </Link>
        </div>
      ) : (
        <div className="welcome-guest-zone">
          <Link to="/login" className="welcome-btn-primary">
            Iniciar Sesión
          </Link>
          <Link to="/registrate" className="welcome-btn-secondary">
            Crear Cuenta
          </Link>
        </div>
      )}
    </main>
  )
}

export { Home }
