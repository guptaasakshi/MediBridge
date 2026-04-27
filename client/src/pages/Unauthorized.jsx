import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Unauthorized() {
    const navigate = useNavigate()
    const { user } = useAuth()

    const goBack = () => {
        if (user?.role) navigate(`/${user.role}/dashboard`)
        else navigate('/')
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 text-center">
            <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-5xl">
                🚫
            </div>
            <h1 className="text-6xl font-bold text-slate-200 mb-2">403</h1>
            <h2 className="text-xl font-bold text-slate-700 mb-2">Access Denied</h2>
            <p className="text-slate-400 text-sm max-w-xs mb-8">
                You don't have permission to access this page. Please use your role-specific dashboard.
            </p>
            <button
                onClick={goBack}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-sm"
            >
                ← Go to My Dashboard
            </button>
        </div>
    )
}