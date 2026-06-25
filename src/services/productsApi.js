const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:3001/products' 
  : 'https://onrender.com';

// Cabecera común para ahorrar código
const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
})

export const productsApi = {
  // GET /products
  getAll: async (token) => {
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: getHeaders(token)
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.message || 'Error al cargar los productos')
    return data.data || data
  },

  // GET /products/:id
  getById: async (id, token) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: getHeaders(token)
    })
    const data = await response.json()
    if (!response.ok || !data.success) throw new Error(data.message || 'No se pudo obtener el detalle')
    return data.data
  },

  // POST /products
  create: async (productData, token) => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(productData)
    })
    const data = await response.json()
    if (!response.ok || !data.success) throw new Error(data.error || data.message || 'Error al crear producto')
    return data.data || data
  },

  // PUT /products/:id
  update: async (id, productData, token) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(productData)
    })
    const data = await response.json()
    if (!response.ok || !data.success) throw new Error(data.error || data.message || 'Error al actualizar')
    return data.data || data
  },

  // DELETE /products/:id
  delete: async (id, token) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    })
    const data = await response.json()
    if (!response.ok || !data.success) throw new Error(data.message || 'No se pudo eliminar el producto')
    return true
  }
}
