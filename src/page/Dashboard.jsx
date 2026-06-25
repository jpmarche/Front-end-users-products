import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { productsApi } from '../services/productsApi'

const Dashboard = () => {
  const { user, updateProfileActions, deleteAccountAction, updatePasswordAction } = useContext(AuthContext)
  const [metrics, setMetrics] = useState({ total: 0, outOfStock: 0 })
  const [metricsError, setMetricsError] = useState('')

  // Estados para la gestión de datos básicos
  const [newUserName, setNewUserName] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  
  // Estados para la gestión de contraseña
  const [isChangingPassword, setIsChangingPassword] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')

  // Estados de alertas globales
  const [profileError, setProfileError] = useState('')
  const [profileSuccess, setProfileSuccess] = useState('')

  useEffect(() => {
    if (user?.userName) {
      setNewUserName(user.userName)
    }

    const fetchInventoryMetrics = async () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) return

        const productList = await productsApi.getAll(token)
        const verifiedList = Array.isArray(productList) ? productList : []
        
        const total = verifiedList.length
        const outOfStock = verifiedList.filter(p => p.stock === 0 || !p.available).length

        setMetrics({ total, outOfStock })
      } catch (err) {
        setMetricsError('No se pudieron sincronizar las estadísticas de inventario.')
      }
    }

    fetchInventoryMetrics()
  }, [user])

  // Procesar cambio de nombre
  const handleUpdateProfile = async (e) => {
    e.preventDefault()
    setProfileError('')
    setProfileSuccess('')

    const result = await updateProfileActions(newUserName)
    if (result.success) {
      setProfileSuccess('¡Nombre de usuario actualizado con éxito!')
      setIsEditing(false)
    } else {
      setProfileError(result.error)
    }
  }

  // Procesar cambio de contraseña
  const handleUpdatePassword = async (e) => {
    e.preventDefault()
    setProfileError('')
    setProfileSuccess('')

    const result = await updatePasswordAction(currentPassword, newPassword)
    if (result.success) {
      setProfileSuccess('¡Contraseña actualizada con éxito!')
      setIsChangingPassword(false)
      setCurrentPassword('')
      setNewPassword('')
    } else {
      setProfileError(result.error)
    }
  }

  const handleDeleteAccount = async () => {
    const firstConfirm = window.confirm('¿ESTÁS ABSOLUTAMENTE SEGURO? Esta acción eliminará permanentemente tu cuenta de Romar y TODO tu inventario de productos de forma irreversible.')
    if (!firstConfirm) return

    const secondConfirm = window.confirm('Confirma una última vez. Perderás el acceso inmediato a la plataforma. ¿Proceder?')
    if (!secondConfirm) return

    const result = await deleteAccountAction()
    if (!result.success) {
      setProfileError(result.error)
    }
  }

  return (
    <main className="profile-container">
      <div className="profile-header">
        <div className="profile-avatar">
          {user?.userName ? user.userName.charAt(0).toUpperCase() : 'U'}
        </div>
        <h1>Mi Perfil</h1>
        <p className="subtitle">Gestiona tu cuenta y resumen de actividad en Romar</p>
      </div>

      {profileError && <p style={{ color: 'red' }}>{profileError}</p>}
      {profileSuccess && <p className="success-banner">{profileSuccess}</p>}

      {/* SECCIÓN 1: DATOS PERSONALES */}
      <section className="profile-info-card">
        <h3>Información del Usuario</h3>
        
        {isEditing ? (
          <form onSubmit={handleUpdateProfile} style={{ marginTop: '1rem' }}>
            <div>
              <label>Nombre de usuario:</label>
              <input type="text" value={newUserName} onChange={(e) => setNewUserName(e.target.value)} required />
            </div>
            <div>
              <label>Correo electrónico (No modificable):</label>
              <input type="email" value={user?.email || ''} disabled style={{ backgroundColor: '#f1f5f9', color: 'var(--text-muted)', cursor: 'not-allowed' }} />
            </div>
            <div className="edit-actions-row" style={{ marginTop: '1rem' }}>
              <button type="submit">Guardar Cambios</button>
              <button type="button" onClick={() => { setIsEditing(false); setNewUserName(user.userName); }} className="cancel-btn">Cancelar</button>
            </div>
          </form>
        ) : isChangingPassword ? (
          <form onSubmit={handleUpdatePassword} style={{ marginTop: '1rem' }}>
            <div>
              <label>Contraseña Actual:</label>
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
            </div>
            <div>
              <label>Nueva Contraseña:</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                Mínimo 8 caracteres, una mayúscula, un número y un carácter especial.
              </span>
            </div>
            <div className="edit-actions-row" style={{ marginTop: '1rem' }}>
              <button type="submit">Actualizar Contraseña</button>
              <button type="button" onClick={() => { setIsChangingPassword(false); setCurrentPassword(''); setNewPassword(''); }} className="cancel-btn">Cancelar</button>
            </div>
          </form>
        ) : (
          <>
            <div className="info-row">
              <span>Nombre de usuario:</span>
              <strong>{user?.userName || 'Cargando...'}</strong>
            </div>
            <div className="info-row">
              <span>Correo electrónico:</span>
              <strong>{user?.email || 'Cargando...'}</strong>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '1.25rem' }}>
              <button onClick={() => { setIsEditing(true); setIsChangingPassword(false); }} style={{ backgroundColor: '#475569' }}>
                ✏️ Modificar Nombre
              </button>
              <button onClick={() => { setIsChangingPassword(true); setIsEditing(false); }} style={{ backgroundColor: '#64748b' }}>
                🔑 Cambiar Contraseña
              </button>
            </div>
          </>
        )}
      </section>

      {/* SECCIÓN 2: METRICAS */}
      <section className="profile-stats-section" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '2rem' }}>
        <h3>Resumen de Inventario</h3>
        {metricsError && <p style={{ color: 'red', fontSize: '0.85rem' }}>{metricsError}</p>}
        
        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-number">{metrics.total}</span>
            <span className="stat-label">Productos Registrados</span>
          </div>
          <div className="stat-box alert-box">
            <span className="stat-number">{metrics.outOfStock}</span>
            <span className="stat-label">Artículos Sin Stock</span>
          </div>
        </div>
      </section>

      {/* SECCIÓN 3: ZONA DE PELIGRO */}
      <section className="danger-zone-section" style={{ marginTop: '2rem' }}>
        <h3 style={{ color: 'var(--color-danger)' }}>Zona de Peligro</h3>
        <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Al eliminar tu cuenta se borrarán de forma inmediata todos tus registros de productos de la base de datos de manera definitiva.
        </p>
        <button onClick={handleDeleteAccount} style={{ backgroundColor: 'var(--color-danger)', marginTop: '0.5rem' }}>
          ⚠️ Eliminar mi cuenta permanentemente
        </button>
      </section>
    </main>
  )
}

export { Dashboard }
