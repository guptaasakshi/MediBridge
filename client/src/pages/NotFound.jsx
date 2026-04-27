import { useNavigate } from 'react-router-dom'

export default function NotFound() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto mb-6 text-5xl">
                🔍
            </div>
            <h1 className="text-6xl font-bold text-slate-200 mb-2">404</h1>
            <h2 className="text-xl font-bold text-slate-700 mb-2">Page Not Found</h2>
            <p className="text-slate-400 text-sm max-w-xs mb-8">
                The page you're looking for doesn't exist or has been moved.
            </p>
            <button
                onClick={() => navigate('/')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-sm"
            >
                ← Back to Login
            </button>
        </div>
    )
}