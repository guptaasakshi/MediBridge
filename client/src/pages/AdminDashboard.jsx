import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { MetricCard, StatusBadge, AlertBanner, SectionHeader } from '../components/common/UIElements'

const appointments = [
    { id: 'APT001', patient: 'Rahul Verma', doctor: 'Dr. Mehta', dept: 'General', date: '26 Apr', time: '9:00 AM', status: 'Scheduled' },
    { id: 'APT002', patient: 'Anita Singh', doctor: 'Dr. Patel', dept: 'Cardiology', date: '26 Apr', time: '9:30 AM', status: 'Critical' },
    { id: 'APT003', patient: 'Mohit Kumar', doctor: 'Dr. Nair', dept: 'Ortho', date: '26 Apr', time: '10:00 AM', status: 'Completed' },
    { id: 'APT004', patient: 'Sunita Rao', doctor: 'Dr. Mehta', dept: 'General', date: '26 Apr', time: '10:30 AM', status: 'Pending' },
    { id: 'APT005', patient: 'Dev Sharma', doctor: 'Dr. Gupta', dept: 'Endocrinology', date: '26 Apr', time: '11:00 AM', status: 'Scheduled' },
]

const doctors = [
    { name: 'Dr. Arjun Mehta', dept: 'General Medicine', patients: 12, status: 'Active' },
    { name: 'Dr. Priya Patel', dept: 'Cardiology', patients: 8, status: 'Active' },
    { name: 'Dr. Sunita Nair', dept: 'Dermatology', patients: 6, status: 'Active' },
    { name: 'Dr. Rajesh Gupta', dept: 'Endocrinology', patients: 9, status: 'Active' },
    { name: 'Dr. Meera Das', dept: 'Neurology', patients: 0, status: 'Inactive' },
]

// Simple inline bar chart using CSS widths
const deptLoad = [
    { dept: 'General Medicine', count: 42, pct: 85 },
    { dept: 'Cardiology', count: 28, pct: 56 },
    { dept: 'Orthopaedics', count: 19, pct: 38 },
    { dept: 'Dermatology', count: 15, pct: 30 },
    { dept: 'Endocrinology', count: 12, pct: 24 },
]

export default function AdminDashboard() {
    const { user } = useAuth()

    return (
        <DashboardLayout>
            {/* Header */}
            <div className="mb-7">
                <h1 className="text-2xl font-bold text-slate-800">
                    Clinic Overview 🛡️
                </h1>
                <p className="text-slate-500 text-sm mt-1">
                    Welcome, {user?.name} · Today is Thursday, 24 April 2025
                </p>
            </div>

            {/* Alert */}
            <div className="mb-6">
                <AlertBanner
                    type="yellow"
                    icon="📊"
                    title="No-show Risk Alert"
                    desc="15 patients have a high predicted no-show risk today. Consider sending reminders."
                />
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <MetricCard title="Total Appointments" value="148" icon="📅" accent="blue" sub="Today" trend={{ up: true, label: '12% vs yesterday' }} />
                <MetricCard title="Doctors on Duty" value="9" icon="🩺" accent="green" sub="Out of 12 registered" />
                <MetricCard title="No-show Risk" value="15" icon="⚠️" accent="yellow" sub="High-risk patients today" />
                <MetricCard title="Pending Approvals" value="6" icon="📝" accent="red" sub="Doctor registrations, leaves" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Appointments Table */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="section-card">
                        <div className="px-5 py-4 border-b border-slate-100">
                            <SectionHeader
                                title="Today's Appointments"
                                action={
                                    <div className="flex items-center gap-2">
                                        <input
                                            placeholder="Search..."
                                            className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:ring-1 focus:ring-blue-400 bg-slate-50"
                                        />
                                        <select className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 outline-none bg-slate-50 focus:ring-1 focus:ring-blue-400">
                                            <option>All Dept</option>
                                            <option>General</option>
                                            <option>Cardiology</option>
                                        </select>
                                    </div>
                                }
                            />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
                                        <th className="px-5 py-3 text-left font-semibold">ID</th>
                                        <th className="px-5 py-3 text-left font-semibold">Patient</th>
                                        <th className="px-5 py-3 text-left font-semibold hidden md:table-cell">Doctor</th>
                                        <th className="px-5 py-3 text-left font-semibold hidden lg:table-cell">Time</th>
                                        <th className="px-5 py-3 text-left font-semibold">Status</th>
                                        <th className="px-5 py-3" />
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {appointments.map((a, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition">
                                            <td className="px-5 py-3 text-slate-400 text-xs">{a.id}</td>
                                            <td className="px-5 py-3">
                                                <p className="font-medium text-slate-800">{a.patient}</p>
                                                <p className="text-xs text-slate-400">{a.dept}</p>
                                            </td>
                                            <td className="px-5 py-3 text-slate-600 hidden md:table-cell">{a.doctor}</td>
                                            <td className="px-5 py-3 text-slate-400 text-xs hidden lg:table-cell">{a.time}</td>
                                            <td className="px-5 py-3"><StatusBadge status={a.status} /></td>
                                            <td className="px-5 py-3">
                                                <button className="text-xs text-blue-600 hover:underline font-medium">Edit</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Doctors Table */}
                    <div className="section-card">
                        <div className="px-5 py-4 border-b border-slate-100">
                            <SectionHeader
                                title="Doctors on Duty"
                                action={
                                    <button className="text-xs text-blue-600 font-semibold hover:underline">Manage +</button>
                                }
                            />
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wide">
                                        <th className="px-5 py-3 text-left font-semibold">Doctor</th>
                                        <th className="px-5 py-3 text-left font-semibold hidden md:table-cell">Department</th>
                                        <th className="px-5 py-3 text-left font-semibold">Patients</th>
                                        <th className="px-5 py-3 text-left font-semibold">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {doctors.map((d, i) => (
                                        <tr key={i} className="hover:bg-slate-50 transition">
                                            <td className="px-5 py-3">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-xs font-bold flex items-center justify-center">
                                                        {d.name.split(' ').slice(-1)[0][0]}
                                                    </div>
                                                    <span className="font-medium text-slate-800 text-sm">{d.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3 text-slate-500 text-sm hidden md:table-cell">{d.dept}</td>
                                            <td className="px-5 py-3 text-slate-700 font-semibold">{d.patients}</td>
                                            <td className="px-5 py-3"><StatusBadge status={d.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right column */}
                <div className="space-y-5">
                    {/* Department Load */}
                    <div className="section-card p-5">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">📊 Department Load</p>
                        <div className="space-y-3">
                            {deptLoad.map((d, i) => (
                                <div key={i}>
                                    <div className="flex justify-between mb-1">
                                        <span className="text-xs font-medium text-slate-700">{d.dept}</span>
                                        <span className="text-xs text-slate-400">{d.count}</span>
                                    </div>
                                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500 rounded-full transition-all duration-700"
                                            style={{ width: `${d.pct}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Peak Hours */}
                    <div className="section-card p-5">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">🕐 Peak Hours Today</p>
                        <div className="space-y-2">
                            {[
                                { hour: '9–10 AM', load: 22, pct: 90 },
                                { hour: '10–11 AM', load: 18, pct: 72 },
                                { hour: '11–12 PM', load: 14, pct: 56 },
                                { hour: '2–3 PM', load: 16, pct: 64 },
                                { hour: '3–4 PM', load: 10, pct: 40 },
                            ].map((h, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span className="text-xs text-slate-500 w-20 flex-shrink-0">{h.hour}</span>
                                    <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full ${h.pct > 80 ? 'bg-red-400' : h.pct > 60 ? 'bg-yellow-400' : 'bg-emerald-400'}`}
                                            style={{ width: `${h.pct}%` }}
                                        />
                                    </div>
                                    <span className="text-xs text-slate-400 w-5">{h.load}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pending Approvals */}
                    <div className="section-card p-5">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">📝 Pending Approvals</p>
                        <ul className="space-y-2.5">
                            {[
                                { name: 'Dr. Neha Joshi', type: 'New Registration' },
                                { name: 'Dr. Arun Kapoor', type: 'Leave Request' },
                                { name: 'Dr. Sonia Das', type: 'Shift Change' },
                            ].map((a, i) => (
                                <li key={i} className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-800">{a.name}</p>
                                        <p className="text-xs text-slate-400">{a.type}</p>
                                    </div>
                                    <div className="flex gap-1.5">
                                        <button className="text-xs bg-emerald-50 text-emerald-600 hover:bg-emerald-100 px-2.5 py-1 rounded-lg font-medium transition">✓</button>
                                        <button className="text-xs bg-red-50 text-red-500 hover:bg-red-100 px-2.5 py-1 rounded-lg font-medium transition">✕</button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}