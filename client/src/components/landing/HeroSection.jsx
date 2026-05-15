import { useState } from 'react'
import { Link } from 'react-router-dom'

/* ── AI mock data ── */
const AI_RESULTS = {
    'fever': {
        condition: 'Viral Fever / Possible Dengue',
        risk: 'Moderate', dept: 'General Medicine',
        doctors: [{ name: 'Dr. Arjun Mehta', exp: '12 yrs', rating: '4.9', wait: '~10 min' },
        { name: 'Dr. Kavita Sharma', exp: '8 yrs', rating: '4.8', wait: '~15 min' }],
        tip: 'Stay hydrated. Monitor temperature every 4 hrs. Avoid self-medication.',
    },
    'headache': {
        condition: 'Tension / Migraine Headache',
        risk: 'Low', dept: 'Neurology',
        doctors: [{ name: 'Dr. Rohan Das', exp: '10 yrs', rating: '4.9', wait: '~20 min' },
        { name: 'Dr. Priya Nair', exp: '6 yrs', rating: '4.7', wait: '~12 min' }],
        tip: 'Rest in a dark, quiet room. Stay hydrated. Avoid screens.',
    },
    'chest': {
        condition: 'Possible Cardiac / Anxiety Event',
        risk: 'High', dept: 'Cardiology',
        doctors: [{ name: 'Dr. Sunita Patel', exp: '15 yrs', rating: '5.0', wait: 'Urgent' },
        { name: 'Dr. Vikram Bose', exp: '18 yrs', rating: '4.9', wait: 'Urgent' }],
        tip: 'If severe or radiating to arm/jaw — call emergency immediately.',
    },
    'cough': {
        condition: 'Upper Respiratory Infection',
        risk: 'Low', dept: 'General Medicine',
        doctors: [{ name: 'Dr. Arjun Mehta', exp: '12 yrs', rating: '4.9', wait: '~10 min' },
        { name: 'Dr. Neha Joshi', exp: '7 yrs', rating: '4.8', wait: '~8 min' }],
        tip: 'Steam inhalation, warm fluids. Consult if fever persists > 3 days.',
    },
    'skin': {
        condition: 'Allergic Dermatitis / Eczema',
        risk: 'Low', dept: 'Dermatology',
        doctors: [{ name: 'Dr. Meera Kapoor', exp: '11 yrs', rating: '4.9', wait: '~18 min' },
        { name: 'Dr. Rajan Iyer', exp: '9 yrs', rating: '4.7', wait: '~25 min' }],
        tip: 'Avoid allergens. Mild moisturiser. Do not scratch the affected area.',
    },
    'stomach': {
        condition: 'Gastritis / IBS',
        risk: 'Moderate', dept: 'Gastroenterology',
        doctors: [{ name: 'Dr. Anil Kumar', exp: '14 yrs', rating: '4.8', wait: '~15 min' },
        { name: 'Dr. Sneha Rao', exp: '9 yrs', rating: '4.7', wait: '~20 min' }],
        tip: 'Eat light, avoid spicy food. Stay hydrated. See doctor if pain persists.',
    },
}

const DEFAULT_RESULT = {
    condition: 'General Health Concern',
    risk: 'Low', dept: 'General Medicine',
    doctors: [{ name: 'Dr. Arjun Mehta', exp: '12 yrs', rating: '4.9', wait: '~10 min' }],
    tip: 'Please consult a general physician for a thorough evaluation.',
}

const RISK = {
    High: { badge: 'bg-red-100 text-red-700 border-red-200', bar: 'bg-red-500', pct: '85%', dot: 'bg-red-500' },
    Moderate: { badge: 'bg-amber-100 text-amber-700 border-amber-200', bar: 'bg-amber-400', pct: '55%', dot: 'bg-amber-500' },
    Low: { badge: 'bg-emerald-100 text-emerald-700 border-emerald-200', bar: 'bg-emerald-500', pct: '20%', dot: 'bg-emerald-500' },
}

const CHIPS = ['Fever', 'Headache', 'Chest pain', 'Cough & cold', 'Skin rash', 'Stomach ache']

const STATS = [
    { val: '2M+', label: 'Patients Served' },
    { val: '8K+', label: 'Verified Doctors' },
    { val: '50+', label: 'Specialties' },
    { val: '98%', label: 'Satisfaction' },
]

export default function HeroSection() {
    const [input, setInput] = useState('')
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)

    const runCheck = (text = input) => {
        const q = text.toLowerCase()
        if (!q.trim()) return
        setLoading(true)
        setResult(null)
        setTimeout(() => {
            const key = Object.keys(AI_RESULTS).find(k => q.includes(k))
            setResult(AI_RESULTS[key] || DEFAULT_RESULT)
            setLoading(false)
        }, 1200)
    }

    const handleChip = (chip) => {
        const val = chip.toLowerCase().split(' ')[0]
        setInput(chip)
        runCheck(val)
    }

    return (
        <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">

            {/* ── Layered background ── */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute inset-0 bg-gradient-to-br from-white via-teal-50/50 to-emerald-50/70" />
                {/* blobs */}
                <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full bg-teal-100/60 blur-3xl" />
                <div className="absolute -bottom-40 -left-20 w-[500px] h-[500px] rounded-full bg-cyan-100/50 blur-3xl" />
                {/* dot grid */}
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'radial-gradient(circle, #0f766e 1.2px, transparent 1.2px)', backgroundSize: '30px 30px' }} />
            </div>

            <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

                    {/* ═══ LEFT COPY ═══ */}
                    <div>
                        {/* Eyebrow pill */}
                        <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold px-4 py-2 rounded-full mb-6 shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
                            India's AI-First Healthcare Platform
                        </div>

                        {/* Headline */}
                        <h1
                            style={{ fontFamily: "'Sora', sans-serif", lineHeight: '1.08', letterSpacing: '-0.03em' }}
                            className="text-5xl md:text-6xl font-bold text-slate-900 mb-5"
                        >
                            Your Health,<br />
                            <span className="relative inline-block">
                                <span className="relative z-10 text-teal-600">Smarter.</span>
                                <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
                                    <path d="M2 6 Q50 2 100 6 Q150 10 198 4" stroke="#14b8a6" strokeWidth="3" strokeLinecap="round" fill="none" />
                                </svg>
                            </span>
                        </h1>

                        <p className="text-slate-500 text-lg leading-relaxed mb-7 max-w-[420px]">
                            Describe your symptoms, get instant AI insights, and book the right doctor — all in under 2 minutes.
                        </p>

                        {/* Stats row */}
                        <div className="grid grid-cols-4 gap-4 mb-8 max-w-[420px]">
                            {STATS.map(s => (
                                <div key={s.val}>
                                    <p style={{ fontFamily: "'Sora', sans-serif" }} className="text-xl font-bold text-slate-800">{s.val}</p>
                                    <p className="text-xs text-slate-400 leading-tight">{s.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* CTA row */}
                        <div className="flex flex-wrap gap-3 mb-8">
                            <Link to="/register"
                                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3.5 rounded-2xl transition shadow-lg shadow-teal-300/40 text-sm">
                                🚀 Get Started Free
                            </Link>
                            <a href="#doctors"
                                className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold px-6 py-3.5 rounded-2xl border border-slate-200 transition text-sm">
                                📅 Book Appointment
                            </a>
                        </div>

                        {/* Trust bar */}
                        <div className="flex flex-wrap items-center gap-5">
                            {['✅ ABDM Aligned', '🔒 HIPAA Compliant', '🇮🇳 Made in India'].map(b => (
                                <span key={b} className="text-xs text-slate-400 font-medium">{b}</span>
                            ))}
                        </div>
                    </div>

                    {/* ═══ RIGHT — AI Card ═══ */}
                    <div id="ai" className="w-full">
                        <div className="bg-white rounded-3xl shadow-2xl shadow-teal-100/60 border border-slate-100/80 overflow-hidden">

                            {/* Card header */}
                            <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-2xl">🧠</div>
                                    <div>
                                        <p style={{ fontFamily: "'Sora', sans-serif" }} className="text-white font-bold text-base">AI Symptom Checker</p>
                                        <p className="text-teal-100 text-xs">Powered by MediBridge AI · Free forever</p>
                                    </div>
                                    <span className="ml-auto text-xs bg-white/20 text-white px-3 py-1 rounded-full font-semibold border border-white/20">
                                        Live ✦
                                    </span>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">

                                {/* Input */}
                                <div className="relative">
                                    <textarea
                                        rows={3}
                                        value={input}
                                        onChange={e => { setInput(e.target.value); setResult(null) }}
                                        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); runCheck() } }}
                                        placeholder="Describe your symptoms... e.g. fever, headache for 2 days"
                                        className="w-full border border-slate-200 bg-slate-50 rounded-2xl px-4 py-3.5 text-sm text-slate-800 outline-none focus:ring-2 focus:ring-teal-400 focus:border-teal-400 resize-none transition placeholder-slate-300"
                                    />
                                    {input && (
                                        <button onClick={() => { setInput(''); setResult(null) }}
                                            className="absolute top-3 right-3 text-slate-300 hover:text-slate-500 text-lg leading-none">✕</button>
                                    )}
                                </div>

                                {/* Suggestion chips */}
                                <div className="flex flex-wrap gap-2">
                                    {CHIPS.map(chip => (
                                        <button key={chip} onClick={() => handleChip(chip)}
                                            className={`text-xs px-3 py-1.5 rounded-full border font-medium transition ${input.toLowerCase().startsWith(chip.toLowerCase().split(' ')[0])
                                                    ? 'bg-teal-600 text-white border-teal-600'
                                                    : 'bg-white text-slate-500 border-slate-200 hover:border-teal-400 hover:text-teal-700'
                                                }`}>
                                            {chip}
                                        </button>
                                    ))}
                                </div>

                                {/* Check button */}
                                <button
                                    onClick={() => runCheck()}
                                    disabled={!input.trim() || loading}
                                    className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-2xl transition text-sm flex items-center justify-center gap-2 shadow-sm"
                                >
                                    {loading ? (
                                        <>
                                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                                            </svg>
                                            Analysing your symptoms…
                                        </>
                                    ) : '🧠 Check Symptoms'}
                                </button>

                                {/* ── AI Result ── */}
                                {result && (
                                    <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50/40 to-white overflow-hidden">
                                        {/* result header */}
                                        <div className="px-4 py-3 border-b border-teal-100 flex items-center justify-between">
                                            <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">AI Analysis</span>
                                            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${RISK[result.risk]?.badge}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${RISK[result.risk]?.dot}`} />
                                                {result.risk} Risk
                                            </span>
                                        </div>

                                        <div className="p-4 space-y-4">
                                            {/* Condition */}
                                            <div>
                                                <p className="text-xs text-slate-400 mb-0.5 font-medium">Possible Condition</p>
                                                <p style={{ fontFamily: "'Sora', sans-serif" }} className="text-sm font-bold text-slate-800">{result.condition}</p>
                                            </div>

                                            {/* Risk bar */}
                                            <div>
                                                <p className="text-xs text-slate-400 mb-2 font-medium">Risk Level</p>
                                                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-700 ease-out ${RISK[result.risk]?.bar}`}
                                                        style={{ width: RISK[result.risk]?.pct }}
                                                    />
                                                </div>
                                            </div>

                                            {/* Dept badge */}
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-slate-400 font-medium">Recommended:</span>
                                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-full">
                                                    🩺 {result.dept}
                                                </span>
                                            </div>

                                            {/* Doctors */}
                                            <div>
                                                <p className="text-xs text-slate-400 font-medium mb-2.5">Available Doctors</p>
                                                <div className="space-y-2">
                                                    {result.doctors.map((doc, i) => (
                                                        <div key={i} className="flex items-center justify-between bg-white rounded-xl px-3.5 py-2.5 border border-slate-100 hover:border-teal-200 transition">
                                                            <div className="flex items-center gap-2.5">
                                                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-teal-400 to-emerald-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                                                                    {doc.name.split(' ').pop()[0]}
                                                                </div>
                                                                <div>
                                                                    <p className="text-xs font-semibold text-slate-800">{doc.name}</p>
                                                                    <p className="text-xs text-slate-400">⭐ {doc.rating} · {doc.exp} · {doc.wait}</p>
                                                                </div>
                                                            </div>
                                                            <Link to="/register"
                                                                className="text-xs text-teal-600 hover:text-teal-800 font-bold bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-lg transition">
                                                                Book →
                                                            </Link>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Tip */}
                                            <div className="flex gap-2.5 bg-amber-50 border border-amber-100 rounded-xl px-3.5 py-3">
                                                <span className="text-base flex-shrink-0">💡</span>
                                                <p className="text-xs text-amber-800 leading-relaxed">{result.tip}</p>
                                            </div>

                                            <p className="text-center text-xs text-slate-300 italic">AI suggestion only · Not a medical diagnosis</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Floating trust badges below card */}
                        <div className="mt-4 flex gap-3 justify-center flex-wrap">
                            {[
                                { icon: '🔒', label: 'Secure & Private' },
                                { icon: '⚡', label: 'Results in Seconds' },
                                { icon: '🆓', label: 'Always Free' },
                            ].map(b => (
                                <div key={b.label} className="flex items-center gap-1.5 bg-white border border-slate-100 shadow-sm rounded-full px-3.5 py-2 text-xs font-medium text-slate-500">
                                    <span>{b.icon}</span> {b.label}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}