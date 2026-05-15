const features = [
    {
        icon: '🧠',
        title: 'AI Symptom Checker',
        desc: 'Describe symptoms in plain language. Our AI analyses and suggests the right specialist instantly — before you even book.',
        tag: 'Our USP',
        tagColor: 'bg-teal-50 text-teal-700 border-teal-200',
        accent: 'from-teal-500 to-cyan-500',
        highlights: ['Instant AI analysis', 'Risk scoring', 'Department routing'],
    },
    {
        icon: '📅',
        title: 'Doctor Booking',
        desc: 'Browse 8,000+ verified doctors by speciality, location, and availability. Book in under 60 seconds.',
        tag: 'Popular',
        tagColor: 'bg-blue-50 text-blue-700 border-blue-200',
        accent: 'from-blue-500 to-indigo-500',
        highlights: ['Filter by specialty', 'Real-time slots', 'In-person & online'],
    },
    {
        icon: '🧪',
        title: 'Lab Tests at Home',
        desc: 'Order 500+ diagnostic tests. Certified technicians visit your home. Reports delivered digitally in 24 hours.',
        tag: 'Convenient',
        tagColor: 'bg-purple-50 text-purple-700 border-purple-200',
        accent: 'from-purple-500 to-pink-500',
        highlights: ['Home sample pickup', '500+ tests', 'Digital reports'],
    },
    {
        icon: '📁',
        title: 'Digital Health Records',
        desc: 'All your reports, prescriptions, and visit history — organised, secure, and shareable with any doctor.',
        tag: 'ABDM Aligned',
        tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        accent: 'from-emerald-500 to-teal-500',
        highlights: ['ABHA ID support', 'One-click sharing', 'Lifetime storage'],
    },
    {
        icon: '💬',
        title: 'Online Consultations',
        desc: 'Skip the wait. Consult top doctors via video or chat from anywhere. Available 24×7 for urgent queries.',
        tag: '24×7',
        tagColor: 'bg-orange-50 text-orange-700 border-orange-200',
        accent: 'from-orange-400 to-red-400',
        highlights: ['Video & chat', 'Instant booking', 'E-prescription'],
    },
    {
        icon: '🏥',
        title: 'Clinic Management',
        desc: 'Powerful HMS tools for clinics — appointments, EMR, billing, staff management, and analytics in one dashboard.',
        tag: 'For Clinics',
        tagColor: 'bg-slate-100 text-slate-600 border-slate-200',
        accent: 'from-slate-500 to-slate-700',
        highlights: ['EMR & billing', 'Staff management', 'Analytics'],
    },
]

export default function Features() {
    return (
        <section id="features" className="py-20 md:py-28 bg-white">
            <div className="max-w-6xl mx-auto px-5 md:px-8">

                {/* Header */}
                <div className="text-center mb-14">
                    <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                        ⚡ Everything You Need
                    </div>
                    <h2 style={{ fontFamily: "'Sora', sans-serif" }}
                        className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                        One platform for all your
                        <span className="text-teal-600"> healthcare needs</span>
                    </h2>
                    <p className="text-slate-500 max-w-xl mx-auto text-base leading-relaxed">
                        From AI-powered triage to doctor booking and digital records — MediBridge handles the full patient journey.
                    </p>
                </div>

                {/* Feature grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((f, i) => (
                        <div key={i}
                            className="group relative bg-white border border-slate-100 rounded-3xl p-7 hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">

                            {/* Subtle top gradient accent line */}
                            <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${f.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                            {/* Icon + Tag row */}
                            <div className="flex items-start justify-between mb-5">
                                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.accent} flex items-center justify-center text-2xl shadow-sm`}>
                                    {f.icon}
                                </div>
                                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${f.tagColor}`}>
                                    {f.tag}
                                </span>
                            </div>

                            <h3 style={{ fontFamily: "'Sora', sans-serif" }}
                                className="text-base font-bold text-slate-800 mb-2">{f.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-4">{f.desc}</p>

                            {/* Highlights */}
                            <ul className="space-y-1.5">
                                {f.highlights.map((h, j) => (
                                    <li key={j} className="flex items-center gap-2 text-xs text-slate-500">
                                        <span className="w-4 h-4 rounded-full bg-teal-50 border border-teal-200 text-teal-600 flex items-center justify-center flex-shrink-0 text-xs">✓</span>
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}