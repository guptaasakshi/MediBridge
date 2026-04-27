// src/pages/DoctorsList.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import API from '../services/api';

export default function DoctorsList() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                setLoading(true);
                const res = await API.get('/doctors');
                setDoctors(res.data?.doctors || []);
            } catch (err) {
                const msg =
                    err.response?.data?.message || 'Failed to load doctors list.';
                setError(msg);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const handleBook = (doctorId) => {
        navigate(`/book-appointment?doctorId=${doctorId}`);
    };

    return (
        <DashboardLayout>
            <div className="mb-6">
                <h1 className="text-xl font-bold text-slate-800">Find a doctor</h1>
                <p className="text-xs text-slate-500">
                    Browse available doctors and book an appointment.
                </p>
            </div>

            {loading && <p className="text-sm text-slate-500">Loading doctors…</p>}
            {error && (
                <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2 mb-4">
                    {error}
                </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctors.map((d) => (
                    <div
                        key={d.id}
                        className="section-card p-4 flex flex-col justify-between"
                    >
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                                {d.full_name ? d.full_name[0] : 'D'}
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-slate-800">
                                    Dr. {d.full_name}
                                </p>
                                <p className="text-xs text-slate-500">
                                    {d.specialization || 'General Physician'}
                                </p>
                                {d.qualification && (
                                    <p className="text-xs text-slate-400">{d.qualification}</p>
                                )}
                            </div>
                        </div>

                        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                            <div>
                                {d.experience_years != null && (
                                    <p>{d.experience_years} years experience</p>
                                )}
                                {d.consultation_fee != null && (
                                    <p>Fee: ₹{d.consultation_fee}</p>
                                )}
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span
                                    className={`badge ${d.availability_status === 'available'
                                            ? 'badge-green'
                                            : 'badge-yellow'
                                        }`}
                                >
                                    {d.availability_status}
                                </span>
                                <button
                                    onClick={() => handleBook(d.id)}
                                    className="mt-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg"
                                >
                                    Book appointment
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {!loading && doctors.length === 0 && !error && (
                    <p className="text-sm text-slate-500">
                        No doctors found. Doctor profiles might not be set up yet.
                    </p>
                )}
            </div>
        </DashboardLayout>
    );
}