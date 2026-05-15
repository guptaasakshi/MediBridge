import { useState } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import API from '../services/api'
import SymptomForm from '../components/SymptomForm'

const STEP_LABELS = ['Symptoms', 'AI Result', 'Done']

export default function PatientDashboard() {
    const { user } = useAuth()

    const [step, setStep] = useState(1)
    const [triage, setTriage] = useState(null)
    const [loading, setLoading] = useState(false)

    // ✅ GENERATE + SAVE (NO DUPLICATE ISSUE)
    const handleGenerateAndSave = async () => {
        try {
            setLoading(true)

            // ✅ GENERATE PDF (only once)
            await API.post('/reports/generate', {
                symptoms: triage.symptoms,
                triage: triage,
                extra: triage.extra || {}
            }, {
                responseType: 'blob'
            })

            // ❌ REMOVE THIS IF ALREADY SAVED IN BACKEND
            // await API.post('/reports/save', {...})

            setStep(3)

        } catch (err) {
            console.log(err)
            alert('❌ Failed to generate report')
        } finally {
            setLoading(false)
        }
    }

    return (
        <DashboardLayout>

            {/* HEADER */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800">
                    Welcome {user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-slate-500 text-sm">
                    AI-powered health assistant
                </p>
            </div>

            {/* MAIN CARD */}
            <div className="max-w-2xl mx-auto">

                <div className="bg-white/70 backdrop-blur-lg border border-slate-200 shadow-xl rounded-2xl p-6">

                    {/* STEP INDICATOR */}
                    <div className="flex justify-between mb-6">
                        {STEP_LABELS.map((label, i) => {
                            const s = i + 1
                            return (
                                <div key={s} className="flex items-center gap-2">
                                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold
                                        ${step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        {s}
                                    </div>
                                    <span className={`text-sm ${step === s ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
                                        {label}
                                    </span>
                                </div>
                            )
                        })}
                    </div>

                    {/* STEP 1 → FORM */}
                    {step === 1 && (
                        <SymptomForm
                            onSuccess={(data) => {
                                setTriage(data)
                                setStep(2)
                            }}
                        />
                    )}

                    {/* STEP 2 → AI RESULT */}
                    {step === 2 && triage && (
                        <div className="space-y-4">

                            <div className="bg-slate-50 p-5 rounded-xl border">
                                <h3 className="font-semibold mb-3">🤖 AI Result</h3>

                                <p><b>Risk:</b> {triage.risk_level}</p>
                                <p><b>Department:</b> {triage.suggested_department}</p>

                                <p className="text-sm text-gray-500 mt-2">
                                    {triage.summary}
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={handleGenerateAndSave}
                                    disabled={loading}
                                    className="flex-1 bg-blue-600 text-white py-2 rounded-lg"
                                >
                                    {loading ? 'Generating...' : '📄 Generate Report'}
                                </button>

                                <button
                                    onClick={() => setStep(1)}
                                    className="px-4 py-2 border rounded-lg"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    )}

                    {/* STEP 3 → DONE */}
                    {step === 3 && (
                        <div className="text-center py-6">
                            <div className="text-5xl mb-3">✅</div>

                            <h2 className="font-bold text-lg">
                                Report Generated Successfully
                            </h2>

                            <p className="text-gray-500 text-sm mt-2">
                                Your report is saved in Medical History
                            </p>

                            <button
                                onClick={() => setStep(1)}
                                className="mt-4 bg-gray-800 text-white px-5 py-2 rounded-lg"
                            >
                                New Check
                            </button>
                        </div>
                    )}

                </div>
            </div>

        </DashboardLayout>
    )
}