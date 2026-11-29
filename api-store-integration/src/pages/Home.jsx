export default function Home() {
  return (
    <>
    <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-linear-to-br from-slate-950 via-cyan-950 to-slate-900 px-6 py-10 text-white shadow-xl shadow-cyan-950/10 sm:px-10 sm:py-14 lg:grid-cols-2 lg:px-14">
        <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm font-medium text-cyan-100">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Pilihan menarik, belanja lebih mudah
            </span>

            <h1
                id="home-title"
                className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
            >
                Temukan produk yang <br/>
                <span className="text-cyan-300">tepat untukmu.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
                Jelajahi berbagai pilihan produk, lihat detail dan harganya, lalu
                temukan favoritmu di Toko Silent Majority.
            </p>
        </div>
    </div>
    </>
  )
}
