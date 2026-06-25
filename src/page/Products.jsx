import { useEffect, useState, useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { PRODUCT_CATEGORIES } from '../data/productsData'

const Products = () => {
  const { isAuthenticated } = useContext(AuthContext)
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('view')
  
  // Inputs del formulario para Crear/Editar
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')
  const [stock, setStock] = useState('')
  const [editingId, setEditingId] = useState('')
  
  // Estados para alertas y banners
  const [formError, setFormError] = useState('')
  const [formSuccess, setFormSuccess] = useState('')

  // Estados nuevos para visualizar un único producto por ID (Modal)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // Estados para el control de Query Params
const [page, setPage] = useState(1)
const [sort, setSort] = useState('asc') // 'asc' o 'desc'
const [filterCategory, setFilterCategory] = useState('') // Categoría para filtrar

// Estado opcional para guardar los metadatos de paginación que devuelve el backend
const [paginationData, setPaginationData] = useState({ totalPages: 1 })

  const API_URL = window.location.hostname === 'localhost' 
    ? 'http://localhost:3001/products' 
    : 'https://onrender.com';

  // 1. OBTENER TODOS LOS PRODUCTOS (GET /products)
// 1. OBTENER TODOS LOS PRODUCTOS CON FILTROS (GET /products)
const fetchProducts = async () => {
  try {
    const token = localStorage.getItem('token')
    if (!token) {
      setError('Inicia sesión para gestionar tus productos.')
      setLoading(false)
      return
    }

    // CONSTRUIR URL DINÁMICA: Concatenamos los query params exigidos
    // Empezamos con la paginación y orden básicos
    let finalUrl = `${API_URL}?page=${page}&limit=10&sort=${sort}`

    // Si el usuario seleccionó una categoría, sumamos el formato de filtro exigido (?filter=category:food)
    if (filterCategory) {
      finalUrl += `&filter=category:${filterCategory}`
    }

    const response = await fetch(finalUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Error al cargar los productos')
    
    // Guardamos los productos del arreglo .data
    if (data && Array.isArray(data.data)) {
      setProducts(data.data)
    } else {
      setProducts([])
    }

    // Guardamos los metadatos de paginación para saber cuántas páginas existen en total
    if (data && data.pagination) {
      setPaginationData(data.pagination)
    }

  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}

// Escuchamos los cambios de autenticación, página, orden y filtros para recargar automáticamente
useEffect(() => {
  if (isAuthenticated) {
    fetchProducts()
  } else {
    setError('Inicia sesión para gestionar tus productos.')
    setLoading(false)
  }
}, [isAuthenticated, page, sort, filterCategory]) // <- Escuchas añadidas aquí


  // 2. OBTENER UN ÚNICO PRODUCTO POR ID (GET /products/:id)
  const handleViewSingleProduct = async (id) => {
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
      if (!response.ok || !data.success) throw new Error(data.message || 'No se pudo obtener el detalle')
      
      setSelectedProduct(data.data)
      setShowModal(true)
    } catch (err) {
      alert(err.message)
    }
  }

  const changeTab = (tabName) => {
    setActiveTab(tabName)
    setFormError('')
    setFormSuccess('')
    setEditingId('')
    setName('')
    setPrice('')
    setCategory('')
    setStock('')
  }

  // 3. AGREGAR PRODUCTO (POST /products)
  const handleCreateProduct = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, price: Number(price), category, stock: Number(stock) })
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.error || data.message || 'Error al crear producto')
      
      const newProd = data.data || data
      setProducts((prev) => [...prev, newProd])
      setFormSuccess('¡Producto añadido exitosamente!')
      setName('')
      setPrice('')
      setCategory('')
      setStock('')
    } catch (err) {
      setFormError(err.message)
    }
  }

  const startEdit = (product) => {
    setEditingId(product._id)
    setName(product.name || '')
    setPrice(product.price || '')
    setCategory(product.category || '')
    setStock(product.stock || '')
  }

  // 4. MODIFICAR PRODUCTO (PUT /products/:id)
  const handleUpdateProduct = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, price: Number(price), category, stock: Number(stock) })
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.error || data.message || 'Error al actualizar')
      
      const updatedProd = data.data || data
      setProducts((prev) => prev.map((p) => (p._id === editingId ? updatedProd : p)))
      setFormSuccess('¡Producto actualizado correctamente!')
      setEditingId('')
      setName('')
      setPrice('')
      setCategory('')
      setStock('')
    } catch (err) {
      setFormError(err.message)
    }
  }

  // 5. ELIMINAR PRODUCTO (DELETE /products/:id)
  const handleDeleteProduct = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este producto?')) return
    setFormError('')
    setFormSuccess('')
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      })
      const data = await response.json()
      if (!response.ok || !data.success) throw new Error(data.message || 'No se pudo eliminar el producto')
      
      setProducts((prev) => prev.filter((p) => p._id !== id))
      setFormSuccess('Producto eliminado con éxito.')
    } catch (err) {
      setFormError(err.message)
    }
  }

  if (loading) return <div className="loading-box"><p>Cargando panel de control...</p></div>

  if (!isAuthenticated) {
    return (
      <main>
        <h1>Acceso Restringido</h1>
        <p style={{ color: 'red', textAlign: 'center', margin: 0 }}>{error}</p>
      </main>
    )
  }

  return (
    <div className="crud-container">
      <h1>Panel de Inventario</h1>
      <div className="tab-menu">
        <button className={activeTab === 'view' ? 'active-tab' : ''} onClick={() => changeTab('view')}>🌐 Ver Producto</button>
        <button className={activeTab === 'add' ? 'active-tab' : ''} onClick={() => changeTab('add')}>➕ Agregar</button>
        <button className={activeTab === 'update' ? 'active-tab' : ''} onClick={() => changeTab('update')}>✏️ Actualizar</button>
        <button className={activeTab === 'delete' ? 'active-tab' : ''} onClick={() => changeTab('delete')}>❌ Eliminar</button>
      </div>

      {formError && <p style={{ color: 'red' }}>{formError}</p>}
      {formSuccess && <p className="success-banner">{formSuccess}</p>}

      <div className="tab-content-wrapper">
        {/* RECUPERADO: PESTAÑA 1 - MOSTRAR STOCK */}
        {activeTab === 'view' && (
          <div className="view-section">
            {products.length === 0 ? (
              <p className="empty-message">No tienes productos registrados en tu cuenta.</p>
            ) : (
              <div className="products-grid">
                {products.map((p) => (
                  <div key={p._id} className="product-card">
                    <div className="card-header-content">
                      <h3>{p.name}</h3>
                      <span className="category-badge">{p.category}</span>
                      <p className="price">${p.price}</p>
                    </div>
                    
                    <button 
                      onClick={() => handleViewSingleProduct(p._id)} 
                      className="action-card-btn detail-color"
                    >
                      🔍 Ver Detalles individuales
                    </button>

                    <div className="card-footer">
                      <span className={`status-badge ${p.available ? 'in-stock' : 'out-of-stock'}`}>{p.available ? 'Disponible' : 'Sin Stock'}</span>
                      <span className="stock-count">Cant: {p.stock}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}


        {/* PESTAÑA 2: AÑADIR */}
        {activeTab === 'add' && (
          <div className="form-center-wrapper">
            <div className="form-card-container">
              <form onSubmit={handleCreateProduct}>
                <div>
                  <label>Nombre del Producto:</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div>
                  <label>Precio ($):</label>
                  <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                    <div>
                  <label>Nueva Categoría:</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="" disabled>-- Selecciona una categoría --</option>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Cantidad en Stock:</label>
                  <input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} required />
                </div>
                <button type="submit">Guardar Producto</button>
              </form>
            </div>
          </div>
        )}

        {/* PESTAÑA 3: ACTUALIZAR */}
        {activeTab === 'update' && (
          <div className="view-section">
            {editingId ? (
              <div className="form-center-wrapper">

                <div className="form-card-container">
                  <h3>Modificar Atributos</h3>
                  <form onSubmit={handleUpdateProduct}>
                    <div>
                      <label>Nuevo Nombre:</label>
                      <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div>
                      <label>Nuevo Precio ($):</label>
                      <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
                    </div>
                                   {/* REFACTORIZADO: Selector dinámico en modo edición */}
                   <div>
                  <label>Nueva Categoría:</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                    <option value="" disabled>-- Selecciona una categoría --</option>
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                    <div>
                      <label>Modificar Stock:</label>
                      <input type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} required />
                    </div>
                    <div className="edit-actions-row">
                      <button type="submit">Actualizar Datos</button>
                      <button type="button" onClick={() => setEditingId('')} className="cancel-btn">Cancelar</button>
                    </div>
                  </form>
                </div>
              </div>
            ) : (
              products.length === 0 ? (
                <p className="empty-message">No hay productos para modificar.</p>
              ) : (
                <div className="products-grid">
                  {products.map((p) => (
                    <div key={p._id} className="product-card">
                      <div>
                        <h3>{p.name}</h3>
                        <p className="price">${p.price}</p>
                      </div>
                      <button onClick={() => startEdit(p)} className="action-card-btn edit-color">
                        Editar Atributos
                      </button>
                    </div>
                  ))}
                </div>
              )
            )}
          </div>
        )}

        {/* PESTAÑA 4: ELIMINAR */}
        {activeTab === 'delete' && (
          <div className="view-section">
            {products.length === 0 ? (
              <p className="empty-message">No hay productos para remover.</p>
            ) : (
              <div className="products-grid">
                {products.map((p) => (
                  <div key={p._id} className="product-card">
                    <div>
                      <h3>{p.name}</h3>
                      <p className="price">${p.price}</p>
                    </div>
                    <button 
                      onClick={() => handleDeleteProduct(p._id)} 
                      className="action-card-btn delete-color"
                    >
                      Eliminar permanentemente
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
            {/* VENTANA MODAL INTERACTIVA */}
      {showModal && selectedProduct && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detalle del Producto</h2>
              <button className="close-modal-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p><strong>ID en Base de Datos:</strong> <code>{selectedProduct._id}</code></p>
              <p><strong>Nombre comercial:</strong> {selectedProduct.name}</p>
              <p><strong>Precio unitario:</strong> ${selectedProduct.price}</p>
              <p><strong>Categoría asignada:</strong> {selectedProduct.category}</p>
              <p><strong>Unidades en almacén:</strong> {selectedProduct.stock} unidades</p>
              <p><strong>Estado de disponibilidad:</strong> 
                <span className={`status-badge ${selectedProduct.available ? 'in-stock' : 'out-of-stock'}`} style={{ marginLeft: '10px' }}>
                  {selectedProduct.available ? 'Disponible para venta' : 'Agotado'}
                </span>
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export { Products}

