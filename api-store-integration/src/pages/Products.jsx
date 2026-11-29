import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getServices } from '../api/servicesApi.js'

export default function Products() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  const controller = new AbortController()

  async function loadProducts() {
    try {
      const result = await getServices(controller.signal)
      if (!controller.signal.aborted) setProducts(result)
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err instanceof Error ? err.message : 'Failed to load products')
      }
    } finally {
      if (!controller.signal.aborted) setIsLoading(false)
    }
  }

  loadProducts()

  return () => controller.abort()
}, [])

  if (isLoading) return <p>Loading products...</p>
  if (error) return <p role="alert">Could not load products: {error}</p>

  return (
    <>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/products/${product.id}`}>{product.title}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}