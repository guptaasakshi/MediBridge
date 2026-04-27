// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

const demoCredentials = [
    { role: 'patient', email: 'patient@medibridge.ai', password: 'patient123' },
    { role: 'doctor', email: 'doctor@medibridge.ai', password: 'doctor123' },
    { role: 'admin', email: 'admin@medibridge.ai', password: 'admin123' },
];

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'patient',
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
        setErrors((p) => ({ ...p, [name]: '' }));
        setApiError('');
    };

    const validate = () => {
        const e = {};
        if (!formData.email.trim()) e.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email))
            e.email = 'Enter a valid email';
        if (!formData.password.trim()) e.password = 'Password is required';
        else if (formData.password.length < 6)
            e.password = 'Minimum 6 characters';
        return e;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errs = validate();
        if (Object.keys(errs).length) {
            setErrors(errs);
            return;
        }

        try {
            setLoading(true);
            setApiError('');

            // Backend call
            const res = await API.post('/auth/login', {
                email: formData.email,
                password: formData.password,
                role: formData.role, // agar tum backend me role bhi check kar rahi ho
            });

            const { token, user } = res.data;

            // Token store karo (axios interceptor isse header me bhej dega)
            if (token) {
                localStorage.setItem('token', token);
            }

            // AuthContext ko update karo
            // ensure karo ke tumhare backend ka user object yeh fields de raha ho
            login({
                id: user.id,
                email: user.email,
                role: user.role,
                name: user.full_name || user.name || '',
            });

            // Role-based redirect
            const role = user.role || formData.role;
            if (role === 'doctor') navigate('/doctor/dashboard');
            else if (role === 'admin') navigate('/admin/dashboard');
            else navigate('/patient/dashboard');
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                'Invalid credentials. Please try again.';
            setApiError(msg);
        } finally {
            setLoading(false);
        }
    };

    const fillDemo = (cred) => {
        setFormData({
            email: cred.email,
            password: cred.password,
            role: cred.role,
        });
        setErrors({});
        setApiError('');
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex flex-col">
            {/* Top bar */}
            <header className="px-8 py-5 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-600 rounded-xl flex items-center justify-center">
                    <span className="text-white text-sm font-bold">M</span>
                </div>
                <span className="brand text-lg font-bold text-slate-800">
                    Medi<span className="text-blue-600">Bridge</span>
                    <span className="text-slate-400 font-normal text-base"> AI</span>
                </span>
            </header>

            <div className="flex-1 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-md">
                    {/* Card */}
                    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
                        <div className="text-center mb-7">
                            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                                <span className="text-2xl">🏥</span>
                            </div>
                            <h1 className="text-2xl font-bold text-slate-800">
                                Welcome back
                            </h1>
                            <p className="text-slate-400 text-sm mt-1">
                                Sign in to MediBridge AI
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-400
                  ${errors.email
                                            ? 'border-red-400 bg-red-50'
                                            : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                                        }`}
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Password
                                </label>
                                <div
                                    className={`flex items-center border rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500
                  ${errors.password
                                            ? 'border-red-400 bg-red-50'
                                            : 'border-slate-200 bg-slate-50'
                                        }`}
                                >
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="flex-1 px-4 py-2.5 text-sm outline-none bg-transparent"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="px-3 text-xs font-semibold text-blue-600 hover:text-blue-700"
                                    >
                                        {showPassword ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Role */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Login as
                                </label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400"
                                >
                                    <option value="patient">🙋 Patient</option>
                                    <option value="doctor">🩺 Doctor</option>
                                    <option value="admin">🛡️ Admin</option>
                                </select>
                            </div>

                            {apiError && (
                                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                                    {apiError}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition text-sm mt-2 shadow-md shadow-blue-200"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg
                                            className="animate-spin h-4 w-4 text-white"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8v8z"
                                            />
                                        </svg>
                                        Signing in...
                                    </span>
                                ) : (
                                    'Sign In →'
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Demo credentials */}
                    <div className="mt-5 bg-white/70 backdrop-blur-sm border border-slate-200 rounded-2xl p-4">
                        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                            🔑 Demo Credentials — click to fill
                        </p>
                        <div className="space-y-2">
                            {demoCredentials.map((c) => (
                                <button
                                    key={c.role}
                                    onClick={() => fillDemo(c)}
                                    className="w-full text-left px-3 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 border border-transparent hover:border-blue-200 transition text-xs"
                                >
                                    <span className="font-semibold capitalize text-slate-700">
                                        {c.role}
                                    </span>
                                    <span className="text-slate-400 ml-2">{c.email}</span>
                                    <span className="text-slate-300 mx-1">·</span>
                                    <span className="text-slate-400">{c.password}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}