const steps = [
    {
        number: '01',
        icon: '🧠',
        title: 'Enter Your Symptoms',
        desc: 'Type what you are feeling in plain language. No medical jargon needed. Our AI understands everyday language.',
        color: 'teal',
        accent: 'from-teal-500 to-emerald-500',
        lightBg: 'bg-teal-50',
        border: 'border-teal-200',
        textAccent: 'text-teal-600',
        detail: 'Supports 40+ symptom types across all major conditions',
    },
    {
        number: '02',
        icon: '📊',
        title: 'Get AI Health Insights',
        desc: 'Within seconds, our AI analyses your symptoms, assesses risk level, and recommends the right medical department.',
        color: 'blue',
        accent: 'from-blue-500 to-indigo-500',
        lightBg: 'bg-blue-50',
        border: 'border-blue-200',
        textAccent: 'text-blue-600',
        detail: 'AI trained on millions of clinical data points',
    },
    {
        number: '03',
        icon: '🩺',
        title: 'Book the Right Doctor',
        desc: 'Choose from verified specialists matched to your condition. Pick a slot that suits you — in-person or online.',
        color: 'purple',
        accent: 'from-purple-500 to-pink-500',
        lightBg: 'bg-purple-50',
        border: 'border-purple-200',
        textAccent: 'text-purple-600',
        detail: '8,000+ verified doctors across 50+ specialties',
    },
    {
        number: '04',
        icon: '📈',
        title: 'Track Your Health',
        desc: 'Store reports, track prescriptions, and monitor your health history — everything in one secure digital locker.',
        color: 'emerald',
        accent: 'from-emerald-500 to-teal-500',
        lightBg: 'bg-emerald-50',
        border: 'border-emerald-200',
        textAccent: 'text-emerald-600',
        detail: 'Lifetime secure storage with ABDM / ABHA ID support',
    },
]

const doctors = [
    { name: 'Dr. Arjun Mehta', spec: 'General Medicine', rating: '4.9', patients: '3.2K', img: 'AM', avail: 'Available Today' },
    { name: 'Dr. Priya Patel', spec: 'Cardiology', rating: '5.0', patients: '1.8K', img: 'PP', avail: 'Next: 4:30 PM' },
    { name: 'Dr. Sunita Nair', spec: 'Dermatology', rating: '4.8', patients: '2.1K', img: 'SN', avail: 'Available Today' },
]

const testimonials = [
    {
        name: 'Priya S.',
        city: 'Mumbai',
        text: 'I typed my symptoms and within seconds got the right department. Booked Dr. Mehta in 3 minutes. Absolutely brilliant!',
        rating: 5,
        tag: 'Patient',
    },
    {
        name: 'Dr. Rahul K.',
        city: 'Delhi',
        text: 'MediBridge has cut my no-show rate by 40%. The AI triage ensures patients actually arrive prepared for the right consultation.',
        rating: 5,
        tag: 'Doctor',
    },
    {
        name: 'Amit T.',
        city: 'Bengaluru',
        text: 'All my family\'s health records, prescriptions, and lab reports in one place. This is what healthcare should be in 2025.',
        rating: 5,
        tag: 'Patient',
    },
]

const avatarColors = ['from-teal-400 to-emerald-500', 'from-blue-400 to-indigo-500', 'from-purple-400 to-pink-500']

export default function HowItWorks() {
    return (
        <>
            {/* ═══════════════════════════════════════
          SECTION 1 — HOW IT WORKS (Steps)
      ═══════════════════════════════════════ */}
            <section id="how" className="py-20 md:py-28 bg-gradient-to-br from-slate-50 to-teal-50/30">
                <div className="max-w-6xl mx-auto px-5 md:px-8">

                    {/* Header */}
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full mb-5 shadow-sm">
                            🔄 Simple 4-Step Journey
                        </div>
                        <h2
                            style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }}
                            className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
                        >
                            From symptoms to{' '}
                            <span className="text-teal-600">feeling better</span>
                        </h2>
                        <p className="text-slate-500 max-w-lg mx-auto text-base leading-relaxed">
                            The fastest path from "I don't feel well" to the right doctor — powered by AI.
                        </p>
                    </div>

                    {/* Steps grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 relative">
                        {/* Connector line — desktop only */}
                        <div className="absolute top-8 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 bg-gradient-to-r from-teal-200 via-blue-200 to-emerald-200 hidden lg:block z-0" />

                        {steps.map((step, i) => (
                            <div key={i} className="relative z-10 group">
                                {/* Step card */}
                                <div className={`bg-white border ${step.border} rounded-3xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full`}>
                                    {/* Number + Icon */}
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.accent} flex items-center justify-center text-2xl shadow-md flex-shrink-0`}>
                                            {step.icon}
                                        </div>
                                        <span
                                            style={{ fontFamily: "'Sora', sans-serif" }}
                                            className={`text-3xl font-black ${step.textAccent} opacity-30`}
                                        >
                                            {step.number}
                                        </span>
                                    </div>

                                    <h3
                                        style={{ fontFamily: "'Sora', sans-serif" }}
                                        className="text-sm font-bold text-slate-800 mb-2 leading-tight"
                                    >
                                        {step.title}
                                    </h3>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-4">{step.desc}</p>

                                    {/* Detail tag */}
                                    <div className={`${step.lightBg} ${step.border} border rounded-xl px-3 py-2`}>
                                        <p className={`text-xs font-medium ${step.textAccent}`}>✦ {step.detail}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Flow diagram strip */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-6">Complete User Flow</p>
                        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                            {[
                                { label: 'Landing Page', icon: '🏠' },
                                { label: 'Enter Symptoms', icon: '✍️' },
                                { label: 'AI Analysis', icon: '🧠' },
                                { label: 'Login / Register', icon: '🔐' },
                                { label: 'Role Dashboard', icon: '📊' },
                                { label: 'Book Doctor', icon: '📅' },
                                { label: 'Consultation', icon: '💬' },
                                { label: 'Track Health', icon: '📈' },
                            ].map((node, i, arr) => (
                                <div key={i} className="flex items-center gap-2 md:gap-3">
                                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 hover:border-teal-300 hover:bg-teal-50 transition">
                                        <span className="text-base">{node.icon}</span>
                                        <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">{node.label}</span>
                                    </div>
                                    {i < arr.length - 1 && (
                                        <span className="text-slate-300 font-bold text-sm flex-shrink-0">→</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
          SECTION 2 — DOCTORS (Featured)
      ═══════════════════════════════════════ */}
            <section id="doctors" className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-5 md:px-8">

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold px-4 py-2 rounded-full mb-4">
                                🩺 Verified Specialists
                            </div>
                            <h2
                                style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }}
                                className="text-3xl font-bold text-slate-900"
                            >
                                Top doctors, ready today
                            </h2>
                        </div>
                        <a href="/register" className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1 flex-shrink-0">
                            View all 8,000+ doctors →
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {doctors.map((doc, i) => (
                            <div key={i}
                                className="group bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300">
                                {/* Avatar + Info */}
                                <div className="flex items-center gap-4 mb-5">
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarColors[i]} text-white text-lg font-bold flex items-center justify-center flex-shrink-0 shadow-md`}>
                                        {doc.img}
                                    </div>
                                    <div>
                                        <p style={{ fontFamily: "'Sora', sans-serif" }} className="font-bold text-slate-800 text-sm">{doc.name}</p>
                                        <p className="text-xs text-slate-400">{doc.spec}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs font-semibold text-amber-500">⭐ {doc.rating}</span>
                                            <span className="text-slate-200 text-xs">·</span>
                                            <span className="text-xs text-slate-400">{doc.patients} patients</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Availability */}
                                <div className="flex items-center gap-2 mb-5">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-xs font-medium text-emerald-600">{doc.avail}</span>
                                </div>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {['In-Person', 'Online', 'Chat'].map(t => (
                                        <span key={t} className="text-xs bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-1 rounded-full font-medium">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <a href="/register"
                                    className="block w-full text-center bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2.5 rounded-xl text-sm transition">
                                    Book Appointment →
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════
          SECTION 3 — TESTIMONIALS
      ═══════════════════════════════════════ */}
            <section className="py-20 bg-gradient-to-br from-slate-50 to-teal-50/20">
                <div className="max-w-6xl mx-auto px-5 md:px-8">

                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-white border border-slate-200 text-slate-600 text-xs font-semibold px-4 py-2 rounded-full mb-5 shadow-sm">
                            💬 Real Stories
                        </div>
                        <h2
                            style={{ fontFamily: "'Sora', sans-serif", letterSpacing: '-0.025em' }}
                            className="text-3xl font-bold text-slate-900"
                        >
                            Loved by patients & doctors alike
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i}
                                className="bg-white border border-slate-100 rounded-3xl p-7 hover:shadow-lg transition-all duration-300">
                                {/* Stars */}
                                <div className="flex gap-0.5 mb-4">
                                    {Array(t.rating).fill(0).map((_, j) => (
                                        <span key={j} className="text-amber-400 text-sm">★</span>
                                    ))}
                                </div>

                                <p className="text-sm text-slate-600 leading-relaxed mb-5 italic">"{t.text}"</p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i]} text-white text-xs font-bold flex items-center justify-center`}>
                                            {t.name[0]}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                                            <p className="text-xs text-slate-400">{t.city}</p>
                                        </div>
                                    </div>
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.tag === 'Doctor' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-teal-50 text-teal-700 border border-teal-200'
                                        }`}>
                                        {t.tag}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Comparison vs competitors */}
                    {/* <div className="mt-14 bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
                        <div className="px-6 md:px-8 py-5 border-b border-slate-100">
                            <p style={{ fontFamily: "'Sora', sans-serif" }} className="text-base font-bold text-slate-800">
                                How MediBridge compares
                            </p>
                            <p className="text-xs text-slate-400 mt-0.5">vs. other popular healthcare platforms</p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-slate-50">
                                        <th className="text-left px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">Feature</th>
                                        {['MediBridge', 'Practo', '1mg', 'Lybrate'].map(p => (
                                            <th key={p} className={`text-center px-5 py-3.5 text-xs font-bold uppercase tracking-wide ${p === 'MediBridge' ? 'text-teal-600' : 'text-slate-400'}`}>
                                                {p === 'MediBridge' && <span className="mr-1">✦</span>}{p}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50">
                                    {[
                                        ['AI Symptom Checker', true, false, false, false],
                                        ['Doctor Booking', true, true, true, true],
                                        ['Lab Tests at Home', true, false, true, false],
                                        ['Digital Health Records', true, true, false, false],
                                        ['Role-based Dashboards', true, false, false, false],
                                        ['Clinic HMS Tools', true, true, false, false],
                                        ['ABDM / ABHA Support', true, false, false, false],
                                        ['Free AI Triage', true, false, false, false],
                                    ].map(([feature, ...vals], rowIdx) => (
                                        <tr key={rowIdx} className="hover:bg-slate-50/60 transition">
                                            <td className="px-6 py-3.5 text-sm font-medium text-slate-700">{feature}</td>
                                            {vals.map((v, j) => (
                                                <td key={j} className="px-5 py-3.5 text-center">
                                                    {v ? (
                                                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${j === 0 ? 'bg-teal-100 text-teal-600' : 'bg-emerald-50 text-emerald-500'}`}>✓</span>
                                                    ) : (
                                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-300 text-xs font-bold">✕</span>
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div> */}

                </div>
            </section>
        </>
    )
}