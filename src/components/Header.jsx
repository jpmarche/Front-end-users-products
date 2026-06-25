import { Link } from 'react-router-dom'

const Header = ({ isAuthenticated, onLogout }) => {
  return (
    <header>
      {/* LOGO GEOMÉTRICO EXACTO DE LA IMAGEN */}
      <div className="logo-container">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}>
          <div className="romar-geometric-logo">
            <div className="spiral top-left"></div>
            <div className="spiral top-right"></div>
            <div className="spiral bottom-left"></div>
            <div className="spiral bottom-right"></div>
          </div>
          <span className="logo-text">
            Ro<span className="logo-text-accent">mar</span>
          </span>
        </Link>
      </div>
      
      {/* MENÚ DE NAVEGACIÓN */}
      <nav>
        <Link to="/politicas-y-servicios">Servicios</Link>
        
        {isAuthenticated ? (
          <>
            <Link to="/mi-perfil">Mi Perfil</Link>
            <button onClick={onLogout}>Cerrar Sesión</button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar Sesión</Link>
            <Link to="/registrate">Registrarse</Link>
          </>
        )}
      </nav>
    </header>
  )
}

export { Header }
