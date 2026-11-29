const BASE_URL = 'https://fakestoreapi.com/products'

async function request(url, options) {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error('Request gagal: ' + response.status)
  return response.json()
}

const jsonBody = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})

export const getProducts = (signal) =>
  request(BASE_URL, { signal })

export const getProductById = (id, signal) =>
  request(`${BASE_URL}/${id}`, { signal })

export const getCategories = (signal) =>
  request(`${BASE_URL}/categories`, { signal })

export const getProductsByCategory = (category, signal) =>
  request(
    `${BASE_URL}/category/${encodeURIComponent(category)}`,
    { signal },
  )

export const createService = (data) =>
  request(BASE_URL, jsonBody('POST', data))

export const updateService = (id, changes) =>
  request(`${BASE_URL}/${id}`, jsonBody('PATCH', changes))

export const deleteService = (id) =>
  request(`${BASE_URL}/${id}`, { method: 'DELETE' })