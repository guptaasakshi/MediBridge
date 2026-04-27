// src/pages/MyAppointments.jsx
import { useEffect, useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import API from '../services/api';

export default function MyAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                setLoading(true);
                const res = await API.get('/appointments/my');
                setAppointments(res.data?.appointments || []);
            } catch (err) {
                const msg =
                    err.response?.data?.message ||
                    'Failed to load your appointments. Make sure your patient profile is created.';
                setError(msg);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    return (
        <DashboardLayout>
            <div className="mb-6">
                <h1 className="text-xl font-bold text-slate-800">
                    My appointments
                </h1>
                <p className="text-xs text-slate-500">
                    View all your booked consultations and their status.
                </p>
            </div>

            {loading && <p className="text-sm text-slate-500">Loading…</p>}
            {error && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">
                    {error}
                </p>
            )}

            {!loading && appointments.length === 0 && !error && (
                <p className="text-sm text-slate-500">
                    No appointments yet. Book your first appointment from the doctors
                    page.
                </p>
            )}

            <div className="space-y-3">
                {appointments.map((a) => (
                    <div
                        key={a.id}
                        className="section-card px-4 py-3 flex items-center justify-between"
                    >
                        <div>
                            <p className="text-sm font-semibold text-slate-800">
                                Dr. {a.doctor_name || 'Doctor'}
                            </p>
                            <p className="text-xs text-slate-500">
                                {a.specialization || 'General Physician'}
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                                {a.appointment_date} · {a.appointment_time?.slice(0, 5)}
                            </p>
                            {a.symptoms && (
                                <p className="text-[11px] text-slate-400 mt-1">
                                    Symptoms: {a.symptoms}
                                </p>
                            )}
                        </div>
                        <div className="flex flex-col items-end gap-1">
                            <span
                                className={`badge ${a.status === 'completed'
                                        ? 'badge-green'
                                        : a.status === 'cancelled'
                                            ? 'badge-red'
                                            : 'badge-blue'
                                    }`}
                            >
                                {a.status}
                            </span>
                            {a.priority_level && (
                                <span className="badge badge-yellow text-[10px]">
                                    {a.priority_level}
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </DashboardLayout>
    );
}