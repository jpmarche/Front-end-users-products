import { useEffect, useState, useContext } from 'react'
import { useParams, Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const ProductDetail = () => {
  const { id } = useParams() // Atrapa el ID directamente de la URL del navegador
  const { isAuthenticated } = useContext(AuthContext)
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3001/products' 
    : 'https://onrender.com';

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const token = localStorage.getItem('token')
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        })
        const data = await response.json()

        // Si tu backend arroja 404 (No encontrado) o 400 (ID inválido)
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Producto no encontrado o no autorizado.')
        }

        setProduct(data.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (isAuthenticated) {
      fetchSingleProduct()
    }
  }, [id, isAuthenticated])

  if (loading) return <div className="loading-box"><p>Buscando producto en la base de datos...</p></div>

  if (error) {
    return (
      <main style={{ textAlign: 'center' }}>
        <h1>Error de Búsqueda</h1>
        <p style={{ color: 'red' }}>{error}</p>
        <Link to="/products" className="welcome-btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>
          Volver al Inventario
        </Link>
      </main>
    )
  }

  return (
    <main className="form-card-container" style={{ maxWidth: '500px', margin: '4rem auto' }}>
      <h2>Ficha del Artículo</h2>
      <p style={{ fontSize: '0.8rem', fontFamily: 'monospace', backgroundColor: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px', display: 'inline-block' }}>
        ID: {product._id}
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
        <p><strong>Nombre:</strong> {product.name}</p>
        <p><strong>Precio:</strong> ${product.price}</p>
        <p><strong>Categoría:</strong> <span className="category-badge">{product.category}</span></p>
        <p><strong>Stock disponible:</strong> {product.stock} unidades</p>
        <p><strong>Estado:</strong> 
          <span className={`status-badge ${product.available ? 'in-stock' : 'out-of-stock'}`} style={{ marginLeft: '10px' }}>
            {product.available ? 'Disponible' : 'Agotado'}
          </span>
        </p>
      </div>

      <Link to="/products" className="welcome-btn-primary" style={{ display: 'block', textAlign: 'center', marginTop: '2rem', textDecoration: 'none' }}>
        ← Regresar al Almacén
      </Link>
    </main>
  )
}

export { ProductDetail }
