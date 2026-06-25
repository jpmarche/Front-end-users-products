import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import { LOGIN_FORM_FIELDS } from '../data/usersData' // Importamos los datos estáticos

const Login = () => {
  const { loginAction } = useContext(AuthContext)
  const navigate = useNavigate()
  
  // Guardamos email y password en un objeto integrado
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const result = await loginAction(formData.email, formData.password)
    
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error || 'Credenciales inválidas')
    }
  }

  return (
    <main>
      <h1>Iniciar Sesión</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit}>
        {/* RENDERIZADO AUTOMÁTICO: Mapeamos los campos desde nuestro archivo data */}
        {LOGIN_FORM_FIELDS.map((field) => (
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
          </div>
        ))}
        
        <button type="submit">Ingresar</button>
      </form>
    </main>
  )
}

export { Login }
