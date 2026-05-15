import { useEffect, useMemo, useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'

import {
    MetricCard,
    StatusBadge,
    AlertBanner,
    SectionHeader,
} from '../components/common/UIElements'

export default function AdminDashboard() {

    const { user } = useAuth()

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const [stats, setStats] = useState({
        totalAppointments: 0,
        doctorsOnDuty: 0,
        highRiskPatients: 0,
        pendingReports: 0,
    })

    const [appointments, setAppointments] = useState([])
    const [doctors, setDoctors] = useState([])
    const [departmentLoad, setDepartmentLoad] = useState([])
    const [pendingApprovals, setPendingApprovals] = useState([])

    const [search, setSearch] = useState('')
    const [departmentFilter, setDepartmentFilter] = useState('All')

    // =========================================
    // FETCH DASHBOARD DATA
    // =========================================
    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                setLoading(true)
                setError('')

                const res = await API.get('/admin/dashboard')

                setStats(res.data.stats || {})

                setAppointments(
                    res.data.appointments || []
                )

                setDoctors(
                    res.data.doctors || []
                )

                setDepartmentLoad(
                    res.data.departmentLoad || []
                )

                setPendingApprovals(
                    res.data.pendingApprovals || []
                )

            } catch (err) {

                console.log(err)

                setError(
                    err.response?.data?.message ||
                    'Failed to load admin dashboard'
                )

            } finally {
                setLoading(false)
            }
        }

        fetchDashboard()

    }, [])

    // =========================================
    // FILTERED APPOINTMENTS
    // =========================================
    const filteredAppointments = useMemo(() => {

        let filtered = [...appointments]

        // SEARCH
        if (search.trim()) {

            filtered = filtered.filter((a) =>
                [
                    a.patient_name,
                    a.doctor_name,
                    a.specialization,
                    a.status,
                ]
                    .join(' ')
                    .toLowerCase()
                    .includes(search.toLowerCase())
            )
        }

        // DEPARTMENT FILTER
        if (departmentFilter !== 'All') {

            filtered = filtered.filter(
                (a) =>
                    a.specialization === departmentFilter
            )
        }

        return filtered

    }, [appointments, search, departmentFilter])

    // =========================================
    // UNIQUE DEPARTMENTS
    // =========================================
    const departments = useMemo(() => {

        const depts = appointments.map(
            (a) => a.specialization
        )

        return ['All', ...new Set(depts)]

    }, [appointments])

    return (

        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-7">

                <h1 className="text-2xl font-bold text-slate-800">
                    Clinic Overview 🛡️
                </h1>

                <p className="text-slate-500 text-sm mt-1">
                    Welcome, {user?.name || 'Admin'}
                </p>

            </div>

            {/* ERROR */}
            {error && (
                <div className="mb-6">

                    <AlertBanner
                        type="red"
                        icon="⚠️"
                        title="Dashboard Error"
                        desc={error}
                    />

                </div>
            )}

            {/* ALERT */}
            {!error && stats.highRiskPatients > 0 && (
                <div className="mb-6">

                    <AlertBanner
                        type="yellow"
                        icon="📊"
                        title="High Risk Patients Alert"
                        desc={`${stats.highRiskPatients} high-risk patients detected today.`}
                    />

                </div>
            )}

            {/* KPI CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                <MetricCard
                    title="Total Appointments"
                    value={stats.totalAppointments || 0}
                    icon="📅"
                    accent="blue"
                    sub="Today's appointments"
                />

                <MetricCard
                    title="Doctors on Duty"
                    value={stats.doctorsOnDuty || 0}
                    icon="🩺"
                    accent="green"
                    sub="Available doctors"
                />

                <MetricCard
                    title="High Risk Cases"
                    value={stats.highRiskPatients || 0}
                    icon="⚠️"
                    accent="yellow"
                    sub="Urgent patients today"
                />

                <MetricCard
                    title="Pending Reports"
                    value={stats.pendingReports || 0}
                    icon="📝"
                    accent="red"
                    sub="Pending review"
                />

            </div>

            {loading ? (

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                    <p className="text-slate-500 text-sm">
                        Loading dashboard...
                    </p>
                </div>

            ) : (

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* LEFT SIDE */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* APPOINTMENTS */}
                        <div className="section-card">

                            <div className="px-5 py-4 border-b border-slate-100">

                                <SectionHeader
                                    title="Today's Appointments"
                                    action={
                                        <div className="flex items-center gap-2">

                                            <input
                                                value={search}
                                                onChange={(e) =>
                                                    setSearch(e.target.value)
                                                }
                                                placeholder="Search..."
                                                className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-blue-400 bg-slate-50"
                                            />

                                            <select
                                                value={departmentFilter}
                                                onChange={(e) =>
                                                    setDepartmentFilter(e.target.value)
                                                }
                                                className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 outline-none bg-slate-50 focus:ring-1 focus:ring-blue-400"
                                            >

                                                {departments.map((dept, i) => (
                                                    <option key={i}>
                                                        {dept}
                                                    </option>
                                                ))}

                                            </select>

                                        </div>
                                    }
                                />

                            </div>

                            <div className="overflow-x-auto">

                                <table className="w-full text-sm">

                                    <thead>

                                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">

                                            <th className="px-5 py-3 text-left">
                                                Patient
                                            </th>

                                            <th className="px-5 py-3 text-left hidden md:table-cell">
                                                Doctor
                                            </th>

                                            <th className="px-5 py-3 text-left hidden lg:table-cell">
                                                Time
                                            </th>

                                            <th className="px-5 py-3 text-left">
                                                Status
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-slate-50">

                                        {filteredAppointments.map((a, i) => (

                                            <tr
                                                key={i}
                                                className="hover:bg-slate-50 transition"
                                            >

                                                <td className="px-5 py-3">

                                                    <p className="font-medium text-slate-800">
                                                        {a.patient_name}
                                                    </p>

                                                    <p className="text-xs text-slate-400">
                                                        {a.specialization}
                                                    </p>

                                                </td>

                                                <td className="px-5 py-3 text-slate-600 hidden md:table-cell">
                                                    Dr. {a.doctor_name}
                                                </td>

                                                <td className="px-5 py-3 text-slate-400 text-xs hidden lg:table-cell">
                                                    {a.appointment_time}
                                                </td>

                                                <td className="px-5 py-3">
                                                    <StatusBadge
                                                        status={a.status}
                                                    />
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                        {/* DOCTORS */}
                        <div className="section-card">

                            <div className="px-5 py-4 border-b border-slate-100">

                                <SectionHeader
                                    title="Doctors On Duty"
                                />

                            </div>

                            <div className="overflow-x-auto">

                                <table className="w-full text-sm">

                                    <thead>

                                        <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">

                                            <th className="px-5 py-3 text-left">
                                                Doctor
                                            </th>

                                            <th className="px-5 py-3 text-left">
                                                Department
                                            </th>

                                            <th className="px-5 py-3 text-left">
                                                Experience
                                            </th>

                                            <th className="px-5 py-3 text-left">
                                                Status
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-slate-50">

                                        {doctors.map((d, i) => (

                                            <tr
                                                key={i}
                                                className="hover:bg-slate-50 transition"
                                            >

                                                <td className="px-5 py-3 font-medium text-slate-800">
                                                    Dr. {d.full_name}
                                                </td>

                                                <td className="px-5 py-3 text-slate-500">
                                                    {d.specialization}
                                                </td>

                                                <td className="px-5 py-3">
                                                    {d.experience_years || 0} yrs
                                                </td>

                                                <td className="px-5 py-3">
                                                    <StatusBadge
                                                        status={
                                                            d.availability_status
                                                        }
                                                    />
                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-5">

                        {/* DEPARTMENT LOAD */}
                        <div className="section-card p-5">

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">
                                📊 Department Load
                            </p>

                            <div className="space-y-3">

                                {departmentLoad.map((d, i) => {

                                    const pct =
                                        stats.totalAppointments > 0
                                            ? (d.count / stats.totalAppointments) * 100
                                            : 0

                                    return (

                                        <div key={i}>

                                            <div className="flex justify-between mb-1">

                                                <span className="text-xs font-medium text-slate-700">
                                                    {d.dept}
                                                </span>

                                                <span className="text-xs text-slate-400">
                                                    {d.count}
                                                </span>

                                            </div>

                                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">

                                                <div
                                                    className="h-full bg-blue-500 rounded-full transition-all duration-700"
                                                    style={{
                                                        width: `${pct}%`
                                                    }}
                                                />

                                            </div>

                                        </div>
                                    )
                                })}

                            </div>

                        </div>

                        {/* PENDING APPROVALS */}
                        <div className="section-card p-5">

                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">
                                📝 Pending Approvals
                            </p>

                            <ul className="space-y-2.5">

                                {pendingApprovals.map((a, i) => (

                                    <li
                                        key={i}
                                        className="flex items-center justify-between"
                                    >

                                        <div>

                                            <p className="text-sm font-medium text-slate-800">
                                                {a.full_name}
                                            </p>

                                            <p className="text-xs text-slate-400">
                                                {a.role}
                                            </p>

                                        </div>

                                        <div className="flex gap-1.5">

                                            <button className="text-xs bg-emerald-50 text-emerald-600 hover:bg-emerald-100 px-2.5 py-1 rounded-lg font-medium transition">
                                                ✓
                                            </button>

                                            <button className="text-xs bg-red-50 text-red-500 hover:bg-red-100 px-2.5 py-1 rounded-lg font-medium transition">
                                                ✕
                                            </button>

                                        </div>

                                    </li>

                                ))}

                            </ul>

                        </div>

                    </div>

                </div>

            )}

        </DashboardLayout>
    )
}