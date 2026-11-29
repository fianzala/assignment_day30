import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getServicesByProduct } from '../api/servicesApi.js'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const productId = Number(id)

    setProduct(null)
    setError('')
    setIsLoading(true)

    async function loadProduct() {
      if (!Number.isInteger(productId) || productId <= 0) {
        setError('Invalid product ID')
        setIsLoading(false)
        return
      }

      try {
        const result = await getServicesByProduct(
          productId,
          controller.signal,
        )
        setProduct(result)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err instanceof Error ? err.message : 'Failed to load product')
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id])

  if (isLoading) return <p>Loading product...</p>
  if (error) return <p role="alert">Could not load product: {error}</p>
  if (!product) return <p>Product not found</p>

  return (
    <article>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width="200" />
      <p>{product.description}</p>
      <p>${product.price}</p>
      <Link to="/products">Back to products</Link>
    </article>
  )
}