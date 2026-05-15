// ===============================
// UPDATED DoctorDashboard.jsx
// ===============================

import { useEffect, useMemo, useState } from 'react'

import DashboardLayout from '../components/layout/DashboardLayout'

import { useAuth } from '../context/AuthContext'

import API from '../services/api'

import {
    MetricCard,
    AlertBanner,
    SectionHeader,
    EmptyState,
} from '../components/common/UIElements'

const priorityColor = {

    Critical: 'badge-red',

    High: 'badge-red',

    Medium: 'badge-yellow',

    Low: 'badge-blue',

    normal: 'badge-green',
}

export default function DoctorDashboard() {

    const { user } = useAuth()

    const [appointments, setAppointments] = useState([])

    const [pendingReports, setPendingReports] = useState([])

    const [doctorProfile, setDoctorProfile] = useState(null)

    const [loading, setLoading] = useState(true)

    const [error, setError] = useState('')

    const [search, setSearch] = useState('')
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
        return time.slice(0, 5)
    }
    // =========================
    // FETCH DASHBOARD
    // =========================
    const fetchDashboard = async () => {

        try {

            setLoading(true)

            const [appointmentRes, reportRes, profileRes] = await Promise.allSettled([
                API.get('/appointments/doctor'),
                API.get('/reports/doctor'),
                API.get('/doctors/profile'),
            ])

            if (appointmentRes.status === 'fulfilled') {
                setAppointments(appointmentRes.value.data.appointments || [])
            }

            if (reportRes.status === 'fulfilled') {
                setPendingReports(reportRes.value.data.reports || [])
            }

            if (profileRes.status === 'fulfilled') {
                setDoctorProfile(profileRes.value.data.profile || null)
            }

            // setAppointments(
            //     appointmentRes.data.appointments || []
            // )

            // setPendingReports(
            //     reportRes.data.reports || []
            // )

            // setDoctorProfile(
            //     profileRes.data.profile || null
            // )

        } catch (err) {

            console.log(err)

            setError(
                err.response?.data?.message ||
                'Failed to load dashboard'
            )

        } finally {

            setLoading(false)
        }
    }

    // =========================
    // AUTO REFRESH
    // =========================
    useEffect(() => {

        fetchDashboard()

        const interval = setInterval(() => {

            fetchDashboard()

        }, 5000)

        return () => clearInterval(interval)

    }, [])

    // =========================
    // NORMALIZE
    // =========================
    const normalizedAppointments = useMemo(() => {

        return appointments.map((item) => ({

            id: item.id,

            patientName:
                item.patient_name || 'Unknown',

            age:
                item.patient_age || '—',

            complaint:
                item.symptoms || 'No symptoms',

            priority:
                item.priority_level || 'normal',

            time:
                `${formatDate(item.appointment_date)} · ${formatTime(item.appointment_time)}`,

            status:
                item.status || 'scheduled',

            riskNote:
                item.notes || '',

        }))

    }, [appointments])

    // =========================
    // SEARCH
    // =========================
    const filteredAppointments = useMemo(() => {

        const q =
            search.toLowerCase().trim()

        if (!q)
            return normalizedAppointments

        return normalizedAppointments.filter((p) =>

            [
                p.patientName,
                p.complaint,
                p.priority,
                p.status
            ]
                .join(' ')
                .toLowerCase()
                .includes(q)

        )

    }, [normalizedAppointments, search])

    // =========================
    // CRITICAL CASES
    // =========================
    const criticalCases = useMemo(() => {

        return normalizedAppointments.filter(

            (p) =>
                p.priority === 'Critical' ||
                p.priority === 'High'

        )

    }, [normalizedAppointments])

    const urgentPatient = criticalCases[0]

    // =========================
    // UPDATE STATUS
    // =========================
    const updateStatus = async (
        id,
        status
    ) => {

        try {

            const res = await API.patch(
                `/appointments/${id}/status`,
                { status }
            )

            const updatedAppointment =
                res.data.appointment

            setAppointments((prev) =>

                prev.map((a) =>

                    a.id === id
                        ? {
                            ...a,
                            status:
                                updatedAppointment.status
                        }
                        : a

                )

            )

            // OPTIONAL REFRESH
            fetchDashboard()

        } catch (err) {

            console.log(err)

            alert(
                'Failed to update status'
            )
        }
    }

    return (

        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-7">

                <h1 className="text-2xl font-bold text-slate-800">

                    Welcome {user?.name}

                </h1>

                <p className="text-slate-500 text-sm mt-1">

                    {doctorProfile?.specialization}

                </p>

            </div>

            {/* ALERT */}
            {!error && urgentPatient && (

                <div className="mb-6">

                    <AlertBanner
                        type="red"
                        icon="🚨"
                        title={`Urgent Case: ${urgentPatient.patientName}`}
                        desc={urgentPatient.riskNote}
                    />

                </div>

            )}

            {/* METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                <MetricCard
                    title="Today's Patients"
                    value={appointments.length.toString()}
                    icon="🧑‍⚕️"
                    accent="blue"
                />

                <MetricCard
                    title="Urgent Cases"
                    value={criticalCases.length.toString()}
                    icon="🚨"
                    accent="red"
                />

                <MetricCard
                    title="Pending Reports"
                    value={pendingReports.length.toString()}
                    icon="📋"
                    accent="yellow"
                />

                <MetricCard
                    title="Doctor Status"
                    value={
                        doctorProfile?.availability_status ||
                        'available'
                    }
                    icon="🟢"
                    accent="green"
                />

            </div>

            {/* LOADING */}
            {loading ? (

                <div className="section-card p-5">

                    Loading...

                </div>

            ) : (

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* APPOINTMENTS */}
                    <div className="lg:col-span-2">

                        <div className="section-card">

                            <div className="px-5 py-4 border-b border-slate-100">

                                <SectionHeader
                                    title="Today's Appointments"
                                    action={
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            value={search}
                                            onChange={(e) =>
                                                setSearch(
                                                    e.target.value
                                                )
                                            }
                                            className="text-xs border rounded-lg px-3 py-1.5"
                                        />
                                    }
                                />

                            </div>

                            {filteredAppointments.length === 0 ? (

                                <EmptyState
                                    title="No appointments"
                                    desc="No patients today"
                                />

                            ) : (

                                <div className="divide-y divide-slate-50">

                                    {filteredAppointments.map((p) => (

                                        <div
                                            key={p.id}
                                            className="p-5 flex justify-between items-center"
                                        >

                                            <div>

                                                <h3 className="font-semibold text-slate-800">

                                                    {p.patientName}

                                                </h3>

                                                <p className="text-sm text-slate-500">

                                                    {p.complaint}

                                                </p>

                                                <p className="text-xs text-slate-400 mt-1">

                                                    {p.time}

                                                </p>

                                            </div>

                                            <div className="flex flex-col gap-2 items-end">

                                                <span
                                                    className={`badge ${priorityColor[p.priority]}`}
                                                >

                                                    {p.priority}

                                                </span>

                                                <span className="text-xs font-semibold text-slate-500">

                                                    {p.status}

                                                </span>

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                p.id,
                                                                'confirmed'
                                                            )
                                                        }
                                                        className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-xs"
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(
                                                                p.id,
                                                                'cancelled'
                                                            )
                                                        }
                                                        className="bg-red-100 text-red-700 px-3 py-1 rounded-lg text-xs"
                                                    >
                                                        Reject
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                    {/* REPORTS */}
                    <div>

                        <div className="section-card p-5">

                            <p className="text-xs font-semibold text-slate-400 uppercase mb-4">

                                Pending Reports

                            </p>

                            {pendingReports.length === 0 ? (

                                <p className="text-sm text-slate-500">

                                    No pending reports

                                </p>

                            ) : (

                                <div className="space-y-3">

                                    {pendingReports.map((r) => (

                                        <div
                                            key={r.id}
                                            className="border rounded-xl p-3"
                                        >

                                            <h3 className="font-semibold text-sm">

                                                {r.report_name}

                                            </h3>

                                            <p className="text-xs text-slate-500">

                                                {r.patient_name}

                                            </p>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            )}

        </DashboardLayout>
    )
}