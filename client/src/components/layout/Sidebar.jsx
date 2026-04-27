import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const menus = {
    patient: [
        { label: 'Dashboard', icon: '🏠', to: '/patient/dashboard' },
        { label: 'My Appointments', icon: '📅', to: '/patient/appointments' },
        { label: 'Upload Report', icon: '📤', to: '/patient/upload' },
        { label: 'Medical History', icon: '🗂️', to: '/patient/history' },
        { label: 'Notifications', icon: '🔔', to: '/patient/notifications' },
        { label: 'Profile', icon: '👤', to: '/patient/profile' },
    ],
    doctor: [
        { label: 'Dashboard', icon: '🏠', to: '/doctor/dashboard' },
        { label: 'Patient Queue', icon: '🧑‍⚕️', to: '/doctor/queue' },
        { label: 'Consultations', icon: '💬', to: '/doctor/consultations' },
        { label: 'Reports', icon: '📋', to: '/doctor/reports' },
        { label: 'Follow-ups', icon: '🔁', to: '/doctor/followups' },
        { label: 'Profile', icon: '👤', to: '/doctor/profile' },
    ],
    admin: [
        { label: 'Dashboard', icon: '🏠', to: '/admin/dashboard' },
        { label: 'Appointments', icon: '📅', to: '/admin/appointments' },
        { label: 'Doctors', icon: '🩺', to: '/admin/doctors' },
        { label: 'Analytics', icon: '📊', to: '/admin/analytics' },
        { label: 'Reports', icon: '📋', to: '/admin/reports' },
        { label: 'Users', icon: '👥', to: '/admin/users' },
        { label: 'Profile', icon: '👤', to: '/admin/profile' },
    ],
}

export default function Sidebar({ open = true, onClose }) {
    const { user, logout } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const items = menus[user?.role] || []

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U'

    return (
        <>
            {/* Overlay for mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/30 z-30 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed top-0 left-0 h-full z-40 flex flex-col bg-slate-900 transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:static md:z-auto`}
                style={{ width: '240px', minHeight: '100vh' }}
            >
                {/* Top branding */}
                <div className="flex items-center gap-2.5 px-5 h-14 border-b border-slate-700/60">
                    <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs font-bold">M</span>
                    </div>
                    <span className="brand text-sm font-bold text-white">
                        Medi<span className="text-blue-400">Bridge</span>
                    </span>
                </div>

                {/* User mini profile */}
                <div className="px-4 py-4 border-b border-slate-700/40">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-500 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                            {initials}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-white text-sm font-medium truncate">{user?.name}</p>
                            <p className="text-slate-400 text-xs capitalize">{user?.role}</p>
                        </div>
                    </div>
                </div>

                {/* Nav items */}
                <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider px-3 mb-2">
                        Main Menu
                    </p>
                    {items.map((item) => {
                        const isActive = location.pathname === item.to
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={`sidebar-link ${isActive ? 'active' : ''}`}
                            >
                                <span>{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}
                </nav>

                {/* Logout */}
                <div className="px-3 py-4 border-t border-slate-700/40">
                    <button
                        onClick={handleLogout}
                        className="sidebar-link w-full text-red-400 hover:bg-red-900/20 hover:text-red-300"
                    >
                        <span>🚪</span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>
        </>
    )
}