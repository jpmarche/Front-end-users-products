// DETECTOR DE ENTORNO TOLERANTE: Captura localhost, 127.0.0.1 o vacíos de red local
const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1' ||
  window.location.hostname === ''
);

const API_URL = isLocalhost
  ? 'http://localhost:3001/auth'
  : 'https://onrender.com'; // Tu URL real de Render

 const usersApi = {
  login: async (email, password) => {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    const data = await response.json()
    if (!response.ok) {  const error = new Error(data.message || 'Error al iniciar sesión')
      error.serverData = data 
    }
    return data
  },

  register: async (userName, email, password) => {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ userName, email, password })
    })
    const data = await response.json()
    if (!response.ok) {
      const error = new Error(data.message || 'Error en el registro')
      error.serverData = data
      throw error
    }
    return data
  },

  updateProfile: async (newUserName, token) => {
    const response = await fetch(`${API_URL}/update-profile`, {
      method: 'PUT',
      headers: {
        'content-type': 'application/json',
        'authorization': `Bearer ${token}` // Formato estándar e impecable
      },
      body: JSON.stringify({ userName: newUserName })
    })
    const data = await response.json()
   if (!response.ok) {
      const error = new Error('Error al actualizar el perfil')
      error.serverData = data
      throw error
    }
    return data
  },

updatePassword: async (currentPassword, newPassword, token) => {
  const response = await fetch(`${API_URL}/update-password`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ currentPassword, newPassword })
  })
  const data = await response.json()
 if (!response.ok) {
      const error = new Error('Error al actualizar la contraseña')
      error.serverData = data
      throw error
    }
    return data
  },

  deleteAccount: async (token) => {
    const response = await fetch(`${API_URL}/delete-account`, {
      method: 'DELETE',
      headers: {
        'authorization': `Bearer ${token}`
      }
    })
    const data = await response.json()
    if (!response.ok || !data.success) throw new Error(data.message || 'Error al eliminar la cuenta')
    return true
  }
}

export {usersApi}