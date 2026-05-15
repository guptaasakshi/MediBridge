// ===============================
// UPDATED PatientDashboard.jsx
// ===============================

import { useEffect, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import {
    MetricCard,
    StatusBadge,
    AlertBanner,
    SectionHeader
} from '../components/common/UIElements'

import { Link, useNavigate } from 'react-router-dom'
import API from '../services/api'

export default function PatientDashboard() {

    const { user } = useAuth()
    const navigate = useNavigate()

    const [appointments, setAppointments] = useState([])
    const [reports, setReports] = useState([])
    // ✅ ADD HERE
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
    // FETCH REAL DATA
    // =========================
    const fetchDashboard = async () => {

        try {

            const [
                appointmentRes,
                reportRes
            ] = await Promise.all([
                API.get('/appointments/my'),
                API.get('/reports/my')
            ])

            setAppointments(
                appointmentRes.data.appointments || []
            )

            setReports(
                reportRes.data.reports || []
            )

        } catch (err) {
            console.log(err)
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

    return (

        <DashboardLayout>

            {/* WELCOME */}
            <div className="mb-6">

                <h1 className="text-2xl font-bold text-slate-800">
                    Good morning, {user?.name?.split(' ')[0]} 👋
                </h1>

                <p className="text-slate-500 text-sm mt-1">
                    Here's your health overview for today.
                </p>

            </div>

            {/* ALERT */}
            <div className="mb-6">

                <AlertBanner
                    type="yellow"
                    icon="⚠️"
                    title="Stay Healthy"
                    desc="Track appointments, reports and AI analysis."
                />

            </div>

            {/* AI CTA */}
            <div className="mb-7">

                <div
                    onClick={() => navigate('/patient/ai-analyzer')}
                    className="group relative overflow-hidden bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 rounded-2xl p-5 cursor-pointer hover:shadow-xl transition-all"
                >

                    <div className="relative flex items-center justify-between">

                        <div className="flex items-center gap-4">

                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
                                🧠
                            </div>

                            <div>

                                <p className="text-white font-bold text-base">
                                    AI Symptom Analyzer
                                </p>

                                <p className="text-teal-100 text-sm mt-0.5">
                                    Describe symptoms → Get AI insights
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* METRICS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

                <MetricCard
                    title="Appointments"
                    value={appointments.length.toString()}
                    icon="📅"
                    accent="blue"
                />

                <MetricCard
                    title="Reports"
                    value={reports.length.toString()}
                    icon="📋"
                    accent="yellow"
                />

                <MetricCard
                    title="Confirmed"
                    value={
                        appointments.filter(
                            a => a.status === 'confirmed'
                        ).length.toString()
                    }
                    icon="✅"
                    accent="green"
                />

                <MetricCard
                    title="Pending"
                    value={
                        appointments.filter(
                            a => a.status === 'scheduled'
                        ).length.toString()
                    }
                    icon="⏳"
                    accent="yellow"
                />

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT */}
                <div className="lg:col-span-2 space-y-6">

                    {/* APPOINTMENTS */}
                    <div className="section-card">

                        <div className="px-5 py-4 border-b border-slate-100">

                            <SectionHeader
                                title="My Appointments"
                                action={
                                    <Link
                                        to="/book-appointment"
                                        className="text-xs text-teal-600 font-semibold hover:underline"
                                    >
                                        Book New +
                                    </Link>
                                }
                            />

                        </div>

                        <div className="divide-y divide-slate-50">

                            {appointments.length === 0 ? (

                                <div className="px-5 py-10 text-center">

                                    <p className="text-3xl mb-2">
                                        📅
                                    </p>

                                    <p className="text-sm font-medium text-slate-500">
                                        No appointments found
                                    </p>

                                </div>

                            ) : (

                                appointments.map((a) => (

                                    <div
                                        key={a.id}
                                        className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition flex-wrap gap-3"
                                    >

                                        <div className="flex items-center gap-3">

                                            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-lg">
                                                🩺
                                            </div>

                                            <div>

                                                <p className="text-sm font-semibold text-slate-800">
                                                    Dr. {a.doctor_name}
                                                </p>

                                                <p className="text-xs text-slate-400">
                                                    {a.specialization} · {formatDate(a.appointment_date)} · {formatTime(a.appointment_time)}
                                                </p>

                                            </div>

                                        </div>

                                        <StatusBadge
                                            status={
                                                a.status?.charAt(0).toUpperCase() +
                                                a.status?.slice(1)
                                            }
                                        />

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                    {/* REPORTS */}
                    <div className="section-card">

                        <div className="px-5 py-4 border-b border-slate-100">

                            <SectionHeader
                                title="Recent Reports"
                                action={
                                    <Link
                                        to="/patient/upload"
                                        className="text-xs text-teal-600 font-semibold hover:underline"
                                    >
                                        Upload +
                                    </Link>
                                }
                            />

                        </div>

                        <div className="divide-y divide-slate-50">

                            {reports.length === 0 ? (

                                <div className="px-5 py-10 text-center">

                                    <p className="text-3xl mb-2">
                                        📄
                                    </p>

                                    <p className="text-sm font-medium text-slate-500">
                                        No reports uploaded
                                    </p>

                                </div>

                            ) : (

                                reports.map((r) => (

                                    <div
                                        key={r.id}
                                        className="px-5 py-3.5 flex items-center justify-between hover:bg-slate-50 transition"
                                    >

                                        <div className="flex items-center gap-3">

                                            <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-lg">
                                                📄
                                            </div>

                                            <div>

                                                <p className="text-sm font-semibold text-slate-800">
                                                    {r.report_name}
                                                </p>

                                                <p className="text-xs text-slate-400">
                                                    {new Date(r.created_at).toLocaleDateString()}
                                                </p>

                                            </div>

                                        </div>

                                        <StatusBadge status={r.status} />

                                    </div>

                                ))

                            )}

                        </div>

                    </div>

                </div>

                {/* RIGHT */}
                <div className="space-y-5">

                    {/* LAST AI TRIAGE */}
                    <div className="section-card p-5">

                        <p className="text-xs font-semibold text-slate-400 uppercase mb-3">
                            🤖 AI Health Summary
                        </p>

                        <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">

                            <p className="text-sm font-semibold text-teal-800">
                                MediBridge AI
                            </p>

                            <p className="text-lg font-bold text-teal-700 mt-1">
                                Smart Health Tracking
                            </p>

                            <p className="text-xs text-teal-500 mt-2">
                                AI-based appointment and report management
                            </p>

                        </div>

                    </div>

                    {/* QUICK ACTIONS */}
                    <div className="section-card p-5">

                        <p className="text-xs font-semibold text-slate-400 uppercase mb-3">
                            ⚡ Quick Actions
                        </p>

                        <div className="space-y-2">

                            {[
                                {
                                    label: 'Book Appointment',
                                    icon: '📅',
                                    to: '/book-appointment'
                                },
                                {
                                    label: 'Upload Report',
                                    icon: '📤',
                                    to: '/patient/upload'
                                },
                                {
                                    label: 'View History',
                                    icon: '🗂️',
                                    to: '/patient/history'
                                },
                            ].map((a, i) => (

                                <Link
                                    key={i}
                                    to={a.to}
                                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition bg-slate-50 hover:bg-teal-50"
                                >

                                    <span className="text-base">
                                        {a.icon}
                                    </span>

                                    {a.label}

                                </Link>

                            ))}

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>
    )
}