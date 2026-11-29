import { useEffect, useState } from 'react'
import { getCategories } from '../api/servicesApi.js'
import { Link } from 'react-router-dom'

export default function Category() {
    const [categories, setCategories] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const controller = new AbortController()

        async function loadCategories() {
            try {
                const result = await getCategories(controller.signal)
                if (!controller.signal.aborted) setCategories(result)
            } catch (err) {
                if (err.name !== 'AbortError') {
                setError(
                    err instanceof Error
                    ? err.message
                    : 'Gagal memuat kategori.',
                )
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false)
            }
        }

        loadCategories()
        return () => controller.abort()
    }, [])

    if (isLoading) {
        return (
        <p role="status" className="py-8 text-center text-slate-600">
            Memuat kategori...
        </p>
        )
    }

    if (error) {
        return (
        <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700"
        >
            Gagal memuat kategori: {error}
        </p>
        )
    }

    return (
        <section>
        <p className="text-sm font-semibold uppercase tracking-wider text-cyan-800">
            Jelajahi koleksi
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Kategori Produk</h1>
        <p className="mt-2 text-slate-600">
            Lihat kategori produk yang tersedia di toko kami.
        </p>

        {categories.length === 0 ? (
            <p className="mt-8 text-slate-600">Belum ada kategori.</p>
        ) : (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => (
                <Link
                    key={category}
                    to={`/categories/${encodeURIComponent(category)}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-200 hover:shadow-lg"
                    >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-sm font-bold text-cyan-800 transition group-hover:bg-cyan-800 group-hover:text-white">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="mt-5 text-lg font-semibold capitalize text-slate-900">
                        {category}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                        Jelajahi pilihan produk dalam kategori ini.
                    </p>
                </Link>
            ))}
            </div>
        )}
        </section>
    )
}