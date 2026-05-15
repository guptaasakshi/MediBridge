import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const menus = {
    patient: [
        { label: 'Dashboard', icon: '🏠', to: '/patient/dashboard' },

        { label: 'AI Analyzer', icon: '🧠', to: '/patient/ai-analyzer' },

        { label: 'My Appointments', icon: '📅', to: '/my-appointments' },

        { label: 'Book Appointment', icon: '🩺', to: '/book-appointment' },

        { label: 'Upload Report', icon: '📤', to: '/patient/upload' },

        { label: 'Medical History', icon: '🗂️', to: '/patient/history' },

        { label: 'Notifications', icon: '🔔', to: '/notifications' },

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

const bottomLinks = {
    patient: [
        { label: 'Settings', icon: '⚙️', to: '/settings' },
        { label: 'Help & Support', icon: '❓', to: '/help' },
    ],
    doctor: [
        { label: 'Settings', icon: '⚙️', to: '/doctor/settings' },
        { label: 'Help & Support', icon: '❓', to: '/doctor/help' },
    ],
    admin: [
        { label: 'Settings', icon: '⚙️', to: '/admin/settings' },
        { label: 'Help & Support', icon: '❓', to: '/admin/help' },
    ],
}

const roleGradients = {
    patient: 'from-teal-500 to-emerald-600',
    doctor: 'from-blue-500 to-indigo-600',
    admin: 'from-purple-500 to-violet-600',
}

const roleAccentBg = {
    patient: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
    doctor: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
    admin: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
}

const roleActiveBg = {
    patient: 'bg-teal-500/15 text-teal-300',
    doctor: 'bg-blue-500/15 text-blue-300',
    admin: 'bg-purple-500/15 text-purple-300',
}

export default function Sidebar({ open, onClose }) {
    const { user, logout } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const items = menus[user?.role] || []
    const bottomItems = bottomLinks[user?.role] || []
    const gradient = roleGradients[user?.role] || roleGradients.patient
    const accentBg = roleAccentBg[user?.role] || roleAccentBg.patient
    const activeBg = roleActiveBg[user?.role] || roleActiveBg.patient

    const initials = user?.name
        ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U'

    const handleLogout = () => { logout(); navigate('/') }

    return (
        <>
            {/* Mobile backdrop */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed top-14 left-0
          h-[calc(100vh-56px)]
          w-[240px]
          z-40
          flex flex-col
          bg-slate-900/95 backdrop-blur-2xl
          border-r border-white/5
          transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0 shadow-2xl shadow-black/30' : '-translate-x-full'}
        `}
            >
                {/* Top shimmer line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                {/* ── User mini profile ── */}
                {/*  */}

                {/* ── Main nav ── */}
                <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5 scrollbar-thin scrollbar-thumb-slate-700">
                    <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest px-3 mb-3">
                        Main Menu
                    </p>
                    {items.map((item) => {
                        const isActive = location.pathname === item.to
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                  transition-all duration-150 group relative overflow-hidden
                  ${isActive
                                        ? `bg-gradient-to-r ${gradient} text-white shadow-lg shadow-black/20`
                                        : 'text-slate-400 hover:text-white hover:bg-white/6'}
                `}
                            >
                                {/* Active left bar */}
                                {isActive && (
                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-white/60 rounded-r-full" />
                                )}
                                <span className="text-base w-5 flex-shrink-0 text-center">{item.icon}</span>
                                <span className="truncate">{item.label}</span>
                                {isActive && (
                                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                {/* ── Bottom links ── */}
                <div className="px-3 pb-2 border-t border-white/6 pt-3 space-y-0.5 flex-shrink-0">
                    <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">
                        Account
                    </p>
                    {bottomItems.map(item => {
                        const isActive = location.pathname === item.to
                        return (
                            <Link
                                key={item.to}
                                to={item.to}
                                onClick={onClose}
                                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
                  ${isActive
                                        ? `bg-gradient-to-r ${gradient} text-white`
                                        : 'text-slate-400 hover:text-white hover:bg-white/6'}
                `}
                            >
                                <span className="text-base w-5 flex-shrink-0 text-center">{item.icon}</span>
                                <span>{item.label}</span>
                            </Link>
                        )
                    })}

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all w-full mt-1"
                    >
                        <span className="text-base w-5 flex-shrink-0 text-center">🚪</span>
                        <span>Logout</span>
                    </button>
                </div>

                {/* ── Watermark ── */}
                <div className="px-4 py-2.5 flex-shrink-0">
                    <p className="text-slate-700 text-[10px] text-center">MediBridge AI v2.0 · Made in 🇮🇳</p>
                </div>

                {/* Bottom shimmer */}
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </aside>
        </>
    )
}