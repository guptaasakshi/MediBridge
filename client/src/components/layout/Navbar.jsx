import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const roleColors = {
    patient: 'bg-emerald-100 text-emerald-700',
    doctor: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
}

export default function Navbar({ onMenuToggle }) {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [showDropdown, setShowDropdown] = useState(false)

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        : 'U'

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
            <div className="flex items-center justify-between px-5 h-14">
                {/* Left */}
                <div className="flex items-center gap-3">
                    {onMenuToggle && (
                        <button
                            onClick={onMenuToggle}
                            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 md:hidden"
                        >
                            ☰
                        </button>
                    )}
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs font-bold">M</span>
                        </div>
                        <span className="brand text-base font-bold text-slate-800">
                            Medi<span className="text-blue-600">Bridge</span>
                            <span className="text-slate-400 font-normal"> AI</span>
                        </span>
                    </div>
                </div>

                {/* Right */}
                {user && (
                    <div className="flex items-center gap-3 relative">
                        {/* Notification Bell */}
                        <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
                            🔔
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                        </button>

                        {/* Role Badge */}
                        <span className={`hidden sm:inline badge ${roleColors[user.role] || 'bg-slate-100 text-slate-600'} capitalize`}>
                            {user.role}
                        </span>

                        {/* Avatar / Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setShowDropdown(!showDropdown)}
                                className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-slate-100 transition"
                            >
                                <div className="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                                    {initials}
                                </div>
                                <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                                    {user.name}
                                </span>
                                <span className="text-slate-400 text-xs">▾</span>
                            </button>

                            {showDropdown && (
                                <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                                    <div className="px-4 py-2 border-b border-slate-100">
                                        <p className="text-sm font-semibold text-slate-800 truncate">{user.name}</p>
                                        <p className="text-xs text-slate-400 truncate">{user.email}</p>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition"
                                    >
                                        🚪 Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}