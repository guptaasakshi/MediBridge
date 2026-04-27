// src/pages/Register.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialState = {
    full_name: '',
    email: '',
    password: '',
    role: 'patient',
};

export default function Register() {
    const [form, setForm] = useState(initialState);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        setErrors((p) => ({ ...p, [name]: '' }));
        setApiError('');
    };

    const validate = () => {
        const e = {};
        if (!form.full_name.trim()) e.full_name = 'Full name is required';
        if (!form.email.trim()) e.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
        if (!form.password.trim()) e.password = 'Password is required';
        else if (form.password.length < 6) e.password = 'Minimum 6 characters';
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

            const res = await API.post('/auth/register', {
                full_name: form.full_name,
                email: form.email,
                password: form.password,
                role: form.role,
            });

            // Optional: backend agar token return karta hai to auto-login
            if (res.data?.token && res.data?.user) {
                localStorage.setItem('token', res.data.token);
                login({
                    email: res.data.user.email,
                    role: res.data.user.role,
                    name: res.data.user.full_name,
                });
                navigate(`/${res.data.user.role}/dashboard`);
            } else {
                // warna sirf login page par le jao
                navigate('/login');
            }
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                'Registration failed. Please try again.';
            setApiError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex flex-col">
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
                    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
                        <div className="text-center mb-7">
                            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                                <span className="text-2xl">📝</span>
                            </div>
                            <h1 className="text-2xl font-bold text-slate-800">
                                Create your account
                            </h1>
                            <p className="text-slate-400 text-sm mt-1">
                                Join MediBridge AI as patient or doctor
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Full name
                                </label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={form.full_name}
                                    onChange={handleChange}
                                    placeholder="Sakshi Gupta"
                                    className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-400
                  ${errors.full_name
                                            ? 'border-red-400 bg-red-50'
                                            : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                                        }`}
                                />
                                {errors.full_name && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.full_name}
                                    </p>
                                )}
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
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
                                <input
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-blue-500 focus:border-blue-400
                  ${errors.password
                                            ? 'border-red-400 bg-red-50'
                                            : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                                        }`}
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-xs mt-1">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* Role */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Register as
                                </label>
                                <select
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400"
                                >
                                    <option value="patient">🙋 Patient</option>
                                    <option value="doctor">🩺 Doctor</option>
                                </select>
                            </div>

                            {apiError && (
                                <p className="text-red-500 text-xs mt-1">{apiError}</p>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition text-sm mt-2 shadow-md shadow-blue-200"
                            >
                                {loading ? 'Creating account…' : 'Create account →'}
                            </button>
                        </form>

                        <p className="text-xs text-slate-500 mt-4 text-center">
                            Already have an account?{' '}
                            <button
                                type="button"
                                onClick={() => navigate('/login')}
                                className="text-blue-600 font-semibold"
                            >
                                Sign in
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}