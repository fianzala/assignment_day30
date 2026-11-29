import { useEffect, useState } from 'react'
import { getProducts } from '../api/servicesApi.js'
import ProductCard from '../components/ProductCard.jsx'

const PRODUCTS_PER_PAGE = 6

export default function Products() {
    const [products, setProducts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')
    const [currentPage, setCurrentPage] = useState(1)

    useEffect(() => {
        const controller = new AbortController()

        async function loadProducts() {
            try {
                const result = await getProducts(controller.signal)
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

    if (isLoading) {
        return (
            <p role="status" className="py-8 text-center text-slate-600">
                Memuat produk...
            </p>
        )
    }
    if (error) {
        return (
            <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700"
            >
                Gagal memuat produk: {error}
            </p>
        )
    }

    const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE)
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    const visibleProducts = products.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE,
    )

    return (
        <section>
            <h1 className="mb-6 text-2xl font-bold text-slate-900">Products</h1>

            {products.length === 0 ? (
                <p className="text-slate-600">Belum ada produk untuk ditampilkan.</p>
            ) : (
                <>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {totalPages > 1 && (
                    <nav
                    aria-label="Navigasi halaman produk"
                    className="mt-8 flex flex-wrap items-center justify-center gap-2"
                    >
                    <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page - 1)}
                        disabled={currentPage === 1}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 cursor-pointer transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Sebelumnya
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                        (page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => setCurrentPage(page)}
                            aria-current={currentPage === page ? 'page' : undefined}
                            className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold cursor-pointer transition ${
                            currentPage === page
                                ? 'bg-cyan-800 text-white'
                                : 'border border-slate-300 text-slate-700 hover:bg-slate-100'
                            }`}
                        >
                            {page}
                        </button>
                        ),
                    )}

                    <button
                        type="button"
                        onClick={() => setCurrentPage((page) => page + 1)}
                        disabled={currentPage === totalPages}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 cursor-pointer transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Selanjutnya
                    </button>
                    </nav>
                )}
                </>
            )}
        </section>
    )
}