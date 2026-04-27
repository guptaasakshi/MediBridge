// src/pages/PatientDashboard.jsx
import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { MetricCard, StatusBadge, AlertBanner, SectionHeader, EmptyState } from '../components/common/UIElements'
import API from '../services/api'

export default function PatientDashboard() {
    const { user } = useAuth()

    const [appointments, setAppointments] = useState([])
    const [reports, setReports] = useState([])
    const [prescriptions, setPrescriptions] = useState([])
    const [triage, setTriage] = useState(null)

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchAll = async () => {
            try {
                setLoading(true)
                setError('')

                // Parallel me sab fetch karo
                const [apptRes, reportRes, presRes, triageRes] = await Promise.all([
                    API.get('/appointments/my'),
                    API.get('/reports/my'),
                    API.get('/prescriptions/my'),
                    API.get('/ai/triage/latest'),
                ])

                setAppointments(apptRes.data?.appointments || [])
                setReports(reportRes.data?.reports || [])
                setPrescriptions(presRes.data?.prescriptions || [])
                setTriage(triageRes.data?.triage || null)
            } catch (err) {
                const msg = err.response?.data?.message || 'Failed to load dashboard data.'
                setError(msg)
            } finally {
                setLoading(false)
            }
        }

        fetchAll()
    }, [])

    const upcomingAppointments = appointments.filter(a => a.status === 'scheduled' || a.status === 'Scheduled')
    const pendingReports = reports.filter(r => r.status?.toLowerCase() === 'pending')

    const upcomingCount = upcomingAppointments.length
    const nextAppt = upcomingAppointments[0]

    return (
        <DashboardLayout>
            {/* Welcome */}
            <div className="mb-7">
                <h1 className="text-2xl font-bold text-slate-800">
                    Good morning, {user?.name?.split(' ')[0] || user?.email} 👋
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                    Here&apos;s your health overview for today.
                </p>
            </div>

            {/* Global error */}
            {error && (
                <div className="mb-4">
                    <AlertBanner
                        type="red"
                        icon="⚠️"
                        title="Something went wrong"
                        desc={error}
                    />
                </div>
            )}

            {/* Alert – simple rule: agar koi upcoming appointment very soon hai to reminder */}
            {!error && upcomingCount > 0 && (
                <div className="mb-6">
                    <AlertBanner
                        type="yellow"
                        icon="⚠️"
                        title="Follow-up Reminder"
                        desc={
                            nextAppt
                                ? `Your appointment with ${nextAppt.doctor_name || 'your doctor'} is on ${nextAppt.appointment_date} at ${nextAppt.appointment_time?.slice(0, 5)}.`
                                : 'You have upcoming appointments scheduled.'
                        }
                    />
                </div>
            )}

            {/* Metric cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <MetricCard
                    title="Upcoming Appointments"
                    value={upcomingCount.toString()}
                    icon="📅"
                    accent="blue"
                    sub={
                        nextAppt
                            ? `Next: ${nextAppt.appointment_date}, ${nextAppt.appointment_time?.slice(0, 5)}`
                            : 'No upcoming appointments'
                    }
                />
                <MetricCard
                    title="Pending Reports"
                    value={pendingReports.length.toString()}
                    icon="📋"
                    accent="yellow"
                    sub={pendingReports[0] ? pendingReports[0].name : 'All reports reviewed'}
                />
                <MetricCard
                    title="Prescriptions"
                    value={prescriptions.length.toString()}
                    icon="💊"
                    accent="green"
                    sub={prescriptions.length ? 'Active medications' : 'No active prescriptions'}
                />
                <MetricCard
                    title="AI Risk Level"
                    value={triage?.risk_level || '—'}
                    icon="🤖"
                    accent={triage?.risk_level === 'High' ? 'red' : 'green'}
                    sub={triage?.summary || 'Based on recent symptoms'}
                />
            </div>

            {loading ? (
                <p className="text-sm text-slate-500">Loading dashboard...</p>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Upcoming Appointments */}
                        <div className="section-card">
                            <div className="px-5 py-4 border-b border-slate-100">
                                <SectionHeader
                                    title="Upcoming Appointments"
                                    action={
                                        <button className="text-xs text-blue-600 font-semibold hover:underline">
                                            Book New +
                                        </button>
                                    }
                                />
                            </div>
                            {upcomingAppointments.length === 0 ? (
                                <EmptyState
                                    title="No upcoming appointments"
                                    message="Book a consultation with a doctor to see it here."
                                    actionLabel="Find doctors"
                                />
                            ) : (
                                <div className="divide-y divide-slate-50">
                                    {upcomingAppointments.map((a, i) => (
                                        <div key={a.id || i} className="px-5 py-3.5 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-lg">
                                                    🩺
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {a.doctor_name || 'Doctor'}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        {(a.specialization || a.department) || 'General'} · {a.appointment_date},{' '}
                                                        {a.appointment_time?.slice(0, 5)}
                                                    </p>
                                                </div>
                                            </div>
                                            <StatusBadge status={a.status} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Recent Reports */}
                        <div className="section-card">
                            <div className="px-5 py-4 border-b border-slate-100">
                                <SectionHeader
                                    title="Recent Reports"
                                    action={
                                        <button className="text-xs text-blue-600 font-semibold hover:underline">
                                            Upload +
                                        </button>
                                    }
                                />
                            </div>
                            {reports.length === 0 ? (
                                <EmptyState
                                    title="No reports yet"
                                    message="Upload your lab or scan reports to keep them handy."
                                    actionLabel="Upload report"
                                />
                            ) : (
                                <div className="divide-y divide-slate-50">
                                    {reports.map((r, i) => (
                                        <div key={r.id || i} className="px-5 py-3.5 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                                                    📄
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-slate-800">
                                                        {r.name || r.report_name}
                                                    </p>
                                                    <p className="text-xs text-slate-400">
                                                        Uploaded: {r.date || r.uploaded_at?.slice(0, 10)}
                                                    </p>
                                                </div>
                                            </div>
                                            <StatusBadge status={r.status} />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="space-y-5">
                        {/* AI Triage */}
                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                🤖 AI Triage Result
                            </p>
                            {triage ? (
                                <>
                                    <div className="bg-blue-50 rounded-xl p-4">
                                        <p className="text-sm font-semibold text-blue-800">
                                            Suggested Department
                                        </p>
                                        <p className="text-xl font-bold text-blue-700 mt-1">
                                            {triage.suggested_department || 'General Medicine'}
                                        </p>
                                        <p className="text-xs text-blue-500 mt-2">
                                            Based on: {triage.based_on || 'recent symptoms'}
                                        </p>
                                        <div className="mt-3 flex items-center gap-2">
                                            <span className="badge badge-blue">Suggestion only</span>
                                        </div>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                                        This is an AI-generated suggestion and does not replace a professional medical diagnosis.
                                    </p>
                                </>
                            ) : (
                                <p className="text-xs text-slate-500">
                                    No AI triage result yet. Submit your symptoms to get a suggestion.
                                </p>
                            )}
                        </div>

                        {/* Prescription Summary */}
                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                💊 Prescriptions
                            </p>
                            {prescriptions.length === 0 ? (
                                <p className="text-xs text-slate-500">
                                    No active prescriptions. Your medications will appear here.
                                </p>
                            ) : (
                                <ul className="space-y-2.5">
                                    {prescriptions.map((p, i) => (
                                        <li key={p.id || i} className="flex items-center gap-3">
                                            <span className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center text-sm">
                                                💊
                                            </span>
                                            <div>
                                                <p className="text-sm font-medium text-slate-800">
                                                    {p.medicine_name || p.med}
                                                </p>
                                                <p className="text-xs text-slate-400">
                                                    {p.frequency || p.freq}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Quick Actions – future me navigation attach kar sakti ho */}
                        <div className="section-card p-5">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                ⚡ Quick Actions
                            </p>
                            <div className="space-y-2">
                                {[
                                    { label: 'Book Appointment', icon: '📅' },
                                    { label: 'Upload Report', icon: '📤' },
                                    { label: 'View Reminders', icon: '🔔' },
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