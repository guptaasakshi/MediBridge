// src/pages/BookAppointment.jsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import API from '../services/api';

function useQuery() {
    return new URLSearchParams(useLocation().search);
}

export default function BookAppointment() {
    const query = useQuery();
    const navigate = useNavigate();
    const preselectedDoctorId = query.get('doctorId');

    const [form, setForm] = useState({
        doctor_id: preselectedDoctorId || '',
        appointment_date: '',
        appointment_time: '',
        symptoms: '',
        priority_level: 'normal',
        notes: '',
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [saving, setSaving] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((p) => ({ ...p, [name]: value }));
        setError('');
        setMessage('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.doctor_id || !form.appointment_date || !form.appointment_time) {
            setError('Doctor, date and time are required');
            return;
        }
        try {
            setSaving(true);
            const res = await API.post('/appointments', {
                doctor_id: Number(form.doctor_id),
                appointment_date: form.appointment_date,
                appointment_time: form.appointment_time,
                symptoms: form.symptoms,
                priority_level: form.priority_level,
                notes: form.notes,
            });
            setMessage(res.data?.message || 'Appointment booked successfully');
            setTimeout(() => {
                navigate('/my-appointments');
            }, 800);
        } catch (err) {
            const msg =
                err.response?.data?.message ||
                'Failed to book appointment. Check your profile and try again.';
            setError(msg);
        } finally {
            setSaving(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-xl mx-auto section-card p-6">
                <h1 className="text-xl font-bold text-slate-800 mb-1">
                    Book appointment
                </h1>
                <p className="text-xs text-slate-500 mb-5">
                    Select doctor, date and time to schedule your visit.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Doctor ID *
                        </label>
                        <input
                            type="number"
                            name="doctor_id"
                            value={form.doctor_id}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="e.g. 1"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">
                            (Temporary) Use ID from doctors list response.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Date *
                            </label>
                            <input
                                type="date"
                                name="appointment_date"
                                value={form.appointment_date}
                                onChange={handleChange}
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-600 mb-1">
                                Time *
                            </label>
                            <input
                                type="time"
                                name="appointment_time"
                                value={form.appointment_time}
                                onChange={handleChange}
                                className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Symptoms / Chief complaint
                        </label>
                        <textarea
                            name="symptoms"
                            value={form.symptoms}
                            onChange={handleChange}
                            rows={3}
                            className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="Fever, headache, cough since 2 days…"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Priority
                        </label>
                        <select
                            name="priority_level"
                            value={form.priority_level}
                            onChange={handleChange}
                            className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                        >
                            <option value="normal">Normal</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                            Notes for doctor
                        </label>
                        <textarea
                            name="notes"
                            value={form.notes}
                            onChange={handleChange}
                            rows={2}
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
                        {saving ? 'Booking…' : 'Book appointment'}
                    </button>
                </form>
            </div>
        </DashboardLayout>
    );
}