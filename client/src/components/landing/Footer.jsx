import { Link } from 'react-router-dom'

const footerLinks = {
    'For Patients': [
        { label: 'Find a Doctor', href: '#doctors' },
        { label: 'Book Appointment', href: '/register' },
        { label: 'AI Symptom Checker', href: '#ai' },
        { label: 'Lab Tests at Home', href: '#features' },
        { label: 'Online Consultation', href: '#features' },
        { label: 'Health Records', href: '/register' },
    ],
    'For Doctors': [
        { label: 'Join as Doctor', href: '/register' },
        { label: 'Manage Appointments', href: '/register' },
        { label: 'Digital Prescriptions', href: '/register' },
        { label: 'Patient Management', href: '/register' },
        { label: 'Analytics Dashboard', href: '/register' },
    ],
    'For Clinics': [
        { label: 'Clinic Management', href: '/register' },
        { label: 'HMS Software', href: '/register' },
        { label: 'Staff Management', href: '/register' },
        { label: 'Billing & EMR', href: '/register' },
        { label: 'Admin Dashboard', href: '/register' },
    ],
    'Company': [
        { label: 'About MediBridge', href: '#' },
        { label: 'Blog & Health Tips', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Press & Media', href: '#' },
        { label: 'Contact Us', href: '#' },
        { label: 'Help & Support', href: '#' },
    ],
}

const certifications = [
    { icon: '🔒', label: 'HIPAA Compliant' },
    { icon: '🇮🇳', label: 'ABDM Aligned' },
    { icon: '✅', label: 'ISO 27001' },
    { icon: '🛡️', label: 'DISHA Compliant' },
]

const social = [
    { name: 'Twitter / X', icon: '𝕏', href: '#' },
    { name: 'LinkedIn', icon: 'in', href: '#' },
    { name: 'Instagram', icon: '📸', href: '#' },
    { name: 'YouTube', icon: '▶', href: '#' },
]

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-300">

            {/* ── Pre-footer CTA Banner ── */}
            <div className="border-b border-slate-800">
                <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3
                            style={{ fontFamily: "'Sora', sans-serif" }}
                            className="text-xl md:text-2xl font-bold text-white mb-1"
                        >
                            Start your health journey today.
                        </h3>
                        <p className="text-slate-400 text-sm">Free forever. No credit card required.</p>
                    </div>
                    <div className="flex gap-3 flex-shrink-0">
                        <Link
                            to="/"
                            className="text-sm font-semibold border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white px-5 py-2.5 rounded-xl transition"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white px-5 py-2.5 rounded-xl transition shadow-sm shadow-teal-900/40"
                        >
                            Create Free Account →
                        </Link>
                    </div>
                </div>
            </div>

            {/* ── Main Footer Content ── */}
            <div className="max-w-6xl mx-auto px-5 md:px-8 py-14">
                <div className="grid grid-cols-1 lg:grid-cols-6 gap-10">

                    {/* Brand column */}
                    <div className="lg:col-span-2">
                        {/* Logo */}
                        <div className="flex items-center gap-2.5 mb-5">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-md shadow-teal-900/40">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                                    <path d="M12 3L3 8v8l9 5 9-5V8L12 3z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                                    <path d="M12 8v8M8 12h8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                                </svg>
                            </div>
                            <span style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }} className="text-xl font-bold">
                                <span className="text-white">Medi</span>
                                <span className="text-teal-400">Bridge</span>
                            </span>
                        </div>

                        <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
                            India's AI-first healthcare coordination platform. From triage to treatment — all in one place.
                        </p>

                        {/* Certifications */}
                        <div className="flex flex-wrap gap-2 mb-7">
                            {certifications.map(c => (
                                <div key={c.label}
                                    className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-400 font-medium">
                                    <span>{c.icon}</span> {c.label}
                                </div>
                            ))}
                        </div>

                        {/* Newsletter */}
                        <div>
                            <p className="text-xs font-semibold text-slate-300 mb-2.5 uppercase tracking-wide">
                                📬 Health Tips Newsletter
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="flex-1 bg-slate-800 border border-slate-700 text-slate-300 text-xs rounded-xl px-3.5 py-2.5 outline-none focus:ring-1 focus:ring-teal-500 placeholder-slate-500"
                                />
                                <button className="bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex-shrink-0">
                                    Subscribe
                                </button>
                            </div>
                            <p className="text-slate-600 text-xs mt-2">Weekly health tips. Unsubscribe anytime.</p>
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title} className="lg:col-span-1">
                            <p
                                style={{ fontFamily: "'Sora', sans-serif" }}
                                className="text-xs font-bold text-white uppercase tracking-widest mb-4"
                            >
                                {title}
                            </p>
                            <ul className="space-y-2.5">
                                {links.map(link => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-slate-400 hover:text-teal-400 transition-colors duration-200"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── App download strip ── */}
            <div className="border-t border-slate-800">
                <div className="max-w-6xl mx-auto px-5 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
                    <div>
                        <p className="text-sm font-semibold text-white mb-1">📱 Download the MediBridge App</p>
                        <p className="text-xs text-slate-500">Book appointments, check symptoms on-the-go.</p>
                    </div>
                    <div className="flex gap-3">
                        {[
                            { store: 'App Store', icon: '🍎', sub: 'Download on the' },
                            { store: 'Google Play', icon: '▶', sub: 'Get it on' },
                        ].map(app => (
                            <button
                                key={app.store}
                                className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl px-4 py-3 transition"
                            >
                                <span className="text-2xl">{app.icon}</span>
                                <div className="text-left">
                                    <p className="text-slate-400 text-xs">{app.sub}</p>
                                    <p className="text-white text-sm font-semibold">{app.store}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Bottom bar ── */}
            <div className="border-t border-slate-800">
                <div className="max-w-6xl mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

                    <p className="text-xs text-slate-600">
                        © {new Date().getFullYear()} MediBridge AI Pvt. Ltd. All rights reserved. Made with ❤️ in India.
                    </p>

                    {/* Social icons */}
                    <div className="flex items-center gap-2">
                        {social.map(s => (
                            <a
                                key={s.name}
                                href={s.href}
                                aria-label={s.name}
                                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-400 hover:text-white transition"
                            >
                                {s.icon}
                            </a>
                        ))}
                    </div>

                    {/* Legal links */}
                    <div className="flex items-center gap-4">
                        {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map(l => (
                            <a key={l} href="#" className="text-xs text-slate-600 hover:text-slate-400 transition">
                                {l}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-slate-950 px-5 md:px-8 py-4">
                <p className="max-w-6xl mx-auto text-xs text-slate-700 text-center leading-relaxed">
                    <strong className="text-slate-600">Medical Disclaimer:</strong> MediBridge AI provides general health information and connects you with healthcare professionals. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical decisions.
                </p>
            </div>

        </footer>
    )
}