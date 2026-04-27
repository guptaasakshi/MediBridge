// src/pages/DoctorProfile.jsx
import { useEffect, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const initialState = {
    specialization: '',
    qualification: '',
    experience_years: '',
    consultation_fee: '',
    phone: '',
    availability_status: 'available',
};

export default function DoctorProfile() {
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
                const res = await API.get('/doctors/profile');
                if (res.data?.profile) {
                    const d = res.data.profile;
                    setForm({
                        specialization: d.specialization || '',
                        qualification: d.qualification || '',
                        experience_years: d.experience_years || '',
                        consultation_fee: d.consultation_fee || '',
                        phone: d.phone || '',
                        availability_status: d.availability_status || 'available',
                    });
                }
            } catch (err) {
                // ignore if not created yet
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
        if (!form.specialization.trim() || !form.phone.trim()) {
            setError('Specialization and phone are required');
            return;
        }
        try {
            setSaving(true);
            const res = await API.post('/doctors/profile', {
                specialization: form.specialization,
                qualification: form.qualification,
                experience_years: form.experience_years
                    ? Number(form.experience_years)
                    : null,
                consultation_fee: form.consultation_fee
                    ? Number(form.consultation_fee)
                    : null,
                phone: form.phone,
                availability_status: form.availability_status,
            });
            setMessage(res.data?.message || 'Profile saved');
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                'Failed to save doctor profile. Please try again.';
            setError(msg);
        } finally {
            setSaving(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-xl mx-auto section-card p-6">
                <h1 className="text-xl font-bold text-slate-800 mb-1">
                    Doctor Profile
                </h1>
                <p className="text-xs text-slate-500 mb-5">
                    Welcome, Dr. {user?.name || user?.email}. Complete your profile so
                    patients can find and book you.
                </p>

                {loading ? (
                    <p className="text-sm text-slate-500">Loading profile…</p>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Specialization *
                            </label>
                            <input
                                type="text"
                                name="specialization"
                                value={form.specialization}
                                onChange={handleChange}
                                placeholder="Cardiologist"
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Qualification
                            </label>
                            <input
                                type="text"
                                name="qualification"
                                value={form.qualification}
                                onChange={handleChange}
                                placeholder="MBBS, MD"
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">
                                    Experience (years)
                                </label>
                                <input
                                    type="number"
                                    name="experience_years"
                                    value={form.experience_years}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">
                                    Consultation fee (₹)
                                </label>
                                <input
                                    type="number"
                                    name="consultation_fee"
                                    value={form.consultation_fee}
                                    onChange={handleChange}
                                    className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                />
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
                                Availability status
                            </label>
                            <select
                                name="availability_status"
                                value={form.availability_status}
                                onChange={handleChange}
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            >
                                <option value="available">Available</option>
                                <option value="busy">Busy</option>
                                <option value="on_leave">On leave</option>
                            </select>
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
                            {saving ? 'Saving…' : 'Save doctor profile'}
                        </button>
                    </form>
                )}
            </div>
        </DashboardLayout>
    );
}