import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const roleHome = {
    admin: '/manage-products',
    buyer: '/categories',
}

export default function Login() {
    const { user, login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const from = location.state?.from?.pathname || '/'

    if (user) {
        return (
        <Navigate
            to={from || roleHome[user.role] || '/'}
            replace
        />
        )
    }

    const handleLogin = (role) => {
        login(role)
        navigate(from, { replace: true })
    }

    return (
    <section className="mx-auto w-full max-w-md">
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        <div className="space-y-3 p-6 sm:p-8">
            <button
                type="button"
                onClick={() => handleLogin('buyer')}
                className="group flex w-full items-center justify-between rounded-xl bg-cyan-800 px-4 py-4 text-left text-white cursor-pointer transition hover:bg-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800"
            >
                <span className="block font-semibold">Masuk sebagai Pembeli</span>
                <span className="text-xl transition-transform group-hover:translate-x-1">
                    →
                </span>
            </button>

            <button
                type="button"
                onClick={() => handleLogin('admin')}
                className="group flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-4 text-left text-slate-800 cursor-pointer transition hover:border-cyan-300 hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-800"
            >
                <span className="block font-semibold">Masuk sebagai Admin</span>
                <span className="text-xl text-cyan-800 transition-transform group-hover:translate-x-1">
                    →
                </span>
            </button>
        </div>
     </div>
    </section>
    )
}
