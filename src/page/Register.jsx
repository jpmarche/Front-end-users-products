import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { REGISTER_FORM_FIELDS, AUTH_MESSAGES } from '../data/usersData' // Importamos los datos estáticos

const Register = () => {
  const { registerAction } = useContext(AuthContext)
  const navigate = useNavigate()

  // Guardamos los valores del formulario en un único objeto de estado dinámico
  const [formData, setFormData] = useState({ userName: '', email: '', password: '' })
  const [error, setError] = useState('')

  // Manejador universal para cualquier input que se escriba
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const result = await registerAction(formData.userName, formData.email, formData.password)

    if (result.success) {
      navigate('/')
    } else {
      setError(result.error || 'Error al registrar el usuario')
    }
  }

  return (
    <main>
      <h1>Crear Cuenta</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        {/* RENDERIZADO AUTOMÁTICO: Mapeamos los campos desde nuestro archivo data */}
        {REGISTER_FORM_FIELDS.map((field) => (
          <div key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={handleInputChange}
              required
            />
            {/* Si el campo actual es el de contraseña, inyectamos abajo el texto de ayuda */}
            {field.name === 'password' && (
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                {AUTH_MESSAGES.passwordHelp}
              </span>
            )}
          </div>
        ))}

        <button type="submit" style={{ marginTop: '0.5rem' }}>Registrarse</button>
      </form>
    </main>
  )
}

export { Register }
