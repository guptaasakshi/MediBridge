import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

const initialState = { full_name: '', email: '', password: '', role: 'patient' }

export default function Register() {
    const [form, setForm] = useState(initialState)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [apiError, setApiError] = useState('')
    const [showPass, setShowPass] = useState(false)
    const navigate = useNavigate()
    const { login } = useAuth()

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm(p => ({ ...p, [name]: value }))
        setErrors(p => ({ ...p, [name]: '' }))
        setApiError('')
    }

    const validate = () => {
        const e = {}
        if (!form.full_name.trim()) e.full_name = 'Full name is required'
        if (!form.email.trim()) e.email = 'Email is required'
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
        if (!form.password.trim()) e.password = 'Password is required'
        else if (form.password.length < 6) e.password = 'Minimum 6 characters'
        return e
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errs = validate()
        if (Object.keys(errs).length) { setErrors(errs); return }
        try {
            setLoading(true)
            setApiError('')
            const res = await API.post('/auth/register', {
                full_name: form.full_name,
                email: form.email,
                password: form.password,
                role: form.role,
            })
            if (res.data?.token && res.data?.user) {
                localStorage.setItem('token', res.data.token)
                login({ email: res.data.user.email, role: res.data.user.role, name: res.data.user.full_name })
                navigate(`/${res.data.user.role}/dashboard`)
            } else {
                navigate('/login')
            }
        } catch (err) {
            setApiError(err.response?.data?.message || 'Registration failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen relative flex flex-col overflow-hidden">

            {/* ── Dark transparent background ── */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-[#0a1628] to-slate-900" />
                <div className="absolute top-[-100px] right-[-80px] w-[500px] h-[500px] rounded-full bg-emerald-600/10 blur-3xl" />
                <div className="absolute bottom-[-120px] left-[-60px] w-[420px] h-[420px] rounded-full bg-teal-600/10 blur-3xl" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-900/15 blur-3xl" />
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: 'radial-gradient(circle, #5eead4 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            </div>

            {/* ── Navbar ── */}
            <header className="px-8 py-5 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2.5">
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
                <Link to="/login" className="text-sm text-slate-400 hover:text-white transition font-medium">
                    Already have an account?{' '}
                    <span className="text-teal-400 font-semibold hover:text-teal-300">Sign in →</span>
                </Link>
            </header>

            {/* ── Form ── */}
            <div className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-[440px]">

                    <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl shadow-black/40">
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-t-3xl" />

                        {/* Header */}
                        <div className="text-center mb-7">
                            <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-teal-500/40">
                                <span className="text-2xl">📝</span>
                            </div>
                            <h1 style={{ fontFamily: "'Sora', sans-serif" }} className="text-2xl font-bold text-white">
                                Create your account
                            </h1>
                            <p className="text-slate-400 text-sm mt-1">Join MediBridge AI as patient or doctor</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">

                            {/* Role toggle */}
                            <div className="flex bg-black/20 border border-white/8 rounded-2xl p-1 gap-1">
                                {[
                                    { val: 'patient', icon: '🙋', label: 'Patient' },
                                    { val: 'doctor', icon: '🩺', label: 'Doctor' },
                                ].map(r => (
                                    <button key={r.val} type="button"
                                        onClick={() => setForm(p => ({ ...p, role: r.val }))}
                                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                      ${form.role === r.val
                                                ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/30'
                                                : 'text-slate-400 hover:text-slate-200'}`}>
                                        <span>{r.icon}</span> {r.label}
                                    </button>
                                ))}
                            </div>

                            {/* Full Name */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Full Name</label>
                                <input type="text" name="full_name" value={form.full_name} onChange={handleChange}
                                    placeholder="e.g. Sakshi Gupta"
                                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:ring-2 focus:bg-white/8
                    ${errors.full_name ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 hover:border-white/20 focus:ring-teal-500/40 focus:border-teal-500/50'}`}
                                />
                                {errors.full_name && <p className="text-red-400 text-xs mt-1">{errors.full_name}</p>}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Email Address</label>
                                <input type="email" name="email" value={form.email} onChange={handleChange}
                                    placeholder="you@example.com"
                                    className={`w-full bg-white/5 border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 outline-none transition focus:ring-2 focus:bg-white/8
                    ${errors.email ? 'border-red-500/50 focus:ring-red-500/30' : 'border-white/10 hover:border-white/20 focus:ring-teal-500/40 focus:border-teal-500/50'}`}
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Password</label>
                                <div className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 transition
                  ${errors.password
                                        ? 'border-red-500/50 bg-red-500/5 focus-within:ring-red-500/30'
                                        : 'border-white/10 bg-white/5 hover:border-white/20 focus-within:ring-teal-500/40 focus-within:border-teal-500/50'}`}>
                                    <input type={showPass ? 'text' : 'password'} name="password"
                                        value={form.password} onChange={handleChange} placeholder="Min. 6 characters"
                                        className="flex-1 px-4 py-3 text-sm text-white placeholder-slate-600 outline-none bg-transparent" />
                                    <button type="button" onClick={() => setShowPass(!showPass)}
                                        className="px-4 text-xs font-semibold text-slate-400 hover:text-teal-400 transition">
                                        {showPass ? 'Hide' : 'Show'}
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
                                        Creating account...
                                    </>
                                ) : 'Create Account →'}
                            </button>
                        </form>

                        <p className="text-center text-xs text-slate-500 mt-6">
                            Already have an account?{' '}
                            <Link to="/login" className="text-teal-400 font-semibold hover:text-teal-300 transition">Sign in</Link>
                        </p>
                    </div>

                    {/* Trust strip */}
                    <div className="flex items-center justify-center gap-6 mt-5">
                        {['🔒 Secure & Private', '🇮🇳 ABDM Aligned', '🆓 Free to Join'].map(b => (
                            <span key={b} className="text-xs text-slate-600 font-medium">{b}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}