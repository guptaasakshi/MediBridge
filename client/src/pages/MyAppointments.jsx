// src/pages/MyAppointments.jsx

import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import API from '../services/api'

export default function MyAppointments() {

    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(false)
    const formatDate = (date) => {
        if (!date) return ''

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        })
    }

    const formatTime = (time) => {
        if (!time) return ''

        const [hours, minutes] = time.split(':')

        const date = new Date()
        date.setHours(hours)
        date.setMinutes(minutes)

        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
        })
    }

    const formatDateTime = (date) => {
        if (!date) return ''

        return new Date(date).toLocaleString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        })
    }
    // =========================================================
    // ✅ FETCH APPOINTMENTS
    // =========================================================

    useEffect(() => {

        const fetchAppointments = async () => {

            try {

                setLoading(true)

                // =============================================
                // ✅ LOCAL STORAGE DEMO APPOINTMENTS
                // =============================================

                const localAppointments =
                    JSON.parse(
                        localStorage.getItem(
                            'appointments'
                        )
                    ) || []

                // =============================================
                // ✅ BACKEND APPOINTMENTS
                // =============================================

                let backendAppointments = []

                try {

                    const res = await API.get(
                        '/appointments/my'
                    )

                    backendAppointments =
                        res.data?.appointments || []

                } catch (err) {

                    console.log(
                        'Backend appointments failed'
                    )
                }

                // =============================================
                // ✅ MERGE BOTH
                // =============================================

                setAppointments([
                    ...localAppointments,
                    ...backendAppointments,
                ])

            } catch (err) {

                console.log(err)

            } finally {

                setLoading(false)
            }
        }

        fetchAppointments()

    }, [])

    return (

        <DashboardLayout>

            <div className="max-w-6xl mx-auto">

                {/* ========================================= */}
                {/* HEADER */}
                {/* ========================================= */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-slate-800">
                        📅 My Appointments
                    </h1>

                    <p className="text-slate-500 mt-2">
                        View all your booked consultations
                    </p>

                </div>

                {/* ========================================= */}
                {/* LOADING */}
                {/* ========================================= */}

                {loading && (

                    <div className="bg-white border border-slate-200 rounded-3xl p-6">
                        Loading appointments...
                    </div>
                )}

                {/* ========================================= */}
                {/* EMPTY */}
                {/* ========================================= */}

                {!loading &&
                    appointments.length === 0 && (

                        <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center">

                            <h2 className="text-2xl font-bold text-slate-700">
                                No appointments yet
                            </h2>

                            <p className="text-slate-500 mt-2">
                                Book your first appointment
                            </p>

                        </div>
                    )}

                {/* ========================================= */}
                {/* APPOINTMENTS */}
                {/* ========================================= */}

                <div className="space-y-5">

                    {appointments.map((a, index) => (

                        <div
                            key={a.id || index}
                            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm"
                        >

                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                                {/* LEFT */}

                                <div>

                                    <h2 className="text-2xl font-bold text-slate-800">

                                        {a.doctor_name ||
                                            a.doctor?.name ||
                                            'Doctor'}

                                    </h2>

                                    <p className="text-teal-600 font-semibold mt-1">

                                        {a.specialization ||
                                            a.doctor?.specialization ||
                                            'General Physician'}

                                    </p>

                                    <div className="mt-4 space-y-2 text-slate-600">

                                        <p>
                                            📅 Appointment Date:{' '}
                                            {formatDate(a.appointment_date)}
                                        </p>

                                        <p>
                                            ⏰ Slot Time:{' '}
                                            {formatTime(a.appointment_time)}
                                        </p>

                                        <p>
                                            📝 Booked On:{' '}
                                            {formatDateTime(a.created_at)}
                                        </p>

                                        <p>
                                            🚨 Priority:{' '}
                                            {a.priority_level}
                                        </p>

                                        {a.symptoms && (

                                            <p>
                                                🩺 Symptoms:{' '}
                                                {a.symptoms}
                                            </p>
                                        )}

                                    </div>
                                </div>

                                {/* RIGHT */}

                                <div className="flex flex-col items-start lg:items-end gap-3">

                                    <span
                                        className={`
                                            px-4 py-2 rounded-2xl text-sm font-bold

                                            ${a.status === 'confirmed'
                                                ? 'bg-green-100 text-green-700'
                                                : a.status === 'cancelled'
                                                    ? 'bg-red-100 text-red-700'
                                                    : 'bg-yellow-100 text-yellow-700'
                                            }
                                        `}
                                    >
                                        {a.status || 'pending'}
                                    </span>

                                    <button
                                        className="bg-slate-100 hover:bg-slate-200 px-5 py-3 rounded-2xl font-semibold transition"
                                    >
                                        View Details
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </DashboardLayout>
    )
}