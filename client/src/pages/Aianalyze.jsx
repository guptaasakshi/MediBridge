import { useState } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { StatusBadge } from '../../components/common/UIElements'
import API from '../../services/api'

const STEP_LABELS = ['Enter Symptoms', 'AI Analysis', 'Generate Report', 'Done']

const RISK_CONFIG = {
    High: { bar: 'bg-red-500', pct: '85%', color: 'text-red-600', bg: 'bg-red-50 border-red-200' },
    Moderate: { bar: 'bg-amber-400', pct: '55%', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
    Low: { bar: 'bg-emerald-500', pct: '20%', color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
    Critical: { bar: 'bg-red-600', pct: '95%', color: 'text-red-700', bg: 'bg-red-50 border-red-300' },
}

export default function AIAnalyzer() {
    const [step, setStep] = useState(1)
    const [form, setForm] = useState({ symptoms: '', duration: '', severity: 'low' })
    const [triage, setTriage] = useState(null)
    const [reportUrl, setReportUrl] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [suggestedDoctors, setSuggestedDoctors] = useState([])

    const handleAnalyze = async (e) => {
        e.preventDefault()
        if (!form.symptoms.trim()) { setError('Please describe your symptoms'); return }
        try {
            setLoading(true); setError('')
            const res = await API.post('/ai/triage', form)
            setTriage(res.data.triage)
            setStep(2)
        } catch (err) {
            setError(err.response?.data?.message || 'AI analysis failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleGenerateReport = async () => {
        try {
            setLoading(true)

            // ✅ Generate report
            const res = await API.post('/reports/generate', {
                symptoms: form.symptoms,
                triage,
                extra: form
            })

            setReportUrl(res.data.url)

            // ✅ Suggested doctors from backend
            if (res.data.doctors) {
                setSuggestedDoctors(res.data.doctors)
            }

            setStep(3)

        } catch (err) {
            console.error(err)
            setError('Report generation failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const handleSaveReport = async () => {
        try {
            setLoading(true)
            await API.post('/reports/save', { report_url: reportUrl, ...form, ...triage })
            setStep(4)
        } catch {
            setError('Failed to save report.')
        } finally {
            setLoading(false)
        }
    }

    const reset = () => {
        setStep(1); setForm({ symptoms: '', duration: '', severity: 'low' })
        setTriage(null); setReportUrl(null); setError('')
    }

    const riskCfg = RISK_CONFIG[triage?.risk_level] || RISK_CONFIG.Low

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center text-xl shadow-md shadow-teal-200">
                            🧠
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800">AI Symptom Analyzer</h1>
                            <p className="text-slate-500 text-sm">Describe symptoms → Get instant AI health insights</p>
                        </div>
                    </div>
                </div>

                {/* Step Progress */}
                <div className="flex items-center mb-8 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm">
                    {STEP_LABELS.map((label, i) => {
                        const s = i + 1
                        const isDone = step > s
                        const isActive = step === s
                        return (
                            <div key={s} className="flex items-center flex-1">
                                <div className="flex flex-col items-center flex-shrink-0">
                                    <div className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center transition-all
                    ${isDone ? 'bg-teal-500 text-white shadow-md shadow-teal-200'
                                            : isActive ? 'bg-teal-600 text-white ring-4 ring-teal-100 shadow-md shadow-teal-200'
                                                : 'bg-slate-100 text-slate-400'}`}>
                                        {isDone ? '✓' : s}
                                    </div>
                                    <span className={`text-[11px] font-semibold mt-1.5 hidden sm:block whitespace-nowrap
                    ${isActive ? 'text-teal-600' : isDone ? 'text-teal-400' : 'text-slate-400'}`}>
                                        {label}
                                    </span>
                                </div>
                                {i < STEP_LABELS.length - 1 && (
                                    <div className={`flex-1 h-0.5 mx-2 rounded-full transition-all ${isDone ? 'bg-teal-400' : 'bg-slate-200'}`} />
                                )}
                            </div>
                        )
                    })}
                </div>

                {/* Error banner */}
                {error && (
                    <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                        <span className="text-red-500">⚠️</span>
                        <p className="text-red-600 text-sm">{error}</p>
                        <button onClick={() => setError('')} className="ml-auto text-red-400 hover:text-red-600 text-lg leading-none">✕</button>
                    </div>
                )}

                {/* ── STEP 1: Symptom Input ── */}
                {step === 1 && (
                    <div className="section-card p-7">
                        <h2 className="text-base font-bold text-slate-800 mb-5">Describe your symptoms</h2>
                        <form onSubmit={handleAnalyze} className="space-y-5">

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    What are you experiencing? <span className="text-red-400">*</span>
                                </label>
                                <textarea
                                    rows={4}
                                    value={form.symptoms}
                                    onChange={e => { setForm(p => ({ ...p, symptoms: e.target.value })); setError('') }}
                                    placeholder="e.g. I have been having fever (38.5°C), severe headache and body ache for the past 2 days..."
                                    className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-400 resize-none transition"
                                />
                                <p className="text-xs text-slate-400 mt-1">{form.symptoms.length} characters — more detail = better analysis</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Duration</label>
                                    <input
                                        value={form.duration}
                                        onChange={e => setForm(p => ({ ...p, duration: e.target.value }))}
                                        placeholder="e.g. 2 days, 1 week"
                                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Severity</label>
                                    <select
                                        value={form.severity}
                                        onChange={e => setForm(p => ({ ...p, severity: e.target.value }))}
                                        className="w-full border border-slate-200 bg-slate-50 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-500 transition"
                                    >
                                        <option value="low">🟢 Low — Mild discomfort</option>
                                        <option value="medium">🟡 Medium — Noticeable symptoms</option>
                                        <option value="high">🔴 High — Severe, affecting daily life</option>
                                    </select>
                                </div>
                            </div>

                            {/* Quick symptom chips */}
                            <div>
                                <p className="text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">Quick add symptoms</p>
                                <div className="flex flex-wrap gap-2">
                                    {['Fever', 'Headache', 'Cough', 'Fatigue', 'Nausea', 'Chest pain', 'Body ache', 'Shortness of breath'].map(chip => (
                                        <button
                                            key={chip}
                                            type="button"
                                            onClick={() => setForm(p => ({ ...p, symptoms: p.symptoms ? `${p.symptoms}, ${chip.toLowerCase()}` : chip.toLowerCase() }))}
                                            className="text-xs px-3 py-1.5 bg-slate-100 hover:bg-teal-100 hover:text-teal-700 text-slate-600 rounded-full border border-slate-200 hover:border-teal-300 font-medium transition"
                                        >
                                            + {chip}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex gap-2">
                                <span className="text-amber-500 flex-shrink-0">💡</span>
                                <p className="text-xs text-amber-700 leading-relaxed">
                                    <strong>Note:</strong> This AI analysis is for informational purposes only and does not replace professional medical advice. Always consult a qualified doctor for diagnosis and treatment.
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !form.symptoms.trim()}
                                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-200"
                            >
                                {loading ? (
                                    <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Analysing with AI...</>
                                ) : '🧠 Analyse My Symptoms'}
                            </button>
                        </form>
                    </div>
                )}

                {/* ── STEP 2: AI Result ── */}
                {step === 2 && triage && (
                    <div className="section-card p-7 space-y-5">
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-bold text-slate-800">AI Analysis Result</h2>
                            <span className={`badge ${riskCfg.color} ${riskCfg.bg} border px-3 py-1 rounded-full text-xs font-bold`}>
                                {triage.risk_level || 'Low'} Risk
                            </span>
                        </div>

                        {/* Condition */}
                        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-1">Possible Condition</p>
                                    <p className="text-lg font-bold text-slate-800">{triage.condition || 'General Health Concern'}</p>
                                </div>

                                <div>
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-2">Risk Level</p>
                                    <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full transition-all duration-700 ${riskCfg.bar}`} style={{ width: riskCfg.pct }} />
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Recommended Dept.</p>
                                    <span className="text-sm font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-full">
                                        🩺 {triage.suggested_department || 'General Medicine'}
                                    </span>
                                </div>

                                {triage.summary && (
                                    <div>
                                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-2">AI Summary</p>
                                        <p className="text-sm text-slate-600 leading-relaxed p-3 bg-white rounded-xl border border-slate-100">
                                            {triage.summary}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Symptoms recap */}
                        <div className="bg-teal-50 border border-teal-100 rounded-xl p-4">
                            <p className="text-xs font-semibold text-teal-700 mb-1">Your symptoms</p>
                            <p className="text-sm text-teal-800">{form.symptoms}</p>
                            {form.duration && <p className="text-xs text-teal-600 mt-1">Duration: {form.duration} · Severity: {form.severity}</p>}
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={handleGenerateReport}
                                disabled={loading}
                                className="flex-1 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
                            >
                                {loading ? <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Generating...</> : '📄 Generate PDF Report'}
                            </button>
                            <button
                                onClick={reset}
                                className="px-5 py-3 border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm font-medium rounded-xl transition"
                            >
                                Reset
                            </button>
                        </div>
                    </div>
                )}

                {/* ── STEP 3: Report Ready ── */}
                {step === 3 && (
                    <div className="section-card p-7 space-y-5">
                        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-6 text-center">
                            <div className="text-5xl mb-3">📄</div>
                            <p className="text-lg font-bold text-slate-800">Your Report is Ready!</p>
                            <p className="text-slate-500 text-sm mt-1">AI analysis report has been generated successfully.</p>
                            {reportUrl && (
                                <a href={reportUrl} target="_blank" rel="noreferrer"
                                    className="mt-4 inline-flex items-center gap-2 text-teal-600 text-sm font-semibold border border-teal-300 bg-white hover:bg-teal-50 px-4 py-2 rounded-xl transition">
                                    🔗 View PDF Report
                                </a>
                            )}
                        </div>
                        {/* ✅ Suggested Doctors */}
                        {suggestedDoctors.length > 0 && (
                            <div className="bg-white border border-slate-200 rounded-2xl p-5">
                                <h3 className="text-lg font-bold text-slate-800 mb-4">
                                    🩺 Suggested Doctors
                                </h3>

                                <div className="grid gap-4">
                                    {suggestedDoctors.map((doc) => (
                                        <div
                                            key={doc.id}
                                            className="border border-slate-200 rounded-xl p-4 flex items-center justify-between"
                                        >
                                            <div>
                                                <h4 className="font-bold text-slate-800">
                                                    Dr. {doc.name}
                                                </h4>

                                                <p className="text-sm text-slate-500">
                                                    {doc.specialization}
                                                </p>

                                                <p className="text-xs text-slate-400 mt-1">
                                                    Experience: {doc.experience || 0} years
                                                </p>
                                            </div>

                                            <a
                                                href={`/book-appointment?doctorId=${doc.id}`}
                                                className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition"
                                            >
                                                Book Appointment
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        <button
                            onClick={handleSaveReport}
                            disabled={loading}
                            className="w-full bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl text-sm transition flex items-center justify-center gap-2"
                        >
                            {loading ? 'Saving...' : '💾 Save to My Health Records'}
                        </button>
                    </div>
                )}

                {/* ── STEP 4: Done ── */}
                {step === 4 && (
                    <div className="section-card p-10 text-center">
                        <div className="text-6xl mb-4">✅</div>
                        <h2 className="text-xl font-bold text-slate-800 mb-2">Report Saved!</h2>
                        <p className="text-slate-500 text-sm mb-7 max-w-xs mx-auto">
                            Your health report has been saved to your records. Your doctor can access it during your next consultation.
                        </p>
                        <div className="flex gap-3 justify-center flex-wrap">
                            <button
                                onClick={reset}
                                className="bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition"
                            >
                                🧠 New Analysis
                            </button>
                            <a href="/patient/history"
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-6 py-3 rounded-xl text-sm transition">
                                📁 View Records
                            </a>
                        </div>
                    </div>
                )}

            </div>
        </DashboardLayout>
    )
}