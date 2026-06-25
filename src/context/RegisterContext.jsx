import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './AuthContext'

const Register = () => {
  const { registerAction } = useContext(AuthContext)
  const navigate = useNavigate()

  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const result = await registerAction(userName, email, password)

    if (result.success) {
      navigate('/mi-perfil') // Redirige tras un registro exitoso
    } else {
      setError(result.error) // Muestra errores de contraseña inválida (Regex) o usuario duplicado (409)
    }
  }

  return (
    <main>
      <h1>Crear Cuenta</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre de usuario"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña (Mín. 8 caracteres, 1 Mayúscula, 1 Número, 1 Especial)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Registrarse</button>
      </form>
    </main>
  )
}

export { Register }
