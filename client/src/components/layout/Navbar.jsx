import { useState, useRef, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import API from '../../services/api'

const roleColors = {
    patient: 'bg-emerald-100/80 text-emerald-700 border-emerald-200',
    doctor: 'bg-blue-100/80 text-blue-700 border-blue-200',
    admin: 'bg-purple-100/80 text-purple-700 border-purple-200',
}

const LANGUAGES = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
    { code: 'mr', label: 'मराठी', flag: '🇮🇳' },
    { code: 'ta', label: 'தமிழ்', flag: '🇮🇳' },
    { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
]

export default function Navbar({ onMenuToggle, sidebarOpen }) {

    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const [showNotif, setShowNotif] = useState(false)
    const [showProfile, setShowProfile] = useState(false)
    const [showLang, setShowLang] = useState(false)

    // REAL NOTIFICATIONS
    const [notifications, setNotifications] = useState([])

    const [activeLang, setActiveLang] = useState(LANGUAGES[0])

    const notifRef = useRef(null)
    const profileRef = useRef(null)
    const langRef = useRef(null)

    // =========================
    // UNREAD COUNT
    // =========================
    const unreadCount = notifications.filter(
        n => !n.is_read
    ).length

    // =========================
    // FETCH NOTIFICATIONS
    // =========================
    const fetchNotifications = async () => {

        try {

            const res = await API.get('/notifications')

            console.log(
                'NOTIFICATIONS => ',
                res.data
            )

            if (res.data.success) {

                setNotifications(
                    res.data.notifications || []
                )
            }

        } catch (error) {

            console.log(
                'Notification fetch error => ',
                error
            )
        }
    }

    // =========================
    // INITIAL FETCH
    // =========================
    useEffect(() => {

        if (user) {
            fetchNotifications()
        }

    }, [user])

    // =========================
    // AUTO REFRESH
    // =========================
    useEffect(() => {

        if (!user) return

        const interval = setInterval(() => {

            fetchNotifications()

        }, 3000)

        return () => clearInterval(interval)

    }, [user])

    // =========================
    // CLOSE DROPDOWNS
    // =========================
    useEffect(() => {

        const handler = (e) => {

            if (
                notifRef.current &&
                !notifRef.current.contains(e.target)
            ) {
                setShowNotif(false)
            }

            if (
                profileRef.current &&
                !profileRef.current.contains(e.target)
            ) {
                setShowProfile(false)
            }

            if (
                langRef.current &&
                !langRef.current.contains(e.target)
            ) {
                setShowLang(false)
            }
        }

        document.addEventListener(
            'mousedown',
            handler
        )

        return () =>
            document.removeEventListener(
                'mousedown',
                handler
            )

    }, [])

    // =========================
    // MARK SINGLE READ
    // =========================
    const markSingleRead = async (id) => {

        try {

            setNotifications(prev =>
                prev.map(item =>
                    item.id === id
                        ? {
                            ...item,
                            is_read: true
                        }
                        : item
                )
            )

        } catch (error) {

            console.log(error)
        }
    }

    // =========================
    // MARK ALL READ
    // =========================
    const markAllRead = async () => {

        try {

            await API.patch(
                '/notifications/read-all'
            )

            setNotifications(prev =>
                prev.map(item => ({
                    ...item,
                    is_read: true
                }))
            )

        } catch (error) {

            console.log(
                'Mark all read error => ',
                error
            )
        }
    }

    // =========================
    // LOGOUT
    // =========================
    const handleLogout = () => {

        logout()
        navigate('/')
    }

    // =========================
    // USER INITIALS
    // =========================
    const initials = user?.name
        ? user.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
        : 'U'

    // =========================
    // ROLE PATHS
    // =========================
    const rolePaths = {
        patient: '/patient/profile',
        doctor: '/doctor/profile',
        admin: '/admin/profile',
    }

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm shadow-slate-100/80">

            <div className="flex items-center justify-between px-4 md:px-5 h-14">

                {/* LEFT */}
                <div className="flex items-center gap-2">

                    {onMenuToggle && (
                        <button
                            onClick={onMenuToggle}
                            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-all duration-200 group"
                            aria-label="Toggle sidebar"
                        >
                            <div className="flex flex-col gap-1.5 w-[18px]">

                                <span
                                    className={`block h-[2px] rounded-full bg-slate-600 transition-all duration-300 origin-left ${sidebarOpen
                                        ? 'rotate-45 translate-y-[1px] translate-x-[2px] w-full'
                                        : 'w-full'
                                        }`}
                                />

                                <span
                                    className={`block h-[2px] rounded-full bg-slate-600 transition-all duration-300 ${sidebarOpen
                                        ? 'opacity-0 scale-x-0'
                                        : 'w-full'
                                        }`}
                                />

                                <span
                                    className={`block h-[2px] rounded-full bg-slate-600 transition-all duration-300 origin-left ${sidebarOpen
                                        ? '-rotate-45 -translate-y-[1px] translate-x-[2px] w-full'
                                        : 'w-full'
                                        }`}
                                />
                            </div>
                        </button>
                    )}

                    {/* LOGO */}
                    <Link
                        to="/"
                        className="flex items-center gap-2 group ml-1"
                    >
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-sm shadow-teal-300/40">

                            <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                            >
                                <path
                                    d="M12 3L3 8v8l9 5 9-5V8L12 3z"
                                    fill="white"
                                    fillOpacity="0.2"
                                    stroke="white"
                                    strokeWidth="1.5"
                                    strokeLinejoin="round"
                                />

                                <path
                                    d="M12 8v8M8 12h8"
                                    stroke="white"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </div>

                        <span
                            style={{
                                fontFamily:
                                    "'Sora', sans-serif",
                                letterSpacing: '-0.02em'
                            }}
                            className="text-base font-bold hidden sm:block"
                        >
                            <span className="text-slate-800">
                                Medi
                            </span>

                            <span className="text-teal-600">
                                Bridge
                            </span>
                        </span>
                    </Link>
                </div>

                {/* RIGHT */}
                {user && (
                    <div className="flex items-center gap-1.5">

                        {/* ROLE */}
                        <span
                            className={`hidden md:inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${roleColors[user.role] ||
                                'bg-slate-100 text-slate-600'
                                }`}
                        >
                            {user.role}
                        </span>

                        {/* LANGUAGE */}
                        <div
                            ref={langRef}
                            className="relative"
                        >

                            <button
                                onClick={() => {

                                    setShowLang(!showLang)
                                    setShowNotif(false)
                                    setShowProfile(false)

                                }}
                                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition text-xs font-semibold"
                            >

                                <span className="text-base">
                                    {activeLang.flag}
                                </span>

                                <span className="hidden sm:block">
                                    {activeLang.code.toUpperCase()}
                                </span>

                                <svg
                                    width="10"
                                    height="10"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    className="text-slate-400"
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            {showLang && (

                                <div className="absolute right-0 top-12 w-44 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100/80 py-1.5 z-50 overflow-hidden">

                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1.5">
                                        Select Language
                                    </p>

                                    {LANGUAGES.map(lang => (

                                        <button
                                            key={lang.code}
                                            onClick={() => {

                                                setActiveLang(lang)
                                                setShowLang(false)

                                            }}
                                            className={`flex items-center gap-2.5 w-full px-3 py-2 text-sm transition ${activeLang.code === lang.code
                                                ? 'bg-teal-50 text-teal-700 font-semibold'
                                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                                                }`}
                                        >

                                            <span className="text-base">
                                                {lang.flag}
                                            </span>

                                            <span>
                                                {lang.label}
                                            </span>

                                            {activeLang.code === lang.code && (
                                                <span className="ml-auto text-teal-500 text-xs">
                                                    ✓
                                                </span>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* NOTIFICATIONS */}
                        <div
                            ref={notifRef}
                            className="relative"
                        >

                            <button
                                onClick={() => {

                                    setShowNotif(!showNotif)
                                    setShowProfile(false)
                                    setShowLang(false)

                                }}
                                className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition"
                            >

                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                </svg>

                                {unreadCount > 0 && (
                                    <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* DROPDOWN */}
                            {showNotif && (

                                <div className="absolute right-0 top-12 w-[340px] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-slate-200/80 border border-slate-100/80 overflow-hidden z-50">

                                    {/* HEADER */}
                                    <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">

                                        <div className="flex items-center gap-2">

                                            <span className="text-sm font-bold text-slate-800">
                                                Notifications
                                            </span>

                                            {unreadCount > 0 && (
                                                <span className="text-xs bg-red-100 text-red-600 font-bold px-2 py-0.5 rounded-full">
                                                    {unreadCount} new
                                                </span>
                                            )}
                                        </div>

                                        {notifications.length > 0 && (
                                            <button
                                                onClick={markAllRead}
                                                className="text-xs text-teal-600 hover:text-teal-700 font-semibold transition"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>

                                    {/* BODY */}
                                    <div className="max-h-[340px] overflow-y-auto">

                                        {notifications.length === 0 ? (

                                            <div className="p-8 text-center">

                                                <div className="text-4xl mb-2">
                                                    🔔
                                                </div>

                                                <p className="text-sm text-slate-500 font-medium">
                                                    No notifications yet
                                                </p>

                                                <p className="text-xs text-slate-400 mt-1">
                                                    New updates will appear here
                                                </p>
                                            </div>

                                        ) : (

                                            notifications.map(n => (

                                                <div
                                                    key={n.id}
                                                    onClick={() =>
                                                        markSingleRead(n.id)
                                                    }
                                                    className={`flex items-start gap-3 px-4 py-3.5 hover:bg-slate-50 transition cursor-pointer border-b border-slate-50/80 last:border-0 ${!n.is_read
                                                        ? 'bg-teal-50/40'
                                                        : ''
                                                        }`}
                                                >

                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-base flex-shrink-0 ${!n.is_read
                                                        ? 'bg-teal-100'
                                                        : 'bg-slate-100'
                                                        }`}>
                                                        🔔
                                                    </div>

                                                    <div className="flex-1 min-w-0">

                                                        <div className="flex items-start justify-between gap-2">

                                                            <p className={`text-sm font-semibold truncate ${!n.is_read
                                                                ? 'text-slate-800'
                                                                : 'text-slate-500'
                                                                }`}>
                                                                {n.title}
                                                            </p>

                                                            {!n.is_read && (
                                                                <span className="w-2 h-2 bg-teal-500 rounded-full flex-shrink-0 mt-1.5" />
                                                            )}
                                                        </div>

                                                        <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                                                            {n.message}
                                                        </p>

                                                        <p className="text-xs text-slate-300 mt-1">
                                                            {new Date(
                                                                n.created_at
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>

                                    {/* FOOTER */}
                                    {notifications.length > 0 && (
                                        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60">

                                            <Link
                                                to="/notifications"
                                                className="block text-center text-sm font-semibold text-teal-600 hover:underline mt-4"
                                            >
                                                View all notifications →
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* PROFILE */}
                        <div
                            ref={profileRef}
                            className="relative"
                        >

                            <button
                                onClick={() => {

                                    setShowProfile(!showProfile)
                                    setShowNotif(false)
                                    setShowLang(false)

                                }}
                                className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl hover:bg-slate-100 transition"
                            >

                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                                    {initials}
                                </div>

                                <span className="hidden sm:block text-sm font-medium text-slate-700 max-w-[110px] truncate">
                                    {user.name}
                                </span>

                                <svg
                                    width="11"
                                    height="11"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    className="text-slate-400"
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            {showProfile && (

                                <div className="absolute right-0 top-12 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/70 border border-slate-100/80 py-2 z-50 overflow-hidden">

                                    <div className="px-4 py-3 border-b border-slate-100">

                                        <p className="text-sm font-semibold text-slate-800 truncate">
                                            {user.name}
                                        </p>

                                        <p className="text-xs text-slate-400 truncate">
                                            {user.email}
                                        </p>

                                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full border mt-1.5 capitalize ${roleColors[user.role]}`}>
                                            {user.role}
                                        </span>
                                    </div>

                                    <div className="py-1">

                                        {[
                                            {
                                                icon: '👤',
                                                label: 'My Profile',
                                                path: rolePaths[user.role]
                                            },
                                            {
                                                icon: '⚙️',
                                                label: 'Settings',
                                                path: `/${user.role}/settings`
                                            },
                                        ].map(item => (

                                            <Link
                                                key={item.label}
                                                to={item.path}
                                                onClick={() =>
                                                    setShowProfile(false)
                                                }
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition"
                                            >

                                                <span className="text-base">
                                                    {item.icon}
                                                </span>

                                                {item.label}
                                            </Link>
                                        ))}
                                    </div>

                                    <div className="border-t border-slate-100 pt-1">

                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition w-full text-left"
                                        >

                                            <span className="text-base">
                                                🚪
                                            </span>

                                            Logout
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    )
}