// src/pages/PatientProfile.jsx
import { useEffect, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialState = {
    age: '',
    gender: 'female',
    phone: '',
    blood_group: '',
    address: '',
};

export default function PatientProfile() {
    const [form, setForm] = useState(initialState);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError('');
                const res = await API.get('/patients/profile');
                if (res.data?.profile) {
                    const p = res.data.profile;
                    setForm({
                        age: p.age || '',
                        gender: p.gender || 'female',
                        phone: p.phone || '',
                        blood_group: p.blood_group || '',
                        address: p.address || '',
                    });
                }
            } catch (err) {
                // profile missing ho to ignore
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        setError('');
        setMessage('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.phone.trim()) {
            setError('Phone number is required');
            return;
        }
        try {
            setSaving(true);
            setError('');
            const res = await API.post('/patients/profile', {
                age: form.age ? Number(form.age) : null,
                gender: form.gender,
                phone: form.phone,
                blood_group: form.blood_group,
                address: form.address,
            });
            setMessage(res.data?.message || 'Profile saved');
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                'Failed to save profile. Please try again.';
            setError(msg);
        } finally {
            setSaving(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-xl mx-auto section-card p-6">
                <h1 className="text-xl font-bold text-slate-800 mb-1">
                    Patient Profile
                </h1>
                <p className="text-xs text-slate-500 mb-5">
                    Welcome, {user?.name || user?.email}. Complete your details to book
                    appointments faster.
                </p>

                {loading ? (
                    <p className="text-sm text-slate-500">Loading profile…</p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">
                                    Age
                                </label>
                                <input
                                    type="number"
                                    name="age"
                                    value={form.age}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">
                                    Gender
                                </label>
                                <select
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                >
                                    <option value="female">Female</option>
                                    <option value="male">Male</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Phone *
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Blood group
                            </label>
                            <input
                                type="text"
                                name="blood_group"
                                value={form.blood_group}
                                onChange={handleChange}
                                placeholder="B+"
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Address
                            </label>
                            <textarea
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                rows={3}
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        {error && (
                            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                                {error}
                            </p>
                        )}
                        {message && (
                            <p className="text-xs text-green-600 bg-green-50 border border-green-100 rounded-lg px-3 py-2">
                                {message}
                            </p>
                        )}

                        <button
                            disabled={saving}
                            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold px-4 py-2.5 rounded-lg"
                        >
                            {saving ? 'Saving…' : 'Save profile'}
                        </button>
                    </form>
                )}
            </div>
        </DashboardLayout>
    );
}