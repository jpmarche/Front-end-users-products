import { useContext } from 'react'
import { Route, Routes, BrowserRouter, useLocation } from 'react-router-dom'
import { AuthContext, AuthProvider } from '../context/AuthContext'
import { Dashboard } from '../page/Dashboard'
import { PoliticAndServices } from '../page/PoliticAndServices'
import { Home } from '../page/Home'
import { Products } from '../page/Products'
import { ProductDetail } from '../page/ProductDetail'
import { NotFound } from '../page/NotFound'
import { Register } from '../page/Register'
import { Login } from '../page/Login'
import { Header } from '../components/Header'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { PublicRoute } from '../components/PublicRoute'

const AppContent = () => {
  const location = useLocation()
  const { isAuthenticated, logout, loading } = useContext(AuthContext)

  // Condición para ocultar el header en políticas y servicios
  const showHeader = location.pathname !== '/politicas-y-servicios'

  if (loading) {
    return <div className="loading-box"><p>Cargando aplicación...</p></div>
  }

  return (
    <>
      {showHeader && <Header isAuthenticated={isAuthenticated} onLogout={logout} />}
      
      <Routes>
        {/* 🌐 VISTA PÚBLICA ABIERTA: Pantalla de Bienvenida de Romar */}
        <Route path='/' element={<Home />} />
        
        {/* 🔒 RUTAS PRIVADAS PROTEGIDAS (Solo usuarios autenticados) */}
        <Route path='/products' element={
          <ProtectedRoute>
            <Products />
          </ProtectedRoute>
        } />
        <Route path='/products/:id' element={
          <ProtectedRoute>
            <ProductDetail />
          </ProtectedRoute>
} />
        
        <Route path='/mi-perfil' element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        {/* 🔓 RUTAS PÚBLICAS EXCLUSIVAS (Solo invitados; si se loguean, el guardián los expulsa a la raíz) */}
        <Route path='/login' element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        
        <Route path='/registrate' element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } />
        
        {/* 🌐 OTRAS RUTAS */}
        <Route path='/politicas-y-servicios' element={<PoliticAndServices />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

const RouterApp = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AuthProvider>
  )
}

export { RouterApp }
