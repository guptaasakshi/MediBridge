import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

export default function Login() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [formData, setFormData] = useState({ email: '', password: '', role: 'patient' })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [apiError, setApiError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(p => ({ ...p, [name]: value }))
        setErrors(p => ({ ...p, [name]: '' }))
        setApiError('')
    }

    const validate = () => {
        const e = {}
        if (!formData.email.trim()) e.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(formData.email)) e.email = 'Enter a valid email'
        if (!formData.password.trim()) e.password = 'Password is required'
        else if (formData.password.length < 6) e.password = 'Minimum 6 characters'
        return e
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        try {
            setLoading(true)
            setApiError('')
            const res = await API.post('/auth/login', {
                email: formData.email,
                password: formData.password,
                role: formData.role,
            })
            const { token, user } = res.data
            if (token) localStorage.setItem('token', token)
            login({ id: user.id, email: user.email, role: user.role, name: user.full_name || user.name || '' })
            const role = user.role || formData.role
            if (role === 'doctor') navigate('/doctor/dashboard')
            else if (role === 'admin') navigate('/admin/dashboard')
            else navigate('/patient/dashboard')
        } catch (err) {
            setApiError(err.response?.data?.message || 'Invalid credentials. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen relative flex flex-col overflow-hidden">

            {/* ── Layered dark background ── */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0a1628] to-slate-900" />
                <div className="absolute top-[-150px] left-[-100px] w-[550px] h-[550px] rounded-full bg-teal-600/12 blur-3xl" />
                <div className="absolute bottom-[-120px] right-[-80px] w-[450px] h-[450px] rounded-full bg-emerald-600/10 blur-3xl" />
                <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-teal-500/6 blur-2xl" />
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: 'radial-gradient(circle, #5eead4 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            </div>

            {/* ── Navbar ── */}
            <header className="px-8 py-5 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2.5 group">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center shadow-lg shadow-teal-500/30">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                            <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                            <path d="M12 8v8M8 12h8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }} className="text-xl font-bold">
                        <span className="text-white">Medi</span>
                        <span className="text-teal-400">Bridge</span>
                    </span>
                </Link>
                <Link to="/register" className="text-sm text-slate-400 hover:text-white transition font-medium">
                    New here?{' '}
                    <span className="text-teal-400 font-semibold hover:text-teal-300">Create account →</span>
                </Link>
            </header>

            {/* ── Card ── */}
            <div className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-[420px]">

                    <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40">
                        {/* Inner top highlight */}
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-3xl" />

                        {/* Header */}
                        <div className="text-center mb-7">
                            <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-teal-500/40">
                                <span className="text-2xl">🏥</span>
                            </div>
                            <h1 style={{ fontFamily: "'Sora', sans-serif" }} className="text-2xl font-bold text-white">
                                Welcome back
                            </h1>
                            <p className="text-slate-400 text-sm mt-1">Sign in to your MediBridge account</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Role selector */}
                            <div className="flex bg-black/20 border border-white/8 rounded-2xl p-1 gap-1">
                                {[
                                    { val: 'patient', icon: '🙋', label: 'Patient' },
                                    { val: 'doctor', icon: '🩺', label: 'Doctor' },
                                    { val: 'admin', icon: '🛡️', label: 'Admin' },
                                ].map(r => (
                                    <button key={r.val} type="button"
                                        onClick={() => setFormData(p => ({ ...p, role: r.val }))}
                                        className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200
                      ${formData.role === r.val
                                                ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30'
                                                : 'text-slate-400 hover:text-slate-200'}`}>
                                        <span>{r.icon}</span> {r.label}
                                    </button>
                                ))}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">
                                    Email Address
                                </label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange}
                                    placeholder="you@example.com"
                                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:ring-2 focus:bg-white/8
                    ${errors.email ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 hover:border-white/20 focus:ring-teal-500/40 focus:border-teal-500/50'}`}
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                                    <button type="button" className="text-xs text-teal-400 hover:text-teal-300 font-medium transition">
                                        Forgot password?
                                    </button>
                                </div>
                                <div className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 transition
                  ${errors.password
                                        ? 'border-red-500/50 bg-red-500/5 focus-within:ring-red-500/30'
                                        : 'border-white/10 bg-white/5 hover:border-white/20 focus-within:ring-teal-500/40 focus-within:border-teal-500/50'}`}>
                                    <input type={showPassword ? 'text' : 'password'} name="password"
                                        value={formData.password} onChange={handleChange} placeholder="••••••••"
                                        className="flex-1 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none bg-transparent" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                                        className="px-4 text-xs font-semibold text-slate-400 hover:text-teal-400 transition">
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                                {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                            </div>

                            {/* API error */}
                            {apiError && (
                                <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                                    <span className="text-base">⚠️</span>
                                    <p className="text-red-300 text-xs">{apiError}</p>
                                </div>
                            )}

                            {/* Submit */}
                            <button type="submit" disabled={loading}
                                className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-all duration-200 text-sm shadow-lg shadow-teal-500/25 mt-1 flex items-center justify-center gap-2">
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                        </svg>
                                        Signing in...
                                    </>
                                ) : 'Sign In →'}
                            </button>
                        </form>

                        <p className="text-center text-xs text-slate-500 mt-6">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-teal-400 font-semibold hover:text-teal-300 transition">
                                Create one free
                            </Link>
                        </p>
                    </div>

                    {/* Trust strip */}
                    <div className="flex items-center justify-center gap-6 mt-5">
                        {['🔒 Secure Login', '🇮🇳 ABDM Aligned', '✅ HIPAA Compliant'].map(b => (
                            <span key={b} className="text-xs text-slate-600 font-medium">{b}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}