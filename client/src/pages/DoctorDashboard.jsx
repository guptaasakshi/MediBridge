import { useEffect, useMemo, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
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
}

export default function DoctorDashboard() {
    const { user } = useAuth()

    const [appointments, setAppointments] = useState([])
    const [pendingReports, setPendingReports] = useState([])
    const [doctorProfile, setDoctorProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')

    useEffect(() => {
        try {
            setLoading(true)
            setError('')

            setAppointments([
                {
                    id: 1,
                    patient_name: 'Rahul Sharma',
                    patient_age: 45,
                    symptoms: 'Chest pain and shortness of breath',
                    priority: 'Critical',
                    appointment_time: '10:00 AM',
                    status: 'Waiting',
                    risk_note: 'Possible cardiac emergency. Immediate attention advised.',
                },
                {
                    id: 2,
                    patient_name: 'Priya Verma',
                    patient_age: 32,
                    symptoms: 'Follow-up for hypertension',
                    priority: 'Medium',
                    appointment_time: '11:30 AM',
                    status: 'Scheduled',
                    risk_note: '',
                },
                {
                    id: 3,
                    patient_name: 'Amit Singh',
                    patient_age: 51,
                    symptoms: 'High fever and weakness',
                    priority: 'High',
                    appointment_time: '1:15 PM',
                    status: 'Urgent',
                    risk_note: 'Monitor vitals and review blood work.',
                },
            ])

            setPendingReports([
                {
                    id: 1,
                    report_name: 'ECG Report',
                    patient_name: 'Rahul Sharma',
                    due: 'Today',
                },
                {
                    id: 2,
                    report_name: 'Blood Test',
                    patient_name: 'Amit Singh',
                    due: 'Tomorrow',
                },
            ])

            setDoctorProfile({
                specialization: 'Cardiologist',
                qualification: 'MBBS, MD',
                experience_years: 8,
                consultation_fee: 500,
                availability_status: 'available',
            })
        } catch (err) {
            setError('Failed to load doctor dashboard.')
        } finally {
            setLoading(false)
        }
    }, [])

    const normalizedAppointments = useMemo(() => {
        return appointments.map((item) => ({
            id: item.id,
            patientName: item.patient_name || item.name || 'Unknown Patient',
            age: item.patient_age || item.age || '—',
            complaint:
                item.symptoms ||
                item.complaint ||
                item.reason ||
                'No complaint provided',
            priority: item.priority || 'Low',
            time: item.appointment_time || item.time || '—',
            status: item.status || 'Scheduled',
            riskNote: item.risk_note || item.ai_note || '',
        }))
    }, [appointments])

    const filteredAppointments = useMemo(() => {
        const q = search.toLowerCase().trim()
        if (!q) return normalizedAppointments

        return normalizedAppointments.filter((p) =>
            [p.patientName, p.complaint, p.priority, p.status]
                .join(' ')
                .toLowerCase()
                .includes(q)
        )
    }, [normalizedAppointments, search])

    const criticalCases = useMemo(() => {
        return normalizedAppointments.filter(
            (p) => p.priority === 'Critical' || p.priority === 'High'
        )
    }, [normalizedAppointments])

    const waitingPatients = useMemo(() => {
        return normalizedAppointments.filter(
            (p) => p.status === 'Waiting' || p.status === 'Urgent'
        )
    }, [normalizedAppointments])

    const followUps = useMemo(() => {
        return normalizedAppointments.filter((p) =>
            (p.complaint || '').toLowerCase().includes('follow')
        )
    }, [normalizedAppointments])

    const urgentPatient = criticalCases[0]

    return (
        <DashboardLayout>
            <div className="mb-7">
                <h1 className="text-2xl font-bold text-slate-800">
                    Good morning, {user?.name || 'Doctor'} 👨‍⚕️
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                    {doctorProfile?.specialization
                        ? `${doctorProfile.specialization} dashboard overview for today.`
                        : 'Here is your clinic overview for today.'}
                </p>
            </div>

            {error && (
                <div className="mb-6">
                    <AlertBanner
                        type="red"
                        icon="⚠️"
                        title="Unable to load dashboard"
                        desc={error}
                    />
                </div>
            )}

            {!error && urgentPatient && (
                <div className="mb-6">
                    <AlertBanner
                        type="red"
                        icon="🚨"
                        title={`Urgent: ${urgentPatient.patientName} — ${urgentPatient.complaint}`}
                        desc={
                            urgentPatient.riskNote
                                ? `${urgentPatient.riskNote} Immediate attention recommended.`
                                : 'High-priority case detected. Please review this patient first.'
                        }
                    />
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <MetricCard
                    title="Today's Patients"
                    value={normalizedAppointments.length.toString()}
                    icon="🧑‍⚕️"
                    accent="blue"
                    sub={`${criticalCases.length} urgent, ${followUps.length} follow-ups`}
                />
                <MetricCard
                    title="Urgent Cases"
                    value={criticalCases.length.toString()}
                    icon="🚨"
                    accent="red"
                    sub={
                        criticalCases.length
                            ? 'Requires immediate attention'
                            : 'No urgent patients right now'
                    }
                />
                <MetricCard
                    title="Pending Reports"
                    value={pendingReports.length.toString()}
                    icon="📋"
                    accent="yellow"
                    sub={
                        pendingReports.length
                            ? 'Due today or upcoming'
                            : 'No pending reports'
                    }
                />
                <MetricCard
                    title="Patients Waiting"
                    value={waitingPatients.length.toString()}
                    icon="⏳"
                    accent="purple"
                    sub="Live queue status"
                />
            </div>

            {loading ? (
                <div className="section-card p-5">
                    <p className="text-sm text-slate-500">Loading dashboard...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="section-card">
                            <div className="px-5 py-4 border-b border-slate-100">
                                <SectionHeader
                                    title="Today's Patient Queue"
                                    action={
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                placeholder="Search patient..."
                                                className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-blue-400 bg-slate-50"
                                            />
                                        </div>
                                    }
                                />
                            </div>

                            {filteredAppointments.length === 0 ? (
                                <EmptyState
                                    title="No patients in queue"
                                    message="Today's appointments will appear here once they are scheduled."
                                    actionLabel="Refresh"
                                />
                            ) : (
                                <div className="divide-y divide-slate-50">
                                    {filteredAppointments.map((p, i) => (
                                        <div
                                            key={p.id || i}
                                            className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white flex-shrink-0 ${p.priority === 'Critical'
                                                            ? 'bg-red-500'
                                                            : p.priority === 'High'
                                                                ? 'bg-orange-400'
                                                                : p.priority === 'Medium'
                                                                    ? 'bg-yellow-400'
                                                                    : 'bg-blue-400'
                                                        }`}
                                                >
                                                    {p.patientName?.[0] || 'P'}
                                                </div>

                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {p.patientName}
                                                        <span className="text-slate-400 font-normal ml-1 text-xs">
                                                            · {p.age}y
                                                        </span>
                                                    </p>
                                                    <p className="text-xs text-slate-400">{p.complaint}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 text-right">
                                                <div>
                                                    <p className="text-xs text-slate-400">{p.time}</p>
                                                    <span className={`badge ${priorityColor[p.priority] || 'badge-blue'}`}>
                                                        {p.priority}
                                                    </span>
                                                </div>

                                                <button className="ml-2 text-xs bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1.5 rounded-lg font-medium transition">
                                                    View
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                🤖 AI Priority Cases
                            </p>

                            {criticalCases.length === 0 ? (
                                <p className="text-xs text-slate-500">
                                    No AI-flagged priority cases for now.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {criticalCases.slice(0, 3).map((c, i) => (
                                        <div
                                            key={c.id || i}
                                            className={`rounded-xl p-3 ${c.priority === 'Critical'
                                                    ? 'bg-red-50 border border-red-200'
                                                    : 'bg-yellow-50 border border-yellow-200'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <p className="text-sm font-semibold text-slate-800">
                                                    {c.patientName}
                                                </p>
                                                <span
                                                    className={`badge ${c.priority === 'Critical' ? 'badge-red' : 'badge-yellow'
                                                        }`}
                                                >
                                                    {c.priority}
                                                </span>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {c.riskNote || c.complaint}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1 italic">
                                                AI suggestion only — verify clinically
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                📋 Pending Reports
                            </p>

                            {pendingReports.length === 0 ? (
                                <p className="text-xs text-slate-500">
                                    No pending reports. Reviewed items will appear in patient history.
                                </p>
                            ) : (
                                <ul className="space-y-2.5">
                                    {pendingReports.map((r, i) => (
                                        <li
                                            key={r.id || i}
                                            className="flex items-center justify-between"
                                        >
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">
                                                    {r.report_name || r.report || 'Medical Report'}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {r.patient_name || r.patient || 'Unknown Patient'}
                                                </p>
                                            </div>
                                            <span
                                                className={`badge ${(r.due || '').toLowerCase() === 'today'
                                                        ? 'badge-red'
                                                        : 'badge-yellow'
                                                    }`}
                                            >
                                                {r.due || 'Pending'}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                ⚡ Quick Actions
                            </p>
                            <div className="space-y-2">
                                {[
                                    { label: 'Add Clinical Note', icon: '✏️' },
                                    { label: 'Write Prescription', icon: '💊' },
                                    { label: 'Schedule Follow-up', icon: '📅' },
                                ].map((a, i) => (
                                    <button
                                        key={i}
                                        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-700 text-sm font-medium transition border border-transparent hover:border-blue-200"
                                    >
                                        <span>{a.icon}</span>
                                        {a.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>
    )
}