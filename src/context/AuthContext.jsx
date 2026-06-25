import { createContext, useState, useEffect } from 'react'
import { jwtDecode } from 'jwt-decode'
import { usersApi } from '../services/usersApi'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  // Persistencia de sesión al recargar la página (Actualizado con ROL)
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const decoded = jwtDecode(token)
        // 💡 Ahora guardamos el rol para poder condicionar la UI del Frontend
        setUser({ id: decoded.id, email: decoded.email, userName: decoded.userName, role: decoded.role })
        setIsAuthenticated(true)
      } catch (error) {
        logout()
      }
    }
    setLoading(false)
  }, [])

  // 1. INICIAR SESIÓN
  const loginAction = async (email, password) => {
    try {
      const data = await usersApi.login(email, password)
      
      if (!data || !data.token) {
        throw new Error(data?.message || "Credenciales incorrectas");
      }

      localStorage.setItem('token', data.token)
      const decodedUser = jwtDecode(data.token)
      setUser({ id: decodedUser.id, email: decodedUser.email, userName: decodedUser.userName, role: decodedUser.role })
      setIsAuthenticated(true)
      return { success: true }
    } catch (error) {
      const serverMessage = error.serverData?.message || error.message;
      return { success: false, error: serverMessage }
    }
  }

  // 2. REGISTRAR USUARIO (Actualizado con ROL)
  const registerAction = async (userName, email, password) => {
    try {
      const data = await usersApi.register(userName, email, password)
      localStorage.setItem('token', data.token)
      // Agregado el mapeo del rol para registros públicos comunes ('user')
      setUser({ id: data.data._id, email: data.data.email, userName: data.data.userName, role: data.data.role })
      setIsAuthenticated(true)
      return { success: true }
    } catch (error) {
      // Si Zod frena el registro por datos inválidos, extraemos el primer error detallado
      const zodDetails = error.serverData?.details;
      const firstZodMessage = zodDetails && zodDetails.length > 0 ? zodDetails[0].message : null;
      
      const serverMessage = firstZodMessage || error.serverData?.message || error.message;
      return { success: false, error: serverMessage }
    }
  }

  // 3. MODIFICAR NOMBRE DE USUARIO (Manejo de Errores de Zod + ROL)
  const updateProfileActions = async (newUserName) => {
    try {
      const token = localStorage.getItem('token')
      const data = await usersApi.updateProfile(newUserName, token)

      localStorage.setItem('token', data.token)
      const decodedUser = jwtDecode(data.token)
      setUser({ id: decodedUser.id, email: decodedUser.email, userName: decodedUser.userName, role: decodedUser.role })
      
      return { success: true }
    } catch (error) {
      // 💡 Capturamos de forma segura la lista de problemas que envía el middleware de Zod
      const zodDetails = error.serverData?.details;
      const firstZodMessage = zodDetails && zodDetails.length > 0 ? zodDetails[0].message : null;
      
      const serverMessage = firstZodMessage || error.serverData?.message || error.message;
      return { success: false, error: serverMessage }
    }
  }

  // 4. CAMBIAR LA CONTRASEÑA (Manejo de Errores de Zod)
  const updatePasswordAction = async (currentPassword, newPassword) => {
    try {
      const token = localStorage.getItem('token')
      await usersApi.updatePassword(currentPassword, newPassword, token)
      return { success: true }
    } catch (error) {
      // 💡 Capturamos de forma segura la lista de problemas que envía el middleware de Zod
      const zodDetails = error.serverData?.details;
      const firstZodMessage = zodDetails && zodDetails.length > 0 ? zodDetails[0].message : null;
      
      const serverMessage = firstZodMessage || error.serverData?.message || error.message;
      return { success: false, error: serverMessage }
    }
  }

  // 5. ELIMINAR CUENTA DEFINITIVAMENTE
  const deleteAccountAction = async () => {
    try {
      const token = localStorage.getItem('token')
      await usersApi.deleteAccount(token)
      logout()
      return { success: true }
    } catch (error) {
      return { success: false, error: error.serverData?.message || error.message }
    }
  }

  // 6. CERRAR SESIÓN
  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    setIsAuthenticated(false)
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated, 
      loading, 
      loginAction, 
      registerAction, 
      logout, 
      updateProfileActions, 
      deleteAccountAction,
      updatePasswordAction
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider }
