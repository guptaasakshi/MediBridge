import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function LandingNavbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const navLinks = [
        { label: 'Find Doctors', href: '#doctors' },
        { label: 'AI Symptom Check', href: '#ai' },
        { label: 'Features', href: '#features' },
        { label: 'How It Works', href: '#how' },
    ]

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-6xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between">

                {/* ─── Logo ─── */}
                <Link to="/" className="flex items-center gap-2.5 select-none group">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md shadow-teal-300/40 group-hover:shadow-teal-300/60 transition-shadow">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                            <path d="M12 8v8M8 12h8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                        </svg>
                    </div>
                    <span style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }} className="text-xl font-bold">
                        <span className="text-slate-900">Medi</span>
                        <span className="text-teal-600">Bridge</span>
                    </span>
                </Link>

                {/* ─── Desktop Nav ─── */}
                <nav className="hidden md:flex items-center gap-7">
                    {navLinks.map(link => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-slate-500 hover:text-teal-600 transition-colors duration-200"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* ─── Desktop CTAs ─── */}
                <div className="hidden md:flex items-center gap-3">
                    <Link
                        to="/"
                        className="text-sm font-semibold text-slate-600 hover:text-teal-700 px-4 py-2 rounded-xl transition-colors"
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className="text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm shadow-teal-400/30"
                    >
                        Get Started →
                    </Link>
                </div>

                {/* ─── Mobile Hamburger ─── */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                >
                    <div className="w-5 flex flex-col gap-1.5">
                        <span className={`block h-[2px] bg-slate-700 rounded-full transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                        <span className={`block h-[2px] bg-slate-700 rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                        <span className={`block h-[2px] bg-slate-700 rounded-full transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                    </div>
                </button>
            </div>

            {/* ─── Mobile Dropdown ─── */}
            <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-white border-t border-slate-100 px-5 pt-3 pb-5 space-y-1">
                    {navLinks.map(link => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="block text-sm font-medium text-slate-600 hover:text-teal-600 hover:bg-teal-50/60 px-4 py-3 rounded-xl transition"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex gap-3 pt-4 border-t border-slate-100 mt-2">
                        <Link to="/" className="flex-1 text-center text-sm font-semibold border border-slate-200 py-2.5 rounded-xl text-slate-700 hover:bg-slate-50 transition">
                            Login
                        </Link>
                        <Link to="/register" className="flex-1 text-center text-sm font-semibold bg-teal-600 text-white py-2.5 rounded-xl hover:bg-teal-700 transition">
                            Get Started
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}